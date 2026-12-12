import { defineConfig, defineWorker } from 'cf/config';

export default defineConfig({
  worker: defineWorker({
    name: 'wonderlab-kids-science',
    compatibilityDate: '2026-12-11',
    assets: {
      notFoundHandling: 'single-page-application',
    },
  }),
});
