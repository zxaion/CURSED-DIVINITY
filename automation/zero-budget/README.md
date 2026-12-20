# SEVEN SAGA — Zero-Budget Automation

## What this setup does

This setup uses GitHub Actions to assemble a daily editorial task packet from the repository's canon and continuity files. It does **not** call a paid AI API, deploy a Cloudflare Worker, or generate story chapters by itself.

The task packet is uploaded as a GitHub Actions artifact. Open the latest workflow run and download the artifact to use it as context in a ChatGPT writing session. After the writing session, changes can be committed through a reviewed Pull Request.

## Cost model

- GitHub Actions: uses the included free allowance for private repositories; standard runners are free for public repositories. Quotas and account policies apply.
- Cloudflare Worker: not required for this workflow.
- OpenAI API: not used.
- GitHub Models: not used; GitHub's documentation says GitHub Models was retired on July 30, 2026.
- ChatGPT app: can be used manually, but a ChatGPT subscription/app session is not an API endpoint for unattended workflows.

Never add a paid API key or enable paid billing to make this workflow run.

## Daily workflow

The workflow is scheduled for 08:17 WIB (01:17 UTC) and can also be started manually.

1. Open the repository on GitHub.
2. Open **Actions**.
3. Select **SEVEN SAGA Zero-Budget Story Assistant**.
4. Open the latest successful run.
5. Download the `seven-saga-task-packet` artifact.
6. Use the packet as context for a writing session.
7. Apply completed work in a separate branch and open a Pull Request.
8. Review canon, continuity, and file changes before merging.

GitHub may delay scheduled runs. Artifacts are retained for seven days.

## What is and is not automated

Automated:
- Daily/manual task-packet assembly.
- Inclusion of canon rules, project context, current state, next tasks, and delegation plan when present.
- Markdown whitespace/path validation on Pull Requests.

Not automated:
- AI reasoning or chapter writing.
- Image generation, lettering, panel assembly, or WEBTOON publishing.
- Automatic canon approval or merging.

## Why full unattended AI generation is not included

An unattended writer needs a model inference service. A free workflow runner does not include a general-purpose language model. Free inference quotas from third-party providers can change, be rate-limited, or be withdrawn, so this repository does not depend on one or promise permanent zero-cost AI generation.

This design keeps the project operational at zero API cost while preserving a manual AI-assisted writing loop. If a genuinely free and stable inference option becomes available, it can be evaluated separately without making the repository depend on it.

## Free-tier safeguards

- Do not configure payment methods or paid API credentials for this workflow.
- Check GitHub Actions usage and repository visibility before relying on scheduled runs.
- GitHub Free includes a monthly compute allowance for private repositories; overage can be billable if enabled. Public repositories receive free standard GitHub-hosted runner usage, subject to GitHub's policies.
- Keep workflows short and artifacts small.
- The workflow creates no commits and does not change canon automatically.
