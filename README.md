# SCENE VAULT

Independent Creative Production House — Kathmandu, Nepal.

> Stories deserve more than just being told. They deserve to be seen, felt, and remembered.

## Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- Framer Motion
- Lucide React

## Architecture

- **Zero backend / zero database**: All inquiries are handled client-side via `mailto:`, `tel:`, and WhatsApp links.
- **Brand identity**: Pure Black (`#000000`), Pure White (`#FFFFFF`), Scene Vault Pink (`#EC168C`), Dark (`#090909`), Gray (`#737373`), Light Gray (`#F2F2F2`).
- **Editable content**:
  - Studio details, team, services, process, and social links: `src/data/site.ts`
  - Portfolio frames and visual studies: `src/data/portfolio.ts`
  - Vector brand mark & favicon: `src/components/SceneVaultLogo.tsx`, `public/favicon.svg`, `public/logo-scene-vault.svg`

## Development

```bash
npm install
npm run dev
npm run build
```
