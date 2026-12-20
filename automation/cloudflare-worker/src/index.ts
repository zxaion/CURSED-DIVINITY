interface Env {
  OPENAI_API_KEY: string;
  OPENAI_MODEL: string;
  GITHUB_TOKEN: string;
  GITHUB_OWNER: string;
  GITHUB_REPO: string;
  GITHUB_BASE_BRANCH?: string;
  CRON_SECRET: string;
}

type Edit = { path: string; content: string; reason: string };
type AgentPlan = { summary: string; edits: Edit[]; nextTask: string };

const REQUIRED_CONTEXT = [
  "README.md",
  "CANON_RULES.md",
  "13_AI_CONTEXT/PROJECT_CONTEXT.md",
  "13_AI_CONTEXT/CURRENT_STATE.md",
  "13_AI_CONTEXT/NEXT_TASKS.md",
  "13_AI_CONTEXT/PHASE_9_CREATIVE_DELEGATION_AND_EXECUTION_PLAN.md",
  "02_MYTHOLOGY/cosmology.md",
  "02_MYTHOLOGY/nameless_subject.md",
  "07_ARTIFACTS/eternal_soul_stone_architecture.md",
  "04_CHARACTERS/akira_kurogane.md",
  "04_CHARACTERS/amaya_kurogane.md",
  "04_CHARACTERS/astaroth.md",
  "05_POWER_SYSTEM/eidolon_system.md",
  "08_STORY_ARCS/seven_sagas.md",
  "08_STORY_ARCS/saga_01_the_broken_moon_detailed_outline.md",
];

const EDITABLE_ROOTS = [
  "01_STORY_BIBLE/",
  "02_MYTHOLOGY/",
  "03_WORLD_BUILDING/",
  "04_CHARACTERS/",
  "05_POWER_SYSTEM/",
  "06_FACTIONS/",
  "07_ARTIFACTS/",
  "08_STORY_ARCS/",
  "09_EPISODES/",
  "10_TIMELINE/",
  "11_VISUAL_BIBLE/",
  "12_AI_PRODUCTION/",
  "13_AI_CONTEXT/",
];
const EDITABLE_FILES = new Set(["CANON_RULES.md", "CHANGELOG.md", "MASTER_INDEX.md"]);

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

function allowedPath(path: string): boolean {
  if (!path || path.startsWith("/") || path.includes("..") || path.includes("\\") || !path.endsWith(".md")) return false;
  return EDITABLE_FILES.has(path) || EDITABLE_ROOTS.some((root) => path.startsWith(root));
}

function jakartaDate(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta", year: "numeric", month: "2-digit", day: "2-digit",
  }).format(new Date());
}

async function github(env: Env, path: string, init: RequestInit = {}): Promise<any> {
  const response = await fetch(`https://api.github.com/repos/${env.GITHUB_OWNER}/${env.GITHUB_REPO}${path}`, {
    ...init,
    headers: {
      accept: "application/vnd.github+json",
      authorization: `Bearer ${env.GITHUB_TOKEN}`,
      "x-github-api-version": "2022-11-28",
      "content-type": "application/json",
      ...(init.headers || {}),
    },
  });
  const body = await response.text();
  if (!response.ok) throw new Error(`GitHub API ${response.status}: ${body.slice(0, 1200)}`);
  return body ? JSON.parse(body) : {};
}

async function readMarkdown(env: Env, path: string, ref: string): Promise<string> {
  const file = await github(env, `/contents/${path.split("/").map(encodeURIComponent).join("/")}?ref=${encodeURIComponent(ref)}`);
  if (file.encoding !== "base64" || typeof file.content !== "string") throw new Error(`Unsupported GitHub content encoding for ${path}`);
  const binary = atob(file.content.replace(/\n/g, ""));
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

async function askModel(env: Env, context: Record<string, string>): Promise<AgentPlan> {
  const instructions = `You are the delegated creative development system for the original WEBTOON SEVEN SAGA.
The repository is the canonical project record. Follow CANON_RULES.md and the authority hierarchy exactly.
The creator delegated routine creative decisions: do not ask for routine approvals. Preserve established canon and never overwrite an explicit creator decision.
Treat proposed ideas as proposals unless the delegation plan authorizes promoting a coherent decision. Clearly label newly authored decisions as assistant-authored under delegated authority.
Do not invent claims about work that has not been done. Do not claim images/artwork were generated.
Choose ONE bounded, highest-priority unfinished task from NEXT_TASKS.md. Work on it with enough depth to create useful durable documentation.
Use the English master language. Keep Indonesian localization separate.
Do not change unrelated files. Synchronize affected continuity/index/changelog/state files only when appropriate.
Return JSON only with this shape:
{"summary":"short work summary","nextTask":"one precise next task","edits":[{"path":"repository-relative markdown path","reason":"why this file changes","content":"complete replacement file content"}]}
Rules: 1–4 edits maximum; every path must be a Markdown file in the story documentation directories or one of CANON_RULES.md, CHANGELOG.md, MASTER_INDEX.md. Each content value must be the COMPLETE file, not a diff. Do not edit README, workflows, automation code, secrets, or configuration. Do not invent existing file content: only edit a file whose complete content is included in the context, or create a new clearly named file with status labels. If a required file is missing from context, do not edit it. Do not make empty/no-op edits. Keep each output file reasonably sized. If no safe useful change is possible, return edits: [].`;

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: { authorization: `Bearer ${env.OPENAI_API_KEY}`, "content-type": "application/json" },
    body: JSON.stringify({
      model: env.OPENAI_MODEL,
      input: [
        { role: "system", content: [{ type: "input_text", text: instructions }] },
        { role: "user", content: [{ type: "input_text", text: "Repository context follows. Select and complete one bounded task.\n\n" + Object.entries(context).map(([name, value]) => `===== ${name} =====\n${value}`).join("\n\n") }] },
      ],
      text: { format: { type: "json_object" } },
      max_output_tokens: 14000,
    }),
  });
  const body: any = await response.json();
  if (!response.ok) throw new Error(`OpenAI API ${response.status}: ${JSON.stringify(body).slice(0, 1400)}`);
  const text = body.output_text || body.output?.flatMap((item: any) => item.content || []).find((part: any) => part.type === "output_text")?.text;
  if (!text) throw new Error("OpenAI returned no structured output text");
  const plan = JSON.parse(text) as AgentPlan;
  if (!Array.isArray(plan.edits) || plan.edits.length > 4) throw new Error("Agent output failed edit-count validation");
  for (const edit of plan.edits) {
    if (!allowedPath(edit.path) || typeof edit.content !== "string" || !edit.content.trim()) {
      throw new Error(`Agent output contains an invalid edit path or empty content: ${String(edit.path)}`);
    }
    if (edit.content.length > 90000) throw new Error(`Agent output too large for one file: ${edit.path}`);
  }
  return plan;
}

async function createProposal(env: Env, plan: AgentPlan): Promise<any> {
  const base = env.GITHUB_BASE_BRANCH || "main";
  const date = jakartaDate();
  const branch = `automation/story-agent-${date}`;
  const baseRef = await github(env, `/git/ref/heads/${encodeURIComponent(base)}`);
  const baseSha = baseRef.object.sha;

  try {
    await github(env, `/git/ref/heads/${branch}`);
    return { status: "already_processed", branch, message: "A branch for this Jakarta date already exists; refusing to duplicate the run." };
  } catch (error) {
    if (!String(error).includes("GitHub API 404")) throw error;
  }

  const createdRef = await github(env, "/git/refs", {
    method: "POST",
    body: JSON.stringify({ ref: `refs/heads/${branch}`, sha: baseSha }),
  });

  try {
    const tree = await github(env, "/git/trees", {
      method: "POST",
      body: JSON.stringify({
        base_tree: baseRef.object.sha,
        tree: plan.edits.map((edit) => ({
          path: edit.path, mode: "100644", type: "blob", content: edit.content,
        })),
      }),
    });
    const commit = await github(env, "/git/commits", {
      method: "POST",
      body: JSON.stringify({
        message: `story-agent: ${plan.summary.slice(0, 120)}`,
        tree: tree.sha,
        parents: [baseSha],
      }),
    });
    await github(env, `/git/refs/heads/${branch}`, {
      method: "PATCH", body: JSON.stringify({ sha: commit.sha, force: false }),
    });
    const pr = await github(env, "/pulls", {
      method: "POST",
      body: JSON.stringify({
        title: `[SEVEN SAGA Agent] ${plan.summary.slice(0, 180)}`,
        head: branch,
        base,
        draft: true,
        body: [
          "## Automated story-development proposal",
          "",
          plan.summary,
          "",
          "## Files changed",
          ...plan.edits.map((edit) => `- \`${edit.path}\` — ${edit.reason}`),
          "",
          "## Next task",
          plan.nextTask || "Continue from NEXT_TASKS.md.",
          "",
          "## Safety",
          "- Draft PR only; no automatic merge.",
          "- Canon and continuity must be checked before merge.",
          "- Artwork generation and publisher decisions are outside this workflow.",
        ].join("\n"),
      }),
    });
    return { status: "proposal_created", branch, pullRequest: pr.html_url, number: pr.number, commit: commit.sha, changedFiles: plan.edits.map((e) => e.path) };
  } catch (error) {
    // Keep the branch as an auditable failed-run checkpoint; do not force-push or delete it.
    throw new Error(`Proposal creation failed after branch creation (${createdRef.ref}): ${String(error)}`);
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (request.method === "GET" && url.pathname === "/health") {
      return json({ service: "seven-saga-story-orchestrator", status: "ok", date: jakartaDate() });
    }
    if (request.method !== "POST" || url.pathname !== "/run") return json({ error: "Not found" }, 404);
    const supplied = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "") || "";
    if (!env.CRON_SECRET || supplied !== env.CRON_SECRET) return json({ error: "Unauthorized" }, 401);
    for (const key of ["OPENAI_API_KEY", "OPENAI_MODEL", "GITHUB_TOKEN", "GITHUB_OWNER", "GITHUB_REPO"]) {
      if (!(env as any)[key]) return json({ error: `Missing Worker configuration: ${key}` }, 503);
    }
    try {
      const base = env.GITHUB_BASE_BRANCH || "main";
      const context: Record<string, string> = {};
      for (const path of REQUIRED_CONTEXT) context[path] = await readMarkdown(env, path, base);
      const plan = await askModel(env, context);
      if (!plan.edits.length) return json({ status: "no_change", summary: plan.summary, nextTask: plan.nextTask });
      const result = await createProposal(env, plan);
      return json({ ...result, summary: plan.summary, nextTask: plan.nextTask });
    } catch (error) {
      return json({ error: String(error) }, 500);
    }
  },
};
