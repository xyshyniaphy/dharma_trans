import { bindings, defineConfig } from "cf/config";

/**
 * Secret-like files were detected but not read or migrated: .env. Only `secrets.required` entries are migrated.
 * @see https://developers.cloudflare.com/workers/configuration/secrets/
 */

export default defineConfig({
	worker: {
		name: "dharma-trans-bdb",
		compatibilityDate: "2024-11-01",
		compatibilityFlags: [
			"nodejs_compat",
		],
		entrypoint: "./src/api/index.ts",
		observability: {
			enabled: true,
		},
		assets: {
			notFoundHandling: "single-page-application",
		},
		domains: [
			"t.198066.xyz",
		],
		env: {
			ASSETS: bindings.assets(),
		},
	},
});
