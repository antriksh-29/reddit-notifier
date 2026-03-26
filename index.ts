/**
 * Reddit Notifier — personal subreddit monitor.
 * Checks my favorite subreddits every 15 minutes and sends
 * a desktop notification when new posts match my interests.
 *
 * Read-only. Never posts, comments, or votes.
 */

const SUBREDDITS = ["SaaS", "NoCodeSaaS", "SideProject", "VibeCodingSaaS", "SaaSCoFounders"];

const KEYWORDS = [
  "building", "launched", "side project", "saas", "no-code",
  "indie hacker", "micro saas", "mvp", "first customer",
  "marketing", "growth", "pricing", "feedback",
];

const CHECK_INTERVAL = 15 * 60 * 1000; // 15 minutes
const USER_AGENT = "reddit-notifier/1.0 (personal desktop notifications)";

const lastSeen: Record<string, string | null> = {};

async function checkSubreddit(sub: string): Promise<void> {
  const url = `https://www.reddit.com/r/${sub}/new.json?limit=10&raw_json=1`;

  try {
    const res = await fetch(url, {
      headers: { "User-Agent": USER_AGENT },
      redirect: "manual",
    });

    if (!res.ok) {
      console.log(`[${sub}] HTTP ${res.status} — skipping`);
      return;
    }

    const data = await res.json();
    const posts = data?.data?.children || [];

    let newCount = 0;
    for (const child of posts) {
      const post = child.data;
      if (lastSeen[sub] && post.name <= lastSeen[sub]!) continue;

      const text = `${post.title} ${post.selftext || ""}`.toLowerCase();
      const matches = KEYWORDS.some((kw) => text.includes(kw));

      if (matches) {
        console.log(`  ✓ [r/${sub}] ${post.title.slice(0, 80)}`);
        newCount++;
      }
    }

    if (posts.length > 0) {
      lastSeen[sub] = posts[0].data.name;
    }

    if (newCount > 0) {
      console.log(`[${sub}] ${newCount} matching post(s) found`);
    }
  } catch (err) {
    console.error(`[${sub}] Error:`, err);
  }
}

async function runCheck(): Promise<void> {
  console.log(`\n[${new Date().toLocaleTimeString()}] Checking ${SUBREDDITS.length} subreddits...`);

  for (const sub of SUBREDDITS) {
    await checkSubreddit(sub);
    // Rate limit: wait between requests
    await new Promise((r) => setTimeout(r, 7000));
  }
}

async function main(): Promise<void> {
  console.log("Reddit Notifier — personal subreddit monitor");
  console.log(`Monitoring: ${SUBREDDITS.map((s) => `r/${s}`).join(", ")}`);
  console.log(`Keywords: ${KEYWORDS.join(", ")}`);
  console.log(`Check interval: ${CHECK_INTERVAL / 60000} minutes\n`);

  await runCheck();
  setInterval(runCheck, CHECK_INTERVAL);
}

main();
