const COLLAB_STATUSES = ["Invited", "Negotiating", "In progress", "Delivered", "Paid"];
const NICHES = [
  "Fashion & Style",
  "Tech & Gadgets",
  "Beauty & Skincare",
  "Fitness & Wellness",
  "Food & Recipes",
  "Travel",
  "Home & DIY",
  "Gaming",
  "Lifestyle",
  "Finance & Business",
  "Music",
  "Parenting & Family",
];

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

const fail = (message, status = 400) => json({ error: message }, status);

const uid = (prefix) =>
  `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;

function readBody(request) {
  return request.json().catch(() => ({}));
}

function str(value, max = 5000) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function num(value, fallback = 0) {
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? Math.floor(n) : fallback;
}

async function getCreator(env, id) {
  const creator = await env.DB.prepare("SELECT * FROM creators WHERE id = ?").bind(id).first();
  if (!creator) return null;
  const work = await env.DB.prepare(
    "SELECT * FROM creator_work WHERE creator_id = ? ORDER BY id"
  )
    .bind(id)
    .all();
  const collabs = await env.DB.prepare(
    `SELECT c.id, c.status, c.updated_at, b.id AS brief_id, b.title, b.budget,
            br.name AS brand_name
       FROM collabs c
       JOIN briefs b ON b.id = c.brief_id
       JOIN brands br ON br.id = b.brand_id
      WHERE c.creator_id = ?
      ORDER BY c.updated_at DESC`
  )
    .bind(id)
    .all();
  return { ...creator, work: work.results, collabs: collabs.results };
}

function scoreCreator(creator, brief, invited) {
  const reasons = [];
  let score = 0;
  if (creator.niche === brief.niche) {
    score += 40;
    reasons.push(`Works in ${brief.niche}`);
  }
  const sameCity =
    creator.location.toLowerCase() === String(brief.brand_location).toLowerCase();
  if (sameCity) {
    score += 20;
    reasons.push(`Based in ${creator.location}`);
  } else if (creator.location === "Remote") {
    score += 12;
    reasons.push("Works remotely");
  }
  if (creator.rate_min <= brief.budget) {
    score += 25;
    reasons.push(`Rate fits the $${brief.budget.toLocaleString("en-US")} budget`);
  } else if (creator.rate_min <= brief.budget * 1.25) {
    score += 10;
    reasons.push("Rate is close to budget");
  }
  if (creator.availability.toLowerCase().startsWith("open")) {
    score += 15;
    reasons.push(creator.availability);
  }
  const followerBonus = Math.min(5, Math.floor(creator.followers / 200000));
  score += followerBonus;
  return { score: Math.min(100, score), reasons, invited };
}

async function route(request, env, url) {
  const parts = url.pathname.split("/").filter(Boolean); // ["api", ...]
  const [, resource, id, sub] = parts;
  const method = request.method;

  if (resource === "stats" && method === "GET") {
    const row = await env.DB.prepare(
      `SELECT
        (SELECT COUNT(*) FROM creators) AS creators,
        (SELECT COUNT(*) FROM brands) AS brands,
        (SELECT COUNT(*) FROM briefs WHERE status = 'open') AS open_briefs,
        (SELECT COALESCE(SUM(budget), 0) FROM briefs WHERE status = 'open') AS open_value,
        (SELECT COUNT(*) FROM collabs) AS collabs,
        (SELECT COUNT(*) FROM threads) AS threads`
    ).first();
    return json(row);
  }

  if (resource === "creators" && method === "GET") {
    if (!id) {
      const rows = await env.DB.prepare(
        `SELECT c.*, (SELECT COUNT(*) FROM creator_work w WHERE w.creator_id = c.id) AS work_count
           FROM creators c ORDER BY followers DESC`
      ).all();
      return json(rows.results);
    }
    const creator = await getCreator(env, id);
    return creator ? json(creator) : fail("Creator not found", 404);
  }

  if (resource === "brands" && method === "GET") {
    if (!id) {
      const rows = await env.DB.prepare(
        `SELECT b.*,
                (SELECT COUNT(*) FROM briefs br WHERE br.brand_id = b.id) AS brief_count,
                (SELECT COUNT(*) FROM briefs br WHERE br.brand_id = b.id AND br.status = 'open') AS open_briefs
           FROM brands b ORDER BY b.name`
      ).all();
      return json(rows.results);
    }
    const brand = await env.DB.prepare("SELECT * FROM brands WHERE id = ?").bind(id).first();
    if (!brand) return fail("Brand not found", 404);
    const briefs = await env.DB.prepare(
      `SELECT b.*, (SELECT COUNT(*) FROM collabs c WHERE c.brief_id = b.id) AS collab_count
         FROM briefs b WHERE b.brand_id = ? ORDER BY b.created_at DESC`
    )
      .bind(id)
      .all();
    return json({ ...brand, briefs: briefs.results });
  }

  if (resource === "briefs" && method === "GET") {
    if (!id) {
      const rows = await env.DB.prepare(
        `SELECT b.*, br.name AS brand_name, br.hue AS brand_hue, br.location AS brand_location,
                (SELECT COUNT(*) FROM collabs c WHERE c.brief_id = b.id) AS collab_count
           FROM briefs b JOIN brands br ON br.id = b.brand_id
          ORDER BY b.status = 'open' DESC, b.created_at DESC`
      ).all();
      return json(rows.results);
    }
    const brief = await env.DB.prepare(
      `SELECT b.*, br.name AS brand_name, br.hue AS brand_hue, br.location AS brand_location,
              br.brand_values AS brand_values, br.audience AS brand_audience
         FROM briefs b JOIN brands br ON br.id = b.brand_id WHERE b.id = ?`
    )
      .bind(id)
      .first();
    if (!brief) return fail("Brief not found", 404);
    const creators = await env.DB.prepare("SELECT * FROM creators").all();
    const invited = await env.DB.prepare("SELECT creator_id FROM collabs WHERE brief_id = ?")
      .bind(id)
      .all();
    const invitedSet = new Set(invited.results.map((r) => r.creator_id));
    const matches = creators.results
      .map((c) => ({ creator: c, ...scoreCreator(c, brief, invitedSet.has(c.id)) }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 6);
    return json({ ...brief, matches });
  }

  if (resource === "briefs" && method === "POST") {
    const body = await readBody(request);
    const brand = await env.DB.prepare("SELECT id, location FROM brands WHERE id = ?")
      .bind(str(body.brand_id, 64))
      .first();
    if (!brand) return fail("Pick a brand for this brief");
    const title = str(body.title, 120);
    const niche = str(body.niche, 60);
    const timeline = str(body.timeline, 60);
    const deliverables = str(body.deliverables, 200);
    const description = str(body.description, 2000);
    const budget = num(body.budget);
    if (title.length < 3) return fail("Brief needs a title");
    if (!NICHES.includes(niche)) return fail("Choose a valid niche");
    if (budget < 100) return fail("Budget must be at least $100");
    const briefId = uid("brf");
    await env.DB.prepare(
      `INSERT INTO briefs (id, brand_id, title, niche, budget, timeline, deliverables, description, status, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'open', ?)`
    )
      .bind(briefId, brand.id, title, niche, budget, timeline || "Flexible", deliverables || "To be agreed", description, new Date().toISOString())
      .run();
    const created = await env.DB.prepare(
      `SELECT b.*, br.name AS brand_name, br.hue AS brand_hue, br.location AS brand_location, 0 AS collab_count
         FROM briefs b JOIN brands br ON br.id = b.brand_id WHERE b.id = ?`
    )
      .bind(briefId)
      .first();
    return json(created, 201);
  }

  if (resource === "collabs" && method === "GET") {
    const rows = await env.DB.prepare(
      `SELECT c.*, cr.name AS creator_name, cr.niche, cr.hue, cr.platform,
              b.title AS brief_title, b.budget, br.name AS brand_name
         FROM collabs c
         JOIN creators cr ON cr.id = c.creator_id
         JOIN briefs b ON b.id = c.brief_id
         JOIN brands br ON br.id = b.brand_id
        ORDER BY c.updated_at DESC`
    ).all();
    return json(rows.results);
  }

  if (resource === "collabs" && method === "POST") {
    const body = await readBody(request);
    const creator = await env.DB.prepare("SELECT id FROM creators WHERE id = ?")
      .bind(str(body.creator_id, 64))
      .first();
    const brief = await env.DB.prepare("SELECT id FROM briefs WHERE id = ?")
      .bind(str(body.brief_id, 64))
      .first();
    if (!creator || !brief) return fail("Creator and brief are required");
    const existing = await env.DB.prepare(
      "SELECT id FROM collabs WHERE creator_id = ? AND brief_id = ?"
    )
      .bind(creator.id, brief.id)
      .first();
    if (existing) return json({ id: existing.id, duplicate: true }, 200);
    const collabId = uid("col");
    const now = new Date().toISOString();
    await env.DB.prepare(
      "INSERT INTO collabs (id, creator_id, brief_id, status, created_at, updated_at) VALUES (?, ?, ?, 'Invited', ?, ?)"
    )
      .bind(collabId, creator.id, brief.id, now, now)
      .run();
    return json({ id: collabId, status: "Invited" }, 201);
  }

  if (resource === "collabs" && id && method === "PATCH") {
    const body = await readBody(request);
    const status = str(body.status, 30);
    if (!COLLAB_STATUSES.includes(status)) return fail("Unknown collaboration status");
    const result = await env.DB.prepare(
      "UPDATE collabs SET status = ?, updated_at = ? WHERE id = ?"
    )
      .bind(status, new Date().toISOString(), id)
      .run();
    if (!result.meta.changes) return fail("Collaboration not found", 404);
    return json({ id, status });
  }

  if (resource === "threads" && method === "GET") {
    if (!id) {
      const rows = await env.DB.prepare(
        `SELECT t.*,
                (SELECT COUNT(*) FROM posts p WHERE p.thread_id = t.id) AS reply_count,
                (SELECT MAX(created_at) FROM posts p WHERE p.thread_id = t.id) AS last_reply
           FROM threads t ORDER BY COALESCE(last_reply, t.created_at) DESC`
      ).all();
      return json(rows.results);
    }
    const thread = await env.DB.prepare("SELECT * FROM threads WHERE id = ?").bind(id).first();
    if (!thread) return fail("Thread not found", 404);
    const posts = await env.DB.prepare(
      "SELECT * FROM posts WHERE thread_id = ? ORDER BY created_at"
    )
      .bind(id)
      .all();
    return json({ ...thread, posts: posts.results });
  }

  if (resource === "threads" && !id && method === "POST") {
    const body = await readBody(request);
    const title = str(body.title, 140);
    const bodyText = str(body.body, 4000);
    const category = str(body.category, 40) || "General";
    const author = str(body.author, 60) || "Demo creator";
    if (title.length < 5) return fail("Give the thread a clear title");
    if (bodyText.length < 5) return fail("Add some detail to the thread");
    const threadId = uid("thr");
    await env.DB.prepare(
      "INSERT INTO threads (id, title, category, author, body, created_at) VALUES (?, ?, ?, ?, ?, ?)"
    )
      .bind(threadId, title, category, author, bodyText, new Date().toISOString())
      .run();
    return json({ id: threadId }, 201);
  }

  if (resource === "threads" && id && sub === "posts" && method === "POST") {
    const thread = await env.DB.prepare("SELECT id FROM threads WHERE id = ?").bind(id).first();
    if (!thread) return fail("Thread not found", 404);
    const body = await readBody(request);
    const text = str(body.body, 4000);
    if (text.length < 2) return fail("Reply cannot be empty");
    const postId = uid("pst");
    const now = new Date().toISOString();
    await env.DB.prepare(
      "INSERT INTO posts (id, thread_id, author, body, created_at) VALUES (?, ?, ?, ?, ?)"
    )
      .bind(postId, id, str(body.author, 60) || "Demo creator", text, now)
      .run();
    return json({ id: postId, created_at: now }, 201);
  }

  return fail("Not found", 404);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith("/api/")) {
      return env.ASSETS.fetch(request);
    }
    try {
      return await route(request, env, url);
    } catch (error) {
      const message = /** @type {Error} */ (error)?.message || "Unknown error";
      if (message.includes("UNIQUE constraint failed")) {
        return fail("That collaboration already exists", 409);
      }
      console.error("api_error", message);
      return fail("Something went wrong on our side", 500);
    }
  },
};
