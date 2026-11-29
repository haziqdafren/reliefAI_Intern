// Podcast content.
//
// Episode titles, dates, descriptions and YouTube IDs are taken from the
// channel feed (youtube.com/@LeadWithBalance). Descriptions are verbatim up to
// the chapter list and social-link block, which the page omits.
//
// When this moves to Airtable, keep these types as the component contract:
// the page only depends on the shapes below, not on where the data comes from.

export interface PodcastResource {
  label: string;
  /** Public URL of the downloadable file. */
  url: string;
  /** Shown next to the label, e.g. "PDF · 240 KB". Optional. */
  meta?: string;
}

export interface PodcastEpisode {
  /** Stable key. Also used as the episode number shown beside the thumbnail. */
  number: number;
  title: string;
  /** ISO date (YYYY-MM-DD) — formatted for display by the page. */
  date: string;
  /** Full description revealed by "Read more". */
  description: string;
  /** YouTube video ID. Drives both the thumbnail and the watch link. */
  youtubeId: string;
  /** Supplementary documents offered under "Read more". */
  resources?: PodcastResource[];
}

export interface PodcastChannel {
  label: string;
  url: string;
  /** Selects the platform glyph. Channels without one render label-only. */
  icon?: 'spotify' | 'youtube' | 'apple' | 'amazon';
  /** Shown in the home page's compact button row. */
  isPrimary?: boolean;
}

/**
 * Where the show can be followed. Order is preserved in the UI.
 *
 * A channel with a '#' url has no real link yet and is hidden rather than
 * rendered as a button that goes nowhere — fill the url in to reveal it.
 */
export const PODCAST_CHANNELS: PodcastChannel[] = [
  { label: 'Spotify', url: 'https://open.spotify.com/show/5mr3M8S0NGuLCtvZAvWhL3', icon: 'spotify', isPrimary: true },
  { label: 'YouTube', url: 'https://www.youtube.com/@LeadWithBalance', icon: 'youtube', isPrimary: true },
  { label: 'Apple Podcast', url: 'https://podcasts.apple.com/us/podcast/lead-with-balance-with-jessie-li/id6802936159', icon: 'apple', isPrimary: true },
  { label: 'Amazon Music', url: '#', icon: 'amazon' },
];

/** Channels that have a real link yet. */
export const activeChannels = (channels: PodcastChannel[] = PODCAST_CHANNELS) =>
  channels.filter((channel) => channel.url && channel.url !== '#');

export const PODCAST_TITLE = 'Lead With Balance';
export const PODCAST_TAGLINE =
  'Conversations with women who lead without losing themselves.';
export const PODCAST_CADENCE = 'New episodes every other Tuesday';

/**
 * Show artwork for the home page section. `webp` is served to browsers that
 * support it, with `src` as the fallback. While `src` is empty the section
 * falls back to a titled placeholder tile.
 */
export const PODCAST_ARTWORK: { src: string; webp?: string; alt: string } = {
  src: '/podcast-cover.jpg',
  webp: '/podcast-cover.webp',
  alt: `Cover art for the ${PODCAST_TITLE} podcast: Jessie Li in a navy pinstripe blazer`,
};

/** Newest first. The page renders them in this order. */
export const PODCAST_EPISODES: PodcastEpisode[] = [
  {
    number: 14,
    title: "Redefining the Finish Line: Body Image, Burnout, and Bootstrapping a Global Brand | Vriko Kwok",
    date: "2026-11-27",
    description: "𝐒𝐡𝐞 𝐰𝐚𝐬 𝐭𝐨𝐥𝐝 𝐬𝐡𝐞 𝐰𝐚𝐬 𝐭𝐨𝐨 𝐛𝐢𝐠 𝐭𝐨 𝐫𝐮𝐧. 𝐄𝐥𝐞𝐯𝐞𝐧 𝐦𝐨𝐧𝐭𝐡𝐬 𝐚𝐟𝐭𝐞𝐫 𝐬𝐭𝐚𝐫𝐭𝐢𝐧𝐠 𝐚𝐬 𝐚 𝐧𝐨𝐧-𝐫𝐮𝐧𝐧𝐞𝐫, 𝐬𝐡𝐞 𝐜𝐨𝐯𝐞𝐫𝐞𝐝 𝐦𝐨𝐫𝐞 𝐭𝐡𝐚𝐧 𝐭𝐡𝐫𝐞𝐞 𝐡𝐮𝐧𝐝𝐫𝐞𝐝 𝐤𝐢𝐥𝐨𝐦𝐞𝐭𝐫𝐞𝐬 𝐢𝐧 𝐚 𝐬𝐢𝐱-𝐝𝐚𝐲 𝐝𝐞𝐬𝐞𝐫𝐭 𝐮𝐥𝐭𝐫𝐚𝐦𝐚𝐫𝐚𝐭𝐡𝐨𝐧.\n\nBut this isn’t a conversation about pushing yourself harder.\n\nIt’s about recognising when other people’s expectations have become your own limits—and when your ambition keeps moving the finish line.\n\nIn this episode of Lead with Balance, Jessie Li sits down with Vriko Kwok—wellness entrepreneur, co-founder of Nourwish and Herbs’Oil Hawaii, Lululemon’s first full-size ambassador in Asia, two-time TEDx speaker, and Brazilian jiu-jitsu medallist.\n\nGrowing up in Hong Kong, Vriko faced bullying and body-shaming in spaces where she didn’t fit the conventional image of an athlete. Through martial arts and, later, Lululemon’s FURTHER ultramarathon and research initiative with UBC, she began discovering what her body could do beyond other people’s assumptions.\n\nThat same willingness to challenge expectations runs through her entrepreneurial journey: bootstrapping Nourwish, working through twenty-eight formulations, reaching Sephora, and expanding internationally.\n\nYet the answer to sustaining that ambition isn’t always more effort.\nVriko shares why she’s learning to give herself slack, stop becoming the bottleneck in her business, and protect the parts of life that have nothing to do with achievement—from time by the ocean to rescuing animals.\n\nIf you’re building a career you’re proud of but struggling to feel that anything you do is enough, this conversation offers a different way to think about success.\n\nIn this episode, we discuss:\n• The Myth of the \"Perfect\" Physique: How Vriko reframed early body-shaming and proved that your physical capability has absolutely nothing to do with fitting society's traditional mold.\n• The \"Nobody is Looking\" Liberation: Why letting go of perceived judgment and self-criticism is the ultimate cheat code to showing up authentically and finding joy in the things you aren't naturally \"great\" at yet.\n• Scaling Without Moving the Goalposts: The exact framework for preventing high-achiever burnout. Learn why giving yourself permission to hit 90% (instead of always demanding 120%), drawing ruthless boundaries, and stepping back to the ocean are vital for long-term success.\n• Community Over Ego: The truth about building a bootstrapped global brand. Discover why listening to real customer pain points and sharing honest, unpolished stories will always outperform curated perfection.",
    youtubeId: "NljucRZbzk8",
  },
  {
    number: 13,
    title: "Redefine What’s Possible: How to Own the Room with Amy Yang",
    date: "2026-11-20",
    description: "In this episode of Lead with Balance, host Jessie Li sits down with Amy Yang—Vice President of Marketing for APAC & IMEA at VistaJet & Vista Global, AsBAA \"Trailblazer of the Year,\" Advisory Board Member at Lingnan University, Lecturer at HKU Space, Founding Member at The Luxury Collective, and an international award-winning Latin dancer.\n\nFrom leaving a rigid state-owned airline to scaling a billion-dollar private jet brand across emerging markets, Amy reveals how high-achieving women can shed self-doubt, master creative risk-taking, and protect their personal passions without burning out.\n\nKey Takeaways:\n• Ditch the \"Small Potato\" Mindset: How you view yourself dictates how others perceive you—step into every room ready to take ownership and drive change.\n• Think Like a Business Owner: Don’t let a job description limit your impact; work backward from your ultimate goal and treat your projects as your own enterprise.\n• Ideas Are Powered by Execution: Even if someone else takes credit for your concept in a meeting, they cannot replicate your vision or execution—focus on the next big move.\n• Protect Your \"Me Time\" Through Passion: Maintaining an outlet completely separate from your career—like competitive dancing—provides the mental reset needed to prevent burnout and spark creativity.",
    youtubeId: "JQpOp-cWES0",
  },
  {
    number: 12,
    title: "Why Perfectionism is Keeping Women Financially Stuck",
    date: "2026-11-13",
    description: "Why do so many high-achieving women feel paralyzed by inaction, perfectionism, and financial anxiety despite crushing it in the boardroom?\n\nIn this episode of Lead with Balance, host Jessie Li sits down with Eleanor Coleman—an award-winning financial advisor, strategic operator, and passionate champion for women's financial literacy based in Hong Kong.\n\nWith two decades of experience across retail, private wealth, and UHNW advisory, Eleanor shares refreshing, no-nonsense insights on how high-performing women can shatter the illusion of perfection, take control of their financial futures, and uncouple their self-worth from relentless overworking.\n\nKey Takeaways:\n• Inaction is the Silent Killer: Waiting until you are 100% ready or holding yourself to impossible standards of perfection keeps you financially stagnant.\n• Money Equals Choices: Building financial independence isn't just about accumulating wealth—it's about gaining the freedom and autonomy to design the life you want.\n• Overcoming the \"Expert\" Trap: Even high-ranking corporate leaders and professionals struggle with financial jargon; asking basic questions is the first step to true confidence.\n• Shedding Perfectionism: You don't have to do everything yourself, and your self-imposed standards are often far higher than what anyone else expects of you.",
    youtubeId: "Dehp0yRBfTM",
  },
  {
    number: 11,
    title: "Elevate Your Public Speaking, Charisma & Sales Pitch with Michael X. Campion",
    date: "2026-11-07",
    description: "Some people walk into a room and you instantly trust them. It isn’t luck, and it isn’t a personality you’re born with.\n\nIn this episode of Lead with Balance, host Jessie Li sits down with executive coach and keynote speaker Michael X. Campion to break down executive presence: what it is, why it matters, and how to build it. If you’re a high achiever who has ever over-explained, rambled when challenged, or ended a great answer with a shaky “any questions?”, this one is for you. Michael also reviews Jessie’s own panel footage live, giving honest feedback on her body language, upward inflection and “landing the plane.”\n\nKey Takeaways:\n• Executive Presence is Built: Gravitas and charisma aren't traits you are simply born with; they are a collection of habits, communication skills, and behaviors that can be actively developed.\n• The Power of Calmness: Composure under pressure signals that you have weathered hard times and emerged on the other side as a trusted leader.\n• Micro-Bravery and Exposure: Overcoming public speaking fears or career pivots starts with small, consistent steps of exposure therapy rather than giant leaps.\n• Sell Without Selling: High-stakes sales and influence are not about being pushy or desperate; they are rooted in a genuine desire to understand and serve your client's needs.\n• Purpose Over Ego: Aligning your career choices with passion and higher purpose naturally builds an abundance mindset and drives long-term success.",
    youtubeId: "ewIpUWIixmQ",
  },
  {
    number: 10,
    title: "Preventive Health Leader: The Daily Habits Ambitious Women Need for Energy, Longevity, and Success",
    date: "2026-10-30",
    description: "Why do hyper-ambitious women continuously excel in male-dominated boardrooms, only to suffer silently from burnout, stress, and anxiety?\n\nIn this episode of Lead with Balance, host Jessie Lee sits down with Eva-Maria Hasenauer—Chief Commercial Officer at Lanserhof Group, world’s top integrated medical wellness, and visionary leader in preventive health.\n\nFrom scaling world-class medical wellness resorts across Europe to balancing high-stakes executive leadership with sustainable daily protocols, Eva-Maria shares sharp, actionable insights on how high-performing women can master gut health, implement non-negotiable wellness habits, set firm boundaries, and align career ambition with true longevity.\n\nKey Takeaways:\n• Foundational Wellness Over Quick Fixes: High-performance devices and bio-hacks only work when built on a consistent foundation of proper sleep, whole foods, and daily movement.\n• The Power of Daily Micro-Habits: Small, sustainable practices—like non-negotiable step counts, mindful chewing, and lighter evening meals—drive long-term vitality.\n• Listening to Your Body: Stripping away inflammation through a plant-forward, whole-food approach restores natural intuition and energy levels.\n• Strategic Support Systems: Utilizing professional coaching in phases and engaging with community empowers women to overcome imposter syndrome and own their seat at the table.\n• Prioritizing Prevention: Shifting society's view toward proactive healthcare, annual blood work, and routine diagnostics is essential for healthy aging.",
    youtubeId: "IulOkNDDrp0",
  },
  {
    number: 9,
    title: "If He Can Do It, You Can Too — Stop Waiting Until You’re Perfect | Sylvia To",
    date: "2026-10-23",
    description: "Why do hyper-ambitious women continuously excel in male-dominated boardrooms, only to suffer silently from burnout, stress, and anxiety?\n\nIn this episode of Lead with Balance, host Jessie Li sits down with Sylvia To—Director at Bullish Capital Management, Web3 investor, former institutional finance leader, and co-founder of Blue Balls.\n\nFrom navigating 24/7 financial markets to stepping off the perpetual burnout wheel, Sylvia delivers actionable strategies on how high-performing women can master wealth preservation, overcome self-doubt, set firm boundaries, and align career ambition with authentic fulfillment.\n\nIn this episode, we cover:\n• Why you can pull away from work without walking away from your career\n• The “5 out of 7 boxes” mindset that holds women back from asking\n• Where to start investing if you’re not from a finance background\n• The 5–10 year planning method Sylvia uses to define success\n• Why Sylvia says you can have both career success and love, if you’re honest about wanting both",
    youtubeId: "61l_JYnNqSw",
  },
  {
    number: 8,
    title: "Preventative Health Expert: Truth About Biohacking & 2 Non-Negotiable Habits for High Performers",
    date: "2026-10-16",
    description: "In this episode of Lead with Balance, host Jessie Li sits down with preventative expert Dr. Sinead Sheridan to unpack the truth about optimizing physical and mental performance under chronic stress.\n\nIf you are navigating high-pressure corporate environments, juggling endless professional and personal demands, and looking for science-backed, easy-to-implement protocols that actually move the needle, this conversation is your ultimate roadmap. From the effective predictor of longevity to the hidden truth about female cardiovascular health and why popular quick-fix trends might be destroying your metabolism, Dr. Sheridan delivers clear, non-negotiable protocols designed for time-poor leaders.\n\nIn this episode, you will learn:\n• Brain-Boosting Exercise: Physical movement alters brain chemistry, increasing hippocampus size for memory, releasing BDNF for nerve growth, and boosting dopamine, serotonin, and norepinephrine for executive focus.\n• The Hidden Female Heart Crisis: Cardiovascular disease presents differently in women (e.g., fatigue, nausea, jaw/arm pain instead of chest pain) and often hides in microvasculature, leading to frequent emergency room misdiagnoses.\n• Beyond Standard Bloodwork: Standard panels miss critical risk factors; tracking APO B and Lipoprotein(a) provides a true picture of cardiovascular risk.\n• The #1 Longevity Biomarker: Your VO2 Max (aiming for 35) is the single greatest predictor of all-cause mortality and functional capability as you age.\n• Foundations Over Hype: Advanced therapies like NAD+ infusions, hyperbaric oxygen, and red light are ineffective unless your core foundations—sleep, movement, and nutrition—are optimized first.",
    youtubeId: "_MclFLdXoF0",
  },
  {
    number: 7,
    title: "The Parenting Expert: The Dangerous Myth of \"Work-Life Balance\" & How To Finally Cure Mother's Guilt",
    date: "2026-10-09",
    description: "The pursuit of \"work-life balance\" is a dangerous myth. If you are exhausted from carrying the invisible load and constantly battling mother's guilt while trying to scale your career, it is time to throw out the old playbook. You cannot cure maternal guilt by simply trying to do more.\n\nIn this episode of Lead with Balance, host Jessie Li sits down with Heide Cheuk—a former corporate attorney turned Child & Family Psychotherapist, Family Mental Health Specialist, and Parenting Coach. Heide shares her expertise on why the traditional idea of \"work-life balance\" is a dangerous myth that keeps ambitious women trapped in cycles of perfectionism, maternal guilt, and severe burnout.\nIf you are a corporate executive, founder, or rising leader carrying the weight of high-pressure career demands while navigating parenting, relationships, and societal expectations, this conversation offers science-backed, actionable protocols to help you shift from constant overload to grounded, sustainable performance.\n\nKey Highlights & Takeaways:\n• The Myth of Balance: Why chasing an equal 50/50 split is mathematically impossible, and why high achievers must shift from striving for \"balance\" to recognizing \"seasons\".\n• Decoding Guilt vs. Shame: The critical cognitive distinction between \"mother's guilt\" and shame—and how to convert toxic guilt into immediate, actionable micro-steps.\n• Attunement Over Absence: Why spending just 20 to 30 minutes of deep, uninterrupted attunement with your child creates far more psychological safety than being physically present all day while mentally checked out.\n• The Neuroscience of De-escalation: A quick, 90-second self-regulation tool (Dr. Dan Siegel's Hand Model of the Brain) to calm your nervous system instantly during high-stress morning routines or corporate high-pressure moments.\n• Rupture & Repair: Why secure relationships aren't built on perfection—70% of parent-child interactions are naturally mismatched, making post-conflict repair the ultimate key to building emotional resilience in children.\n• Lightening the Invisible Load: Understanding the hidden mental toll of \"anticipating and monitoring\" family logistics, and how to execute the Harvard-developed CPE Framework (Conception, Planning, Execution) to delegate effectively without losing control.",
    youtubeId: "Skry_kbXQ1M",
  },
  {
    number: 6,
    title: "⁠Fertility Expert: What Every Ambitious Woman Needs to Know About Fertility, Career, and Motherhood",
    date: "2026-10-02",
    description: "Before you book an egg-freezing consultation or map out your family timeline, you need to hear the truth no one is talking about openly. High-achieving women are used to controlling every outcome, but when it comes to fertility, the corporate playbook stops working—leaving even the most successful leaders facing burnout in silence.\n\nIn this episode of Lead with Balance, host Jessie Li sits down with Jennifer Sossna-McGrath, Founder of Ovul Concierge. After navigating six years of her own complex fertility struggles, Jennifer now helps women bridge the gap between medical realities and mental well-being. Today, she unpacks the unspoken truths of fertility, egg freezing, and family planning that every ambitious woman needs to consider before starting her journey.\n\nJennifer shares actionable insights on:\n• The Superwoman Trap & Invisible Load: Why high achievers struggle to ask for support, and how offloading logistics prevents emotional burnout.\n• The Biological Reality of Egg Freezing: Demystifying egg reserve drop-offs after 30 and 35, AMH testing, and choosing the optimal time to act.\n• Cross-Border Fertility Logistics & Financial Planning: Navigating treatment costs in expensive hubs like Hong Kong (150k HKD) versus destination medical hubs like Thailand, Taiwan, Malaysia, and the Philippines.\n• Silent Struggles & Normalizing Grief: Breaking the taboos around miscarriage (1 in 5 pregnancies), male-factor infertility (40–50% of cases), and the hidden pain of internal competition/pregnancy announcements.\n• 3-Month Mindset & Holistic Protocol: Essential daily habits, Mediterranean nutrition, sleep, movement, stress management, and TCM support to optimize egg and sperm quality.\n• Managing Career and Motherhood: Why having a baby isn't the end of your executive career path, especially with strong support systems.\n\nYou cannot out-strategize your biological timeline, and you shouldn't have to navigate it in the dark. If you’re a high-achieving woman balancing a demanding career with the quiet pressure of family planning, consider this episode your wake-up call—and your roadmap for what to do next.",
    youtubeId: "Pk3gM5DCZ04",
  },
  {
    number: 5,
    title: "The Longevity Doctor: What Women Should Know Before Biohacking",
    date: "2026-09-25",
    description: "In this episode of Lead with Balance, host Jessie Li sits down with Dr. med. Jan Stritzke, MaHM—Specialist in Cardiology & Internal Medicine, expert in precision prevention, longevity, and medical wellness, and Medical Director at Lanserhof Sylt. Drawing on decades of clinical experience at the intersection of cardiovascular health, healthy ageing, and functional diagnostics, Dr. Stritzke breaks down why the conventional playbook for performance fails high-performing women—and what actually works instead.\n\nDr. Stritzke demystifies the distinction between lifespan and healthspan, exposing why blindly following viral wellness trends, NAD supplements, or extreme biohacks often backfires. Together, they walk through evidence-based, actionable protocols tailored for busy corporate leaders and entrepreneurs navigating chronic stress, perimenopause, travel, and high-pressure environments.\n\nIn this episode, we cover:\n• The Longevity Pyramid: Why standard preventive diagnostics (cancer screenings, cardiovascular checks, annual blood panels) must precede high-end longevity protocols.\n• Hallmarks of Ageing: Identifying your unique personal ageing drivers—from gut dysbiosis to mitochondrial health—rather than copying generic routines.\n• Movement & Key Longevity Biomarkers: Why hand grip strength and body impedance matter more than basic scale weight, and how spirometry/lactate testing identifies your true fat-burning zone.\n• Fueling & Muscle Preservation: The truth about protein intake, the danger of constant mTOR overactivation, and why post-workout timing matters.\n• Female-Specific Fasting Protocols: Why zero-calorie or aggressive fasting backfires for women (especially in the luteal phase), and how to align fasting with your hormonal cycle.\n• Weight Gain, Stress & Bioidentical Hormones: Why elevated stress prevents weight loss regardless of caloric deficit, and how bioidentical hormone replacement therapy (HRT) protects muscle mass, bone density, and arterial health.\n\nIf you’ve done everything right on paper and still feel exhausted, overcommitted, or frustrated by shifting metabolism, this conversation offers you science-based tools you can implement in your daily life!",
    youtubeId: "Ibj2gz-ghJA",
  },
  {
    number: 4,
    title: "Liz Bradford: When Working Harder Stops Working",
    date: "2026-09-17",
    description: "High-achieving women are rewarded for sprinting from day one—saying yes to everything, working twice as hard, and putting everyone else first. Until the system that got you here starts working against you.\n\nIn this episode of Lead with Balance, host Jessie Li sits down with Liz Bradford, former MD and COO in global banking (HSBC, Bank of America), performance coach, qualified trainer, and co-founder of Maia. After 21 years at the top, Liz burned out twice—once in London, then again after moving to Australia thinking a “relaxed” new life would fix it. Changing countries, jobs, and industries didn’t work. The problem wasn’t the environment. It was the playbook.\n\nLiz shares the advice she wishes someone had given her in her 20s: your career is a marathon, not a sprint. She breaks down:\n• Why taking time off isn’t enough—and what actually rebuilds you from burnout\n• The four pillars of wellbeing (and the one she added herself)\n• How to draw boundaries when you’re time-poor, in a male-dominated industry, and everyone’s urgent problem becomes yours\n• Finding purpose without quitting your job (values + strengths + passion)\n• The physical protocols that actually work for high-performing women—especially after 35: protein targets, strength training over cardio, morning fuel to flatten cortisol, why calorie counting and long-term intermittent fasting often backfire, and simple supplements that support energy, muscle, and hormones\n• Practical, evidence-based tools you can implement even when you’re exhausted, overcommitted, and still expected to outperform.\n\nIf you’ve done everything right on paper and still feel like something fundamental isn’t working, this conversation is for you.\n\nListen if you’re a high-achieving woman (corporate leader, entrepreneur, or rising talent) navigating high-stress environments, the sandwich generation, perimenopause, or the quiet question: Why am I still this tired?",
    youtubeId: "mzf-nNNhX90",
  },
  {
    number: 3,
    title: "Turn Burnout Into Growth: How to Rewire Your Mind for Success",
    date: "2026-09-11",
    description: "Success in the corporate world often demands our complete dedication, but what happens when life throws everything at you all at once? In this episode of Lead with Balance, I sit down with Sanam Thakur, cognitive neuroscience expert and the founder of the \"Rethink Lab\", to unpack the reality of chronic stress and the neuroscience of resilience.\n\nAs high-achieving professionals, we are conditioned to keep climbing the ladder, even when facing profound personal losses or internal struggles. We push through burnout, ignore our foundational needs, and continue to perform. But what happens when that relentless drive collides with major life shifts?\n\nIn this episode, we dive deep into the convergence of major life events she experienced about 10 years ago: getting married, receiving a massive corporate promotion, and losing her mother. She reveals how these simultaneous events led to chronic stress, ultimately forcing her to step away from her career to rebuild her foundational self-awareness.\n\nIf you've ever struggled to balance personal grief with professional expectations, or simply want to understand the science behind regaining control of your mind—this story will inspire you to rebuild your life.\n\nIn this episode, you will learn:\n• The Neuroscience of Flow: Understanding the critical differences between flow states and stress states in our daily lives.\n• Redefining Resilience: Why Sanam shifted her core driver from achievement to resilience after the passing of her mother.\n• Mental Scaffolding: How to identify your intrinsic values to build a sustainable psychological framework to overcome chronic stress.\n• Navigating Non-Linear Paths: Lessons learned from dropping out, returning to graduate, and learning that resilience means maintaining a sense of balance while constantly moving forward.",
    youtubeId: "FUu1wLMKkGs",
    resources: [
      { label: "Identify Your Core Intrinsic Values exercise", url: "https://therethin.kit.com/67f53a9b69", meta: "Free download" },
    ],
  },
  {
    number: 2,
    title: "The Cost of Perfectionism: How to Achieve More by Stressing Less",
    date: "2026-09-03",
    description: "Perfectionism is often worn like a badge of honor in the corporate world, but at what cost? In this episode of Lead with Balance, I sit down with Dr. Claire Christopher to unpack the hidden dangers of chronic overachievement.\n\nAs high-achieving women, we are conditioned to wear masks. We put on our armor to survive in hyper-competitive, male-dominated industries, we strive for perfection to out-perform expectations, and we constantly put everyone else—our bosses, our partners, our children—before ourselves. But what happens when that relentless drive leads to burnout?\n\nClaire Christopher is a clinical psychologist, relationship counsellor, and clinical hypnotherapist with over 16 years of experience, currently serving as a Counsellor at Psynamo Group Limited and the President of the Psychotherapy Society of Hong Kong. Before dedicating her practice to helping high-performing professionals break the cycle of toxic perfectionism, she spent 20 years navigating the intense, fast-paced finance industries of the UK and Hong Kong. She shares her unfiltered clinical expertise and personal journey to help us redefine our relationship with success. We dive deep into the impossible \"rules\" we unconsciously set for ourselves, how childhood protective mechanisms trap us in a cycle of overworking, and the courageous steps it takes to rebuild your life around your true values. She also provides a quick 20-question assessment to help you determine if perfectionism is becoming a problem for you.\n\nIf you've ever felt the pressure to over-perform, struggled with the crushing weight of societal expectations, or simply forgot how to recharge yourself—this story will inspire you to reclaim your identity.\n\nIn this episode, you will learn:\n• The \"Tipping Line\": How to recognize when healthy ambition crosses into toxic perfectionism, triggering lack of sleep, anxiety, and relationship breakdowns.\n• The Three Perfectionist Rules: A deep dive into Identity, Fear of Evaluation, and Relational Responsibility—and how these mechanisms trap high-achieving women.\n• The \"4,000 Weeks\" Mindset: A powerful perspective shift to stop postponing joy and start prioritizing what truly matters in our short lives.\n• Sustainable Ambition: Practical, easy-to-implement protocols to start saying \"not now\" and make room for true restorative rest.",
    youtubeId: "sUf9V88CnsI",
    resources: [
      { label: "Are You a Perfectionist — self-check quiz", url: "https://bit.ly/4h7DOSj", meta: "PDF" },
    ],
  },
  {
    number: 1,
    title: "Jessie Li: Escaping Corporate Burnout & The Intimate Truth I’ve Never Shared",
    date: "2026-08-27",
    description: "For the first time ever, the microphone is turned on me.\n\nIn this very special, completely unscripted second episode of Lead with Balance, I handed the interviewer's chair over to a close friend and agreed to answer whatever they asked me. No pre-screened questions. No preparation. Just the raw, unfiltered truth.\n\nAs high-achieving women, we are conditioned to wear masks. We put on our armor to survive in hyper-competitive, male-dominated industries, we strive for perfection to out-perform expectations, and we constantly put everyone else—our bosses, our partners, our children—before ourselves. But what happens when the mask becomes too heavy?\n\nFrom navigating the hyper-intense world of investment banking to experiencing severe corporate burnout, I share my unfiltered journey of leaving a traditional career behind. We dive deep into the heavy reality of mom guilt, navigating a failing marriage while trying to keep it all together, and the courageous steps it takes to rebuild your life around your true passions.\n\nIf you've ever felt the pressure to over-perform, struggled with the crushing weight of societal expectations, or simply forgot how to recharge yourself—this story will inspire you to reclaim your identity.\n\nIn this episode, you will learn:\n• The \"Tabletop Strategy\": A practical, easy-to-implement framework to catch and prevent corporate burnout before it breaks you.\n• Somatic Release: How high-stress environments trap trauma in your body, and the exact physical protocols to release it.\n• The \"North Star Method\": A powerful tool to cut through the noise of people-pleasing and reconnect with your authentic self.\n• How to navigate the impossible double standards placed on working mothers without losing your mind.",
    youtubeId: "Ab2vChBU0uA",
  },
];
