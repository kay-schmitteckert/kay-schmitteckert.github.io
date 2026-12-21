import { defineConfig } from 'astro/config';

const repository = process.env.GITHUB_REPOSITORY;
const [owner, name] = repository?.split('/') ?? [];
const personalSite =
  name?.toLowerCase() === `${owner?.toLowerCase()}.github.io`;

export default defineConfig({
  site:
    process.env.SITE_URL ??
    (owner
      ? `https://${owner}.github.io`
      : 'https://kay-schmitteckert.github.io'),
  base: process.env.BASE_PATH ?? (name && !personalSite ? `/${name}/` : '/'),
  output: 'static',
});
