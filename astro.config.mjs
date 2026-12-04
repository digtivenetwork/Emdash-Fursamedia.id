import node from "@astrojs/node";
import react from "@astrojs/react";
import { defineConfig } from "astro/config";
import emdash, { local } from "emdash/astro";
import { sqlite } from "emdash/db";

const SITE_ORIGIN = process.env.EMDASH_SITE_URL ?? "https://fursamedia.id";
const DATA_DIR = "/home/u624248332/domains/fursamedia.id";

const site = new URL(SITE_ORIGIN);
const isIp = /^[\d.]+$/.test(site.hostname);
const allowedOrigins = [site.origin];
if (!isIp && site.hostname !== "localhost") {
	allowedOrigins.push(`${site.protocol}//www.${site.hostname}`);
}

export default defineConfig({
	output: "server",
	adapter: node({
		mode: "standalone",
	}),
	image: {
		layout: "constrained",
		responsiveStyles: true,
	},
	integrations: [
		react(),
		emdash({
			siteUrl: SITE_ORIGIN,
			allowedOrigins,
			database: sqlite({
				url: `file:${process.env.DATABASE_PATH ?? `${DATA_DIR}/emdash.db`}`,
			}),
			storage: local({
				directory: process.env.UPLOADS_PATH ?? `${DATA_DIR}/uploads`,
				baseUrl: "/_emdash/api/media/file",
			}),
		}),
	],
	devToolbar: { enabled: false },
});
