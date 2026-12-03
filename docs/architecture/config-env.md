# Configuration and environment

This version requires no environment variables. The site uses only local content and does not consume external services. Scroll animation uses GSAP, Lenis, and Framer Motion entirely in the browser; the site map is a local SVG rather than a Mapbox integration.

Install dependencies with `pnpm install`; `pnpm-lock.yaml` is the only permitted lockfile. `pnpm-workspace.yaml` records the native dependency builds approved by pnpm.

Node.js 24 is the supported project runtime and is declared through `engines.node` in `package.json`, aligning local development, GitHub Actions, and Vercel's default runtime. GitHub Actions uses `pnpm/setup`, which reads the exact pnpm version from the `packageManager` field, installs Node.js 24, and caches the pnpm store. CI then installs with `pnpm install --frozen-lockfile`. The workflow requires no environment variables or repository secrets.

Husky is a development dependency. The `prepare` package script installs the repository hooks during dependency installation, and `.husky/pre-commit` defines the local quality gates. It requires no environment variables or secrets.

Vercel's native Git integration owns preview and production deployments. GitHub Actions does not deploy the application or require Vercel tokens.

When external services are introduced, add `.env.example`, never commit actual secrets, and document every variable here.

Repository-local planning, execution and staged-review skills live directly in
`.agents/skills/` with Codex UI metadata. The staged-review capture helper and
maintenance fixtures require Git and Python 3.9+ (standard library only). They
are development tooling, add no pnpm dependency and require no environment
variables. See [agent workflows](../features/agent-workflows.md).

`pnpm media:optimize` prepares the nine spatial-flow SVG derivatives using Sharp
already installed with Next.js. `--section programme|proposal` scopes those
exports. `--section materiality|reflection` selects the separate closing collection;
`--collection closing` selects all three prepared closing assets with a separate
5 MiB combined budget and provenance record. The default remains the original
nine-asset spatial-flow collection (10 MiB combined). `--check` verifies the
selected collection without writing; contradictory collection/section selectors
are rejected. The script never edits manifest sources. It requires no new
dependency or environment variable. See [media delivery](../features/landing-media-delivery.md).

The development server explicitly permits `127.0.0.1` in `allowedDevOrigins` so
both `localhost` and its IPv4 loopback alias can initialize Next's development
client. Without the alias, Next 16 can block the HMR connection and leave only
the server-rendered linear reading. This bounded development setting does not
change production origin handling or the spatial enhancement's motion/size gates.
