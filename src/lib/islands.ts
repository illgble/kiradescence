import type { IslandRegistry } from "@tinacms/astro/experimental";
import type { QueryResult } from "@tinacms/astro/data";
import type { ConfigQuery, ContactQuery } from "../../tina/__generated__/types";

import HomeBody from "../components/islands/HomeBody.astro";
import AboutBody from "../components/islands/AboutBody.astro";
import ContactBody from "../components/islands/ContactBody.astro";
import PortraitBody from "../components/islands/PortraitBody.astro";
import WorksBody from "../components/islands/WorksBody.astro";
import Header from "../components/Header.astro";
import Footer from "../components/Footer.astro";
import {
	getAbout,
	getConfig,
	getContact,
	getHome,
	loadPortraitGallery,
	loadWorksGallery,
	type CmsAbout,
	type CmsConfig,
	type CmsContact,
	type CmsHome,
} from "./data";

export const islands: IslandRegistry = {
	home: {
		fetch: () => getHome(),
		component: HomeBody,
		wrapper: { tag: "div" },
		propsFromData: (data) => ({
			data: (data as QueryResult<{ home: CmsHome }>).data?.home,
		}),
	},
	about: {
		fetch: () => getAbout(),
		component: AboutBody,
		wrapper: { tag: "div" },
		propsFromData: (data) => ({
			data: (data as QueryResult<{ about: CmsAbout }>).data?.about,
		}),
	},
	contact: {
		fetch: () => getContact(),
		component: ContactBody,
		wrapper: { tag: "div" },
		propsFromData: (data) => ({
			data: (data as QueryResult<ContactQuery>).data?.contact as CmsContact | undefined,
		}),
	},
	portrait: {
		fetch: () => loadPortraitGallery(),
		component: PortraitBody,
		wrapper: { tag: "div" },
		propsFromData: (data) => data as Record<string, unknown>,
	},
	works: {
		fetch: () => loadWorksGallery(),
		component: WorksBody,
		wrapper: { tag: "div" },
		propsFromData: (data) => data as Record<string, unknown>,
	},
	global: {
		fetch: () => getConfig(),
		component: Header,
		wrapper: { tag: "div" },
		propsFromData: (data, params) => ({
			config: (data as QueryResult<ConfigQuery>).data?.config as CmsConfig | undefined,
			page: params.get("page") ?? "home",
		}),
	},
	"global-footer": {
		fetch: async () => {
			const [config, contact] = await Promise.all([getConfig(), getContact()]);
			return {
				config: config.data?.config,
				contact: contact.data?.contact,
			};
		},
		component: Footer,
		wrapper: { tag: "div" },
		propsFromData: (data) => data as Record<string, unknown>,
	},
};
