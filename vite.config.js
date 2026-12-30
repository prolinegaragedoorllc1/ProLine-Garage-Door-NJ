import base44 from "@base44/vite-plugin"
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Inlines the entry stylesheet into index.html so it no longer blocks the
// first paint (Lighthouse: render-blocking requests). Only CSS that is loaded
// solely by index.html is inlined; CSS belonging to lazy chunks is untouched.
function inlineEntryCss() {
  return {
    name: 'inline-entry-css',
    apply: 'build',
    enforce: 'post',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        try {
          const bundle = ctx.bundle;
          if (!bundle) return html;

          // Collect CSS files that JavaScript chunks import, so they stay as files.
          const jsImported = new Set();
          Object.values(bundle).forEach((item) => {
            if (item.type === 'chunk' && item.viteMetadata?.importedCss) {
              item.viteMetadata.importedCss.forEach((f) => jsImported.add(f));
            }
          });

          Object.entries(bundle).forEach(([fileName, asset]) => {
            if (asset.type !== 'asset' || !fileName.endsWith('.css')) return;

            const base = fileName.split('/').pop();
            const escaped = base.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const linkRe = new RegExp(`<link[^>]*href="[^"]*${escaped}"[^>]*>`);
            if (!linkRe.test(html)) return;

            const css = typeof asset.source === 'string'
              ? asset.source
              : Buffer.from(asset.source).toString('utf8');
            html = html.replace(linkRe, `<style>${css}</style>`);
            // Keep the file when a JS chunk loads it too; drop it otherwise.
            if (!jsImported.has(fileName)) delete bundle[fileName];
          });
        } catch (e) {
          // Never break the build over this optimization.
        }
        return html;
      }
    }
  };
}

// https://vite.dev/config/
export default defineConfig({
  logLevel: 'error', // Suppress warnings, only show errors
  plugins: [
    base44({
      // Support for legacy code that imports the base44 SDK with @/integrations, @/entities, etc.
      // can be removed if the code has been updated to use the new SDK imports from @base44/sdk
      legacySDKImports: process.env.BASE44_LEGACY_SDK_IMPORTS === 'true'
    }),
    react(),
    inlineEntryCss(),
  ]
});