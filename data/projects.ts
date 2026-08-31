export type ProjectCategory =
	| "websites"
	| "web-apps"
	| "mobile-apps"
	| "ecommerce"
	| "branding";

export const categoryLabels: Record<ProjectCategory, string> = {
	websites: "Websites",
	"web-apps": "Web Apps",
	"mobile-apps": "Mobile Apps",
	ecommerce: "E-Commerce",
	branding: "Branding",
};

export type Project = {
	title: string;
	slug: string;
	category: ProjectCategory;
	shortDescription: string;
	year?: string;
	client?: string;
	technologies?: string[];
	coverImage: string;
	gallery?: string[];
	liveUrl?: string;
	caseStudy?: {
		overview?: string;
		problem?: string;
		solution?: string;
		results?: string;
	};
	featured: boolean;
};

/**
 * Real projects pulled from the live keycodeagency.com portfolio (screenshots + links).
 * Add a new project by appending an object here — the UI renders it automatically.
 * Only fields with real, known data are filled in; unknown fields (year, client,
 * technologies, case study) are intentionally left empty rather than invented.
 */
export const projects: Project[] = [
	{
		title: "Core House",
		slug: "core-house",
		category: "websites",
		shortDescription:
			"Web sajt za fitnes centar sa fokusom na treninge, transformaciju tela i zdrave navike.",
		coverImage: "/images/projects/core-house.webp",
		liveUrl: "https://corehouse.life/",
		featured: true,
	},
	{
		title: "Windy City NT",
		slug: "windy-city-nt",
		category: "websites",
		shortDescription:
			"Korporativni web sajt za kompaniju iz oblasti transporta i logistike tereta.",
		coverImage: "/images/projects/windy-city.webp",
		liveUrl: "https://windycitynt.com/",
		featured: true,
	},
	{
		title: "Euro Freight Services",
		slug: "euro-freight-services",
		category: "websites",
		shortDescription:
			"Web sajt za logističku kompaniju — dispatch, accounting i fleet usluge za vozni park.",
		coverImage: "/images/projects/euro-freight.webp",
		liveUrl: "https://eurofreightservices.com/",
		featured: true,
	},
	{
		title: "Box Art 21",
		slug: "box-art-21",
		category: "websites",
		shortDescription:
			"Web sajt za štampariju sa katalogom usluga štampe i proizvoda.",
		coverImage: "/images/projects/box-art-21.webp",
		liveUrl: "https://boxart21.rs/",
		featured: true,
	},
	{
		title: "Core House App",
		slug: "core-house-app",
		category: "web-apps",
		shortDescription: "",
		coverImage: "/images/projects/CoreHouseApp-UserManagament.png",
		gallery: ["/images/projects/CoreHouseApp-UserManagament.png", "", "", ""],
		featured: true,
	},
	{
		title: "Core House Web App",
		slug: "core-house-web-app",
		category: "web-apps",
		shortDescription: "",
		coverImage: "/images/projects/CoreHouseApp-Login.png",
		liveUrl: "https://app.corehouse.life/login",
		featured: true,
	},
];

export const projectCategoryFilters: {
	label: string;
	value: "all" | ProjectCategory;
}[] = [
	{ label: "ALL", value: "all" },
	{ label: "WEBSITES", value: "websites" },
	{ label: "WEB APPS", value: "web-apps" },
	{ label: "MOBILE APPS", value: "mobile-apps" },
	{ label: "E-COMMERCE", value: "ecommerce" },
	{ label: "BRANDING", value: "branding" },
];

export function getProjectBySlug(slug: string) {
	return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects() {
	return projects.filter((p) => p.featured);
}
