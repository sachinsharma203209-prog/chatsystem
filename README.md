# ChatSystem Monorepo

TypeScript monorepo organized with **pnpm workspaces** + **Turborepo**.

## Structure

```txt
/apps
  /web                -> Next.js SaaS app (marketing + dashboard + billing/subscription)
  /widget             -> Embeddable chat widget
  /api                -> Fastify backend (REST modules + subscription endpoint)

/packages
  /ui                 -> Shared UI helpers/components
  /auth               -> Shared auth logic
  /types              -> Shared TypeScript types
  /rag-core           -> RAG business logic
  /database           -> Prisma schema package
  /config             -> Shared ESLint/TS config

/services
  /embedding-worker   -> Background embedding job processor
  /scraper-service    -> Website crawler service
  /vector-sync        -> Sync embeddings to vector DB

/infrastructure
  docker-compose.yml
  /k8s
  /terraform
```

## Product surface included

- Marketing landing and pricing pages with design system primitives.
- Dashboard bots overview with chat preview and subscription summary.
- Bot detail editing form and training page cards.
- Billing page with subscription card and invoice list.
- API modules: `auth`, `workspace`, `bot`, `chat`, `training`, `subscription`.

## Root commands

- `pnpm dev`
- `pnpm build`
- `pnpm lint`
- `pnpm typecheck`

## Widget embed

```html
<script src="https://cdn.yoursaas.com/widget.js" data-bot-id="abc"></script>
```
