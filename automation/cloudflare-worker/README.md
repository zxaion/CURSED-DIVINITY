# SEVEN SAGA Story Orchestrator

Cloudflare Worker that receives authenticated scheduled/manual runs, reads the canonical story context from GitHub, asks the OpenAI API for one bounded development task, and opens a **draft pull request**. It never merges automatically.

## Required configuration

Create a Cloudflare Worker and configure these Worker secrets:

- `OPENAI_API_KEY`: API key for an OpenAI API project with API billing enabled.
- `OPENAI_MODEL`: a model identifier available to that API project.
- `GITHUB_TOKEN`: fine-grained GitHub token limited to this repository.
- `GITHUB_OWNER`: `zxaion`.
- `GITHUB_REPO`: `CURSED-DIVINITY`.
- `CRON_SECRET`: long random secret shared with the GitHub Actions repository secret.
- Optional variable `GITHUB_BASE_BRANCH`: `main`.

GitHub token permissions:
- Contents: Read and write
- Pull requests: Read and write
- Metadata: Read-only

Do not put API keys or tokens in source files, commits, chat messages, or `.dev.vars.example`.

## Deploy from a computer or Android terminal

Install Node.js and Wrangler, then:

```bash
cd automation/cloudflare-worker
npm install -g wrangler
wrangler login
wrangler secret put OPENAI_API_KEY
wrangler secret put OPENAI_MODEL
wrangler secret put GITHUB_TOKEN
wrangler secret put GITHUB_OWNER
wrangler secret put GITHUB_REPO
wrangler secret put CRON_SECRET
wrangler deploy
```

Enter secret values only in Wrangler's interactive prompts. Set optional `GITHUB_BASE_BRANCH` in Worker settings or with `wrangler secret put GITHUB_BASE_BRANCH`.

Verify deployment:

```bash
curl https://YOUR-WORKER.workers.dev/health
```

Expected response includes `"status": "ok"`.

## GitHub repository secrets

In GitHub: Settings → Secrets and variables → Actions → New repository secret.

Add:
- `SEVEN_SAGA_WORKER_URL`: Worker base URL, e.g. `https://seven-saga-story-orchestrator.YOUR-SUBDOMAIN.workers.dev`.
- `SEVEN_SAGA_CRON_SECRET`: the exact same value as Worker `CRON_SECRET`.

## Execution

GitHub Actions invokes the Worker daily at 01:17 UTC (08:17 WIB) and supports manual dispatch. The Worker reads the six required project context files, selects one bounded item from `13_AI_CONTEXT/NEXT_TASKS.md`, and creates at most four Markdown file edits in a draft PR.

The branch name is date-scoped in Asia/Jakarta. A second run on the same date will not create a duplicate branch. PRs require human/publisher review and merge.

## Operational limits

- This first version automates text/document development, not image generation, lettering, or publishing.
- The model/API usage is billed separately by the API provider; a ChatGPT subscription does not include API credits.
- GitHub Actions scheduled runs can be delayed by GitHub and may be disabled for inactive repositories.
- Worker requests have execution and provider rate limits. Keep each run bounded.
- The agent must never modify workflow, automation, secret, or deployment files.
- If the Worker or API is not configured, the scheduled workflow will fail visibly; it does not silently claim completion.
