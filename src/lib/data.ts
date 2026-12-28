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

export const listPortraitGroups = () =>
	requestWithMetadata(client.queries.portraitGroupConnection({ first: 100 }));

export const listProjects = () =>
	requestWithMetadata(client.queries.projectConnection({ first: 200 }));

function byDateDesc(a?: string | null, b?: string | null) {
	return (b ? new Date(b).valueOf() : 0) - (a ? new Date(a).valueOf() : 0);
}

type PortraitMeta = {
	exifDate?: string;
	exifLocation?: string;
	srcset?: string;
	width?: number | null;
	height?: number | null;
};

async function readPortraitMeta(): Promise<Record<string, PortraitMeta>> {
	try {
		const mod = await import("../generated/portrait-meta.json");
		return (mod.default ?? mod) as Record<string, PortraitMeta>;
	} catch {
		return {};
	}
}

function groupRecord(group: unknown) {
	if (!group || typeof group !== "object") return null;
	return group as { date?: string | null; location?: string | null; name?: string | null };
}

async function portraitFilesFromDisk() {
	try {
		const { readdir, readFile } = await import("node:fs/promises");
		const path = await import("node:path");
		const dir = path.join(process.cwd(), "src/content/portrait");
		const files = (await readdir(dir)).filter((name) => name.endsWith(".json"));
		const records = [];
		for (const name of files) {
			const data = JSON.parse(await readFile(path.join(dir, name), "utf8"));
			records.push({
				...data,
				_sys: { filename: name.replace(/\.json$/, "") },
			});
		}
		return records;
	} catch {
		return [];
	}
}

async function groupFromDisk(group: unknown) {
	const existing = groupRecord(group);
	if (existing?.location || existing?.date || existing?.name) return existing;
	if (typeof group !== "string") return existing;
	try {
		const { readFile } = await import("node:fs/promises");
		const path = await import("node:path");
		const relative = group.replace(/^.*portrait-group\//, "").replace(/\.json$/, "");
		const file = path.join(process.cwd(), "src/content/portrait-group", `${relative}.json`);
		return JSON.parse(await readFile(file, "utf8"));
	} catch {
		return existing;
	}
}

export async function loadPortraitGallery() {
	const [page, portraits, meta, disk] = await Promise.all([
		getPortraitPage(),
		listPortraits(),
		readPortraitMeta(),
		portraitFilesFromDisk(),
	]);
	const fromTina = (portraits.data.portraitConnection.edges ?? []).flatMap((edge) =>
		edge?.node ? [edge.node] : [],
	);
	const seen = new Set(fromTina.map((portrait) => portrait._sys.filename));
	const merged = [
		...fromTina,
		...disk.filter((portrait) => !seen.has(portrait._sys.filename)),
	];
	const items = [];
	for (const portrait of merged) {
		const extra = meta[portrait._sys.filename] ?? {};
		const group = await groupFromDisk(portrait.group);
		const displayDate = portrait.date || group?.date || extra.exifDate || "";
		const displayLocation = portrait.location || group?.location || extra.exifLocation || "";
		items.push({
			...portrait,
			displayDate,
			displayLocation,
			srcset: extra.srcset || "",
			width: extra.width ?? null,
			height: extra.height ?? null,
		});
	}
	items.sort((a, b) => byDateDesc(a.displayDate, b.displayDate));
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
export type CmsPortrait = Awaited<ReturnType<typeof loadPortraitGallery>>["portraits"][number];
export type CmsProject = NonNullable<
	NonNullable<Awaited<ReturnType<typeof listProjects>>["data"]["projectConnection"]["edges"]>[number]
>["node"];
