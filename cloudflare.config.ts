import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  // stockpointsg@gmail.com account
  accountId: "c86cfefe575a549c307330c41a592475",
  worker: defineWorker({
    name: "stockpoint-website",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-16",
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
      // WEB3FORMS_ACCESS_KEY set as Worker secret after deploy
    },
  }),
});
