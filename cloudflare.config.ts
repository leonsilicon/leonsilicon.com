import { defineConfig, triggers } from "cf/config";

// An assets-only Worker. Expo exports the site to dist/, and `bun run deploy` uploads it with `cf deploy ./dist`.
export default defineConfig({
  worker: {
    name: "leonsilicon-com",
    compatibilityDate: "2026-11-23",
    workersDev: false,
    previewUrls: false,
    // Serves install.html at /install and redirects /install/ and /install.html there.
    assets: { htmlHandling: "drop-trailing-slash" },
    triggers: [
      triggers.fetch({ pattern: "www.leonsilicon.com/*", zone: "leonsilicon.com" }),
      triggers.fetch({ pattern: "leonsilicon.com/*", zone: "leonsilicon.com" }),
    ],
  },
});
