# Nuxt Minimal Starter

Look at the [Nuxt documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Setup

Make sure to install dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.

## Vercel production deployment

The [GitHub Actions workflow](.github/workflows/deploy-vercel.yml) builds and deploys the portfolio to Vercel production on pushes to the `deploy` branch.

Use a Vercel project with the Nuxt framework preset and add these repository secrets in GitHub under **Settings → Secrets and variables → Actions**.

- `VERCEL_TOKEN` comes from your Vercel account's access tokens and needs access to the target project.
- `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID` are the `orgId` and `projectId` in `.vercel/project.json` after linking the repository to the target project with `npx vercel link`.

Include the workflow when pushing the `deploy` branch. The deployment run and its URL are available under the repository's **Actions** tab.
