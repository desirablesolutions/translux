// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import sitemap from '@astrojs/sitemap';
import partytown from '@astrojs/partytown';
import compress from '@playform/compress';
import format from '@playform/format';
import inline from '@playform/inline';
import icon from 'astro-icon';

// ─── All Starlight config lives in starlight.conf.ts ───
import { starlightConfig } from './src/configs/starlight.conf';

// https://astro.build/config
export default defineConfig({
	site: 'https://translux.dev',
	integrations: [
		starlight(starlightConfig),
		sitemap(),
		partytown({ config: { forward: ["dataLayer.push"] } }),
		compress(),
		format(),
		inline(),
		icon(),
	],
	vite: {
		server: {
			watch: {
				usePolling: true,
				ignored: ['**/packages/**', '**/.git/**', '**/node_modules/**']
			}
		}
	}
});
