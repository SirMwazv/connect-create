-- Connect&Create schema + demo seed data
CREATE TABLE IF NOT EXISTS creators (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  handle TEXT NOT NULL,
  niche TEXT NOT NULL,
  location TEXT NOT NULL,
  platform TEXT NOT NULL,
  followers INTEGER NOT NULL,
  rate_min INTEGER NOT NULL,
  rate_max INTEGER NOT NULL,
  availability TEXT NOT NULL,
  verified INTEGER NOT NULL DEFAULT 0,
  hue INTEGER NOT NULL DEFAULT 30,
  bio TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS creator_work (
  id TEXT PRIMARY KEY,
  creator_id TEXT NOT NULL REFERENCES creators(id),
  title TEXT NOT NULL,
  format TEXT NOT NULL,
  result TEXT NOT NULL,
  hue INTEGER NOT NULL DEFAULT 30
);

CREATE TABLE IF NOT EXISTS brands (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  industry TEXT NOT NULL,
  location TEXT NOT NULL,
  brand_values TEXT NOT NULL,
  audience TEXT NOT NULL,
  goals TEXT NOT NULL,
  hue INTEGER NOT NULL DEFAULT 200
);

CREATE TABLE IF NOT EXISTS briefs (
  id TEXT PRIMARY KEY,
  brand_id TEXT NOT NULL REFERENCES brands(id),
  title TEXT NOT NULL,
  niche TEXT NOT NULL,
  budget INTEGER NOT NULL,
  timeline TEXT NOT NULL,
  deliverables TEXT NOT NULL,
  description TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'open',
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS collabs (
  id TEXT PRIMARY KEY,
  creator_id TEXT NOT NULL REFERENCES creators(id),
  brief_id TEXT NOT NULL REFERENCES briefs(id),
  status TEXT NOT NULL DEFAULT 'Invited',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  UNIQUE (creator_id, brief_id)
);

CREATE TABLE IF NOT EXISTS threads (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  author TEXT NOT NULL,
  body TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS posts (
  id TEXT PRIMARY KEY,
  thread_id TEXT NOT NULL REFERENCES threads(id),
  author TEXT NOT NULL,
  body TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_work_creator ON creator_work(creator_id);
CREATE INDEX IF NOT EXISTS idx_collabs_brief ON collabs(brief_id);
CREATE INDEX IF NOT EXISTS idx_collabs_creator ON collabs(creator_id);
CREATE INDEX IF NOT EXISTS idx_posts_thread ON posts(thread_id);

-- ---------------------------------------------------------------- creators
INSERT INTO creators (id, name, handle, niche, location, platform, followers, rate_min, rate_max, availability, verified, hue, bio) VALUES
('crl_thandiwe','Thandiwe Moyo','@thandiwe.style','Fashion & Style','Cape Town','Instagram',184000,8500,22000,'Open · 2 slots',1,18,'Cape Town-based style storyteller turning local designers into mainstream names. Known for editorial lookbooks and honest-fit reviews that convert.'),
('crl_kofi','Kofi Mensah','@kofitech','Tech & Gadgets','Accra','YouTube',412000,15000,40000,'Open · 1 slot',1,205,'Deep-dive gadget reviews with a West African lens. Launch-day coverage that consistently lands brand videos on YouTube trending.'),
('crl_lerato','Lerato Dlamini','@lerato.glow','Beauty & Skincare','Johannesburg','TikTok',690000,12000,35000,'Booked until Jan',1,330,'Skin-barrier nerd with a 30-day honest-review format. Her audience buys: 9.4% average link CTR across sponsored posts.'),
('crl_sipho','Sipho Ndlovu','@sipho.moves','Fitness & Wellness','Durban','Instagram',96000,4500,12000,'Open · 3 slots',0,100,'Strength coach and run-club organiser. Community-first content: training series, race-day vlogs, and gear that survives real mileage.'),
('crl_aisha','Aisha Bello','@aisha.cooks','Food & Recipes','Lagos','TikTok',1250000,20000,55000,'Open · waitlist',1,30,'Lagos kitchen stories in 60 seconds. Recipe videos that hit 2M+ views and turn supermarket staples into brand moments.'),
('crl_tendai','Tendai Chikafu','@tendai.roams','Travel','Harare','YouTube',238000,9000,26000,'Open · 2 slots',1,190,'Slow-travel documentaries across Southern Africa. Cinematic 12-minute episodes for tourism boards and hospitality brands.'),
('crl_naledi','Naledi Khumalo','@naledi.makes','Home & DIY','Pretoria','Instagram',74000,3500,9000,'Open · 4 slots',0,40,'Affordable home makeovers, rental-friendly hacks, and power-tool tutorials. High-save content for home and hardware brands.'),
('crl_ethan','Ethan van Wyk','@ethanplays','Gaming','Cape Town','YouTube',510000,18000,42000,'Booked until Feb',1,265,'Competitive FPS creator with a weekly squad series. Sponsored segments average 78% retention to the 60-second mark.'),
('crl_zanele','Zanele Mahlangu','@zanele.daily','Lifestyle','Johannesburg','TikTok',302000,7000,18000,'Open · 2 slots',1,350,'Day-in-the-life storytelling for urban twenty-somethings. Strong on relatable, unpolished formats that brands rarely get access to.'),
('crl_brian','Brian Okoth','@brian.builds','Finance & Business','Nairobi','LinkedIn',88000,6000,16000,'Open · 3 slots',0,220,'Fintech explainers and founder interviews. Trusted by an audience of SME owners and product teams across East Africa.'),
('crl_chiedza','Chiedza Nyamukapa','@chiedza.sound','Music','Harare','Instagram',156000,5000,14000,'Open · 1 slot',1,280,'Afro-fusion artist documenting studio sessions, festival runs, and the business of being an independent musician.'),
('crl_rudo','Rudo Mutasa','@rudo.and.fam','Parenting & Family','Bulawayo','TikTok',210000,4000,11000,'Open · 3 slots',0,12,'Honest parenting content: feeding, routines, and the moments in between. Parents trust her recommendations over any billboard.'),
('crl_maya','Maya Naidoo','@maya.builds','Tech & Gadgets','Remote','YouTube',63000,3000,8000,'Open · 5 slots',0,160,'Developer-tool tutorials and workflow deep dives. Small but senior audience: engineers, CTOs, and product leads.'),
('crl_lwazi','Lwazi Sibanda','@lwazi.fits','Fashion & Style','Remote','Instagram',47000,2500,6500,'Open · 4 slots',0,8,'Streetwear styling and capsule-wardrobe edits. Strong at turning small-batch labels into sold-out drops.'),
('crl_amara','Amara Nwosu','@amara.skin','Beauty & Skincare','Abuja','Instagram',331000,11000,30000,'Open · 2 slots',1,305,'Dermatologist-reviewed routines and ingredient breakdowns. Long-form carousels that still outperform on reach.');

-- ------------------------------------------------------------ creator work
INSERT INTO creator_work (id, creator_id, title, format, result, hue) VALUES
('w1','crl_thandiwe','Summer capsule for SALT','Instagram Reel','418K views · 6.1% CTR',18),
('w2','crl_thandiwe','Cape Town runway diary','Editorial carousel','12K saves',28),
('w3','crl_kofi','Flagship phone teardown','YouTube long-form','1.2M views',205),
('w4','crl_kofi','Budget earbuds shootout','YouTube long-form','640K views',215),
('w5','crl_lerato','30 days on barrier cream','TikTok series','3.4M views · 9% link CTR',330),
('w6','crl_lerato','SPF myths debunked','TikTok','1.1M views',340),
('w7','crl_sipho','Comrades prep block','Instagram series','48K saves',100),
('w8','crl_aisha','One-pot jollof, three ways','TikTok','2.8M views',30),
('w9','crl_aisha','Supermarket swap challenge','TikTok','1.9M views',20),
('w10','crl_tendai','Namibia off-grid','YouTube documentary','890K views',190),
('w11','crl_tendai','Victoria Falls in 4 days','YouTube travel guide','512K views',180),
('w12','crl_naledi','R1,500 rental kitchen','Instagram Reel','220K views · 7% CTR',40),
('w13','crl_ethan','Ranked to Diamond, live','YouTube stream VOD','1.6M views',265),
('w14','crl_ethan','Setup under R10K','YouTube','740K views',275),
('w15','crl_zanele','First apartment, day one','TikTok','1.2M views',350),
('w16','crl_brian','What a 22% repo rate did','LinkedIn carousel','41K impressions',220),
('w17','crl_chiedza','Studio session: single #3','Instagram Reel','330K views',280),
('w18','crl_rudo','Back-to-school routines','TikTok series','780K views',12),
('w19','crl_maya','Build a CI pipeline in 12 min','YouTube tutorial','190K views',160),
('w20','crl_lwazi','5 pieces, 12 outfits','Instagram Reel','260K views',8),
('w21','crl_amara','Retinoid routine, ranked','Instagram carousel','95K saves',305),
('w22','crl_lerato','Winter skin rescue live','TikTok Live','2.1M minutes watched',320);

-- ----------------------------------------------------------------- brands
INSERT INTO brands (id, name, industry, location, brand_values, audience, goals, hue) VALUES
('brd_lumo','Lumo Skincare','Beauty & Skincare','Cape Town','Clean formulas, transparent actives, dermatologist-reviewed','Women 22–35, sensitive-skin concern, metro South Africa','Build authority through education-led creators; 3 long-term ambassadors for 2027.',320),
('brd_kalahari','Kalahari Coffee','Food & Beverage','Johannesburg','Single-origin, direct trade, small-batch roasting','Home brewers 25–45, city professionals','Launch the cold-brew range with authentic morning-routine storytelling.',25),
('brd_northline','Northline Bank','Finance','Nairobi','Radical fee transparency, no fine print','SME owners and first-time savers, 24–40, East Africa','Explain real product value through credible, non-hype voices.',215),
('brd_vela','Vela Athletics','Fitness','Cape Town','Made for real bodies, durability over trend','Runners and gym-goers 20–40','Own the Comrades and parkrun conversation with community-led content.',140),
('brd_ubuntu','Ubuntu Homes','Home & DIY','Pretoria','Affordable living, rental-friendly design','First-time renters and young homeowners','Show that great interiors don''t need a renovation budget.',35),
('brd_orbit','Orbit Mobile','Tech & Gadgets','Lagos','Honest specs, long support cycles','Value-conscious smartphone buyers 18–35, West Africa','Launch-day credibility and a durable review cycle for the Orbit 7 series.',265);

-- ----------------------------------------------------------------- briefs
INSERT INTO briefs (id, brand_id, title, niche, budget, timeline, deliverables, description, status, created_at) VALUES
('brf_lumo','brd_lumo','Winter barrier-repair campaign','Beauty & Skincare',28000,'6 weeks','2 TikToks + 3 Reels + usage rights 90 days','We are launching a ceramide repair cream for winter. Looking for a creator who can explain barrier science without jargon, in a 30-day honest-review format. Product shipped ahead of shoot.','open','2026-12-02'),
('brf_kalahari','brd_kalahari','Cold-brew morning ritual series','Food & Recipes',22000,'4 weeks','3 short videos + 1 recipe collaboration','Kalahari Cold Brew launches in January. We want three real morning moments — commute, gym, desk — shot in the creator''s own space. No studio polish.','open','2026-12-04'),
('brf_northline','brd_northline','SME fees explained, honestly','Finance & Business',35000,'8 weeks','1 long-form video + 2 LinkedIn posts + 1 webinar host','Northline charges no monthly fee and no hidden FX margin. We need a credible voice to walk SME owners through what that actually saves them.','open','2026-12-01'),
('brf_vela','brd_vela','Comrades training block, documented','Fitness & Wellness',16000,'10 weeks','Weekly Reel series + race-day vlog','Document a real 10-week Comrades prep block in Vela kit. Honest about the hard days. We supply kit for the full block and race day.','open','2026-11-27'),
('brf_ubuntu','brd_ubuntu','Rental kitchen glow-up','Home & DIY',9000,'3 weeks','1 Reel + 1 carousel + before/after stills','Budget makeover of a rental kitchen using our peel-and-stick range. Emphasise damage-free, deposit-safe.','open','2026-12-05'),
('brf_orbit','brd_orbit','Orbit 7 launch review cycle','Tech & Gadgets',45000,'5 weeks','Launch-day video + 2 follow-ups at 14 and 30 days','Orbit 7 ships in January. We want a launch review, then honest 14-day and 30-day follow-ups — including what got worse.','open','2026-11-29'),
('brf_lumo2','brd_lumo','SPF reapplication, made practical','Beauty & Skincare',15000,'3 weeks','2 Reels + 1 carousel','Back-to-school SPF content for students. Practical reapplication over makeup, in real campus conditions.','filled','2026-11-18');

-- ---------------------------------------------------------------- collabs
INSERT INTO collabs (id, creator_id, brief_id, status, created_at, updated_at) VALUES
('col_1','crl_lerato','brf_lumo2','Delivered','2026-11-18','2026-12-03'),
('col_2','crl_sipho','brf_vela','In progress','2026-11-28','2026-12-06'),
('col_3','crl_kofi','brf_orbit','Negotiating','2026-12-01','2026-12-04'),
('col_4','crl_naledi','brf_ubuntu','Invited','2026-12-06','2026-12-06'),
('col_5','crl_aisha','brf_lumo2','Paid','2026-11-19','2026-12-02'),
('col_6','crl_thandiwe','brf_lumo','Invited','2026-12-03','2026-12-03');

-- ---------------------------------------------------------------- threads
INSERT INTO threads (id, title, category, author, body, created_at) VALUES
('thr_rates','How do you price a 3-video series with 90-day usage?','Rates & contracts','Lwazi Sibanda','I keep getting asked for "usage rights" as a line item and I''m never sure what to add. Flat 30%? Per extra month? Curious how the rest of you quote this.','2026-12-02'),
('thr_pitch','What actually lands you a brand retainer?','Winning work','Zanele Mahlangu','Three inbound briefs this month, all one-off campaigns. For those of you on retainers — did it start as a campaign that went well, or did you pitch it upfront?','2026-12-04'),
('thr_briefs','Brands: what makes a brief easy to say yes to?','Brief feedback','Tendai Chikafu','I''ve started replying to vague briefs with a one-page scope and a fixed price. Brands seem to prefer it. Anyone else doing this?','2026-11-29'),
('thr_payment','Chasing late payments without burning the bridge','Rates & contracts','Rudo Mutasa','Invoice is 45 days late. What''s your escalation order? Polite nudge, then what?','2026-12-01');

INSERT INTO posts (id, thread_id, author, body, created_at) VALUES
('p1','thr_rates','Thandiwe Moyo','I quote usage as +25% for 90 days, +40% for a year. If they want perpetual, it is +60% or a renewal clause. Never free.','2026-12-02'),
('p2','thr_rates','Aisha Bello','Same, but I bundle the first 30 days into the base rate. It makes the conversation about extension, not permission.','2026-12-03'),
('p3','thr_pitch','Lerato Dlamini','Campaign first, 100%. Retainers come from a result they can point at in a board meeting. Give them one number to quote.','2026-12-04'),
('p4','thr_pitch','Brian Okoth','I pitch the retainer in the wrap-up deck: 3-month plan, fixed monthly deliverable, 10% off the campaign rate. Works about a third of the time.','2026-12-05'),
('p5','thr_briefs','Naledi Khumalo','Deadline, single decision maker, and what "done" looks like. If a brief has those three, I say yes in a day.','2026-11-30'),
('p6','thr_briefs','Maya Naidoo','Also: say the budget up front. A number removes two rounds of email.','2026-12-01'),
('p7','thr_payment','Sipho Ndlovu','Nudge at 7 days, call at 14, pause delivery at 21, formally demand at 30. In writing every time.','2026-12-02');
