import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import expressiveCode from 'astro-expressive-code';
import spectre from './package/src';
import { spectreDark } from './src/ec-theme';

// https://astro.build/config
const config = defineConfig({
	site: 'https://drspaniel.com',
	devToolbar: { enabled: false },
	output: 'static',
	integrations: [
		expressiveCode({
			themes: [spectreDark],
		}),
		mdx(),
		sitemap(),
		spectre({
			name: 'Daniel Gonzalez!',
			openGraph: {
				home: {
					title: "Daniel Gonzalez – IT, hardware & game dev",
					description: 'Montreal IT & hardware tech and game developer. Projects, game jams and more.',
				},
				blog: {
					title: 'Blog',
					description: '',
				},
				projects: {
					title: 'Projects',
				},
			},
				giscus: false,
		}),
	],
});

export default config;
