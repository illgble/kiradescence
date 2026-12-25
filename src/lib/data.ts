import { requestWithMetadata } from "@tinacms/astro/data";
import client from "../../tina/__generated__/client";

export const getConfig = () =>
	requestWithMetadata(client.queries.config({ relativePath: "config.json" }));

export const getHome = () =>
	requestWithMetadata(client.queries.home({ relativePath: "home.json" }), { priority: "primary" });

export const getAbout = () =>
	requestWithMetadata(client.queries.about({ relativePath: "about.json" }), { priority: "primary" });

export const getContact = () =>
	requestWithMetadata(client.queries.contact({ relativePath: "contact.json" }));

export const getPortraitPage = () =>
	requestWithMetadata(client.queries.portraitPage({ relativePath: "portrait.json" }), { priority: "primary" });

export const getWorksPage = () =>
	requestWithMetadata(client.queries.worksPage({ relativePath: "works.json" }), { priority: "primary" });

export const listPortraits = () =>
	requestWithMetadata(client.queries.portraitConnection({ first: 200 }));

export const listProjects = () =>
	requestWithMetadata(client.queries.projectConnection({ first: 200 }));

function byDateDesc(a?: string | null, b?: string | null) {
	return (b ? new Date(b).valueOf() : 0) - (a ? new Date(a).valueOf() : 0);
}

export async function loadPortraitGallery() {
	const [page, portraits] = await Promise.all([getPortraitPage(), listPortraits()]);
	const items = (portraits.data.portraitConnection.edges ?? [])
		.flatMap((edge) => (edge?.node ? [edge.node] : []))
		.sort((a, b) => byDateDesc(a.date, b.date));
	return { page: page.data.portraitPage, portraits: items };
}

export async function loadWorksGallery() {
	const [page, projects] = await Promise.all([getWorksPage(), listProjects()]);
	const items = (projects.data.projectConnection.edges ?? [])
		.flatMap((edge) => (edge?.node ? [edge.node] : []))
		.sort((a, b) => byDateDesc(a.date, b.date));
	return { page: page.data.worksPage, projects: items };
}

export type CmsConfig = NonNullable<Awaited<ReturnType<typeof getConfig>>["data"]["config"]>;
export type CmsHome = NonNullable<Awaited<ReturnType<typeof getHome>>["data"]["home"]>;
export type CmsAbout = NonNullable<Awaited<ReturnType<typeof getAbout>>["data"]["about"]>;
export type CmsContact = NonNullable<Awaited<ReturnType<typeof getContact>>["data"]["contact"]>;
export type CmsPortraitPage = NonNullable<Awaited<ReturnType<typeof getPortraitPage>>["data"]["portraitPage"]>;
export type CmsWorksPage = NonNullable<Awaited<ReturnType<typeof getWorksPage>>["data"]["worksPage"]>;
export type CmsPortrait = NonNullable<
	NonNullable<Awaited<ReturnType<typeof listPortraits>>["data"]["portraitConnection"]["edges"]>[number]
>["node"];
export type CmsProject = NonNullable<
	NonNullable<Awaited<ReturnType<typeof listProjects>>["data"]["projectConnection"]["edges"]>[number]
>["node"];
