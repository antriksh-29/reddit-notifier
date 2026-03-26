# Reddit Notifier

Personal script that monitors my favorite subreddits and sends me desktop notifications when new posts match my interests. Helps me stay engaged with the communities I care about without constantly refreshing Reddit.

## How it works

1. Checks a few subreddits I actively participate in every 15 minutes
2. Matches new posts against keywords I'm interested in (SaaS, side projects, no-code, building in public)
3. Sends me a desktop notification so I can read and respond manually
4. **Read-only** — never posts, comments, or votes on my behalf

## Subreddits I monitor

- r/SaaS
- r/NoCodeSaaS
- r/SideProject
- r/VibeCodingSaaS
- r/SaaSCoFounders

## Technical details

- Script-type Reddit app (server-to-server, no user OAuth flow)
- ~5 API calls every 15 minutes (one per subreddit)
- Well within Reddit's free tier rate limits (100 req/min)
- Runs on my local machine
- Node.js + TypeScript

## Usage

```bash
# Install dependencies
npm install

# Set up your Reddit API credentials
cp .env.example .env
# Edit .env with your client_id and client_secret

# Run
npm start
```

## Environment variables

```
REDDIT_CLIENT_ID=your_client_id
REDDIT_CLIENT_SECRET=your_client_secret
REDDIT_USERNAME=your_reddit_username
```

## What this does NOT do

- Does NOT auto-post, auto-comment, or auto-vote
- Does NOT collect or store any user data
- Does NOT access private or quarantined subreddits
- Does NOT scrape historical data
- Does NOT redistribute Reddit content
