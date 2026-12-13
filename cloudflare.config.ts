import { bindings, defineConfig, triggers } from "cf/config";

/**
 * Secret-like files were detected but not read or migrated: .env, .env.example. Only `secrets.required` entries are migrated.
 * @see https://developers.cloudflare.com/workers/configuration/secrets/
 */

/**
 * Wrangler environments are selected through ctx.mode and the cf --mode flag.
 * @see https://developers.cloudflare.com/workers/wrangler/environments/
 */

/**
 * This migration needs manual work. Resolve every TODO in this file, then remove the error below.
 */
/**
 * TODO(@cloudflare): cf migrate: env.production: The Wrangler environment `production` conflicts with Vite's default `production` mode. Rename or remap this environment before using the generated config so Vite does not select it implicitly.
 * @see https://developers.cloudflare.com/workers/wrangler/environments/
 */
/**
 * TODO(@cloudflare): cf migrate: dev: Wrangler-specific tooling fields were not migrated because the Vite bundler is selected: dev.
 */
/**
 * TODO(@cloudflare): cf migrate: assets.directory: Vite may not deploy the files in the Wrangler assets directory `.svelte-kit/cloudflare`. If it's where your Vite build writes, remove this TODO. Otherwise, move its files into Vite's public folder (`public` by default), or point Vite's `publicDir` at it.
 * @see https://developers.cloudflare.com/workers/wrangler/configuration/
 */
/**
 * TODO(@cloudflare): cf migrate: env.production.assets.directory: Vite may not deploy the files in the Wrangler assets directory `.svelte-kit/cloudflare`. If it's where your Vite build writes, remove this TODO. Otherwise, move its files into Vite's public folder (`public` by default), or point Vite's `publicDir` at it.
 * @see https://developers.cloudflare.com/workers/wrangler/configuration/
 */
/**
 * TODO(@cloudflare): cf migrate: env.staging.assets.directory: Vite may not deploy the files in the Wrangler assets directory `.svelte-kit/cloudflare`. If it's where your Vite build writes, remove this TODO. Otherwise, move its files into Vite's public folder (`public` by default), or point Vite's `publicDir` at it.
 * @see https://developers.cloudflare.com/workers/wrangler/configuration/
 */
throw new Error("Migration incomplete. Resolve every cf migrate TODO in `cloudflare.config.ts`.");

export default defineConfig((ctx) => {
	switch (ctx.mode) {
		case "production": {
			return {
				worker: {
					name: "genshin-dictionary-production",
					compatibilityDate: "2026-01-20",
					compatibilityFlags: [
						"nodejs_compat",
						"nodejs_als",
					],
					workersDev: true,
					previewUrls: true,
					placement: {
						mode: "smart",
					},
					triggers: [
						triggers.fetch({
							pattern: "genshin-dictionary.com/*",
						}),
					],
					env: {
						NODE_ENV: bindings.text("production"),
						SERVER_ENV: bindings.text("production"),
						ASSETS: bindings.assets(),
					},
				},
			};
		}
		case "staging": {
			return {
				worker: {
					name: "genshin-dictionary-staging",
					compatibilityDate: "2026-01-20",
					compatibilityFlags: [
						"nodejs_compat",
						"nodejs_als",
					],
					workersDev: true,
					previewUrls: true,
					placement: {
						mode: "smart",
					},
					env: {
						NODE_ENV: bindings.text("production"),
						SERVER_ENV: bindings.text("staging"),
						ASSETS: bindings.assets(),
					},
				},
			};
		}
		default: {
			return {
				worker: {
					name: "genshin-dictionary",
					compatibilityDate: "2026-01-20",
					compatibilityFlags: [
						"nodejs_compat",
						"nodejs_als",
					],
					workersDev: true,
					previewUrls: true,
					placement: {
						mode: "smart",
					},
					env: {
						ASSETS: bindings.assets(),
					},
				},
			};
		}
	}
});
