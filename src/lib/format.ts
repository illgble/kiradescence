export function formatDate(value?: string | null) {
	if (!value) return "";
	const date = new Date(value);
	if (Number.isNaN(date.valueOf())) return "";
	return new Intl.DateTimeFormat("en", {
		month: "short",
		day: "numeric",
		year: "numeric",
	}).format(date);
}

export function paragraphs(value?: string | null) {
	return (value ?? "")
		.split(/\n\s*\n/)
		.map((part) => part.trim())
		.filter(Boolean);
}

export function resolveInstagram(feedId?: string | null, embed?: string | null) {
	const direct = feedId?.trim();
	if (direct) return { feedId: direct, embed: null as string | null };
	const code = embed?.trim();
	if (!code) return null;
	const match = code.match(/feed-id\s*=\s*["']([^"']+)["']/i);
	if (match?.[1]) return { feedId: match[1], embed: null };
	return { feedId: null, embed: code };
}

export function mediaKind(src?: string | null) {
	const clean = src?.split("?")[0]?.toLowerCase() ?? "";
	if (!clean) return "none";
	if (clean.endsWith(".json")) return "lottie";
	if (clean.endsWith(".webm") || clean.endsWith(".mp4") || clean.endsWith(".mov") || clean.endsWith(".m4v")) {
		return "video";
	}
	return "image";
}

export function faviconType(href: string) {
	const clean = href.split("?")[0]?.toLowerCase() ?? "";
	if (clean.endsWith(".svg")) return "image/svg+xml";
	if (clean.endsWith(".png")) return "image/png";
	if (clean.endsWith(".jpg") || clean.endsWith(".jpeg")) return "image/jpeg";
	if (clean.endsWith(".webp")) return "image/webp";
	if (clean.endsWith(".ico")) return "image/x-icon";
	return "image/svg+xml";
}
