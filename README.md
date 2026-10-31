# LucroClaro

**Inteligência de lucro real para pequenos negócios.**

O LucroClaro mostra onde está o dinheiro, onde há desperdício e qual ação tomar agora — sem virar contador.

## Proposta de valor

Pequenos empresários perdem dinheiro porque não sabem quais clientes, produtos ou canais realmente trazem lucro. O LucroClaro traduz seus números em decisões com impacto financeiro mensurável.

## Público-alvo

Donos e gestores de negócios com faturamento entre R$ 30k e R$ 2M/mês: clínicas, varejo, serviços, food, agências.

## Principais funcionalidades

- Landing page comercial com pricing e FAQ
- Autenticação (demo + estrutura para OAuth)
- Onboarding em 4 etapas
- Dashboard executivo com KPIs e gráficos
- Mapa de lucro (clientes, produtos, canais)
- Insights acionáveis com impacto em R$
- Simulador de cenários (paywall Pro)
- Billing preparado para Stripe

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4 + shadcn/ui
- Framer Motion, Recharts, Lucide
- React Hook Form + Zod
- Zustand
- Prisma + SQLite (local) / PostgreSQL (produção)
- Auth.js v5
- Stripe (stub + integração real opcional)

## Como rodar localmente

```bash
npm install
cp .env.example .env.local
# Edite .env.local se necessário

npx prisma db push
npm run db:seed

npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000)

**Conta demo:** `demo@lucroclaro.com` / `demo123456`

## Scripts

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm run start` | Servidor de produção |
| `npm run lint` | ESLint |
| `npm run db:push` | Sincronizar schema |
| `npm run db:seed` | Popular dados demo |

## Variáveis de ambiente

Veja [.env.example](.env.example):

- `DATABASE_URL` — SQLite local (`file:./dev.db`) ou PostgreSQL em produção
- `AUTH_SECRET` — segredo Auth.js
- `AUTH_URL` — URL base (ex: `http://localhost:3000`)
- `DEMO_EMAIL` / `DEMO_PASSWORD` — credenciais demo
- `STRIPE_*` — opcional para checkout real

## Estrutura do projeto

```txt
src/
  app/(public)/     # Landing, login, signup, pricing
  app/(dashboard)/  # App autenticada
  app/api/          # Auth, business, Stripe
  components/       # UI, marketing, dashboard, charts
  data/             # Mocks centralizados
  lib/analytics/    # Score, simulador, insights
  store/            # Zustand
prisma/             # Schema e seed
```

## Estratégia de monetização

| Plano | Preço | Ideal para |
|-------|-------|------------|
| Starter | R$ 97/mês | MEI, 1 negócio |
| Pro | R$ 197/mês | Crescimento, simulador + insights |
| Business | R$ 397/mês | Multi-unidade, equipe |

**Funil sugerido:** Anúncio (Meta/Google/LinkedIn) → Landing → Trial → Onboarding → Aha (dashboard + 1 insight) → Upgrade Pro

**Canais:** Google Ads ("margem de lucro pequena empresa"), Meta (donos de clínica/comércio), LinkedIn (B2B serviços)

**Argumentos:** ROI em 1 decisão; linguagem simples; simulador mostra ganho antes do upgrade

## Deploy (Vercel)

1. Conecte o repositório na Vercel
2. Adicione Postgres (Neon/Supabase) e atualize `DATABASE_URL`
3. Configure `AUTH_SECRET`, `AUTH_URL`, variáveis Stripe
4. `npx prisma migrate deploy` no build ou via script post-deploy

## Roadmap de produção

- [ ] Integração contábil (Omie, Conta Azul)
- [ ] Google OAuth
- [ ] Stripe Billing + Customer Portal
- [ ] Parser CSV no onboarding
- [ ] Insights com Vercel AI Gateway
- [ ] Multi-tenant por organização

## Observações técnicas

- MVP usa SQLite para fricção zero no setup local; troque `provider` para `postgresql` em produção
- Dados analíticos em `src/data/` — substituir por queries Prisma sem alterar UI
- Paywall Pro é visual; plano vem do `Subscription` no banco

## Licença

Projeto demonstrativo — uso conforme necessidade do autor.
