// Single source of truth for the scroll journey: section ids, nav labels and
// the public URLs that deep-link into them (kept identical to the old routes
// so the sitemap and shared links keep working).
export const SECTIONS = [
  { id: "hero", label: "Home", path: "/" },
  { id: "about", label: "About", path: "/about" },
  { id: "skills", label: "Skills", path: "/skills" },
  { id: "work", label: "Work", path: "/projects" },
  { id: "arena", label: "Arena", path: "/gaming" },
  { id: "journey", label: "Journey", path: "/resume" },
  { id: "contact", label: "Contact", path: "/contact" },
];

// URL segment (lower-cased) -> section id. Includes legacy aliases.
const SEGMENT_TO_ID = {
  "": "hero",
  about: "about",
  skills: "skills",
  onskills: "skills",
  projects: "work",
  gaming: "arena",
  resume: "journey",
  contact: "contact",
  testimonials: "hero",
};

export function resolveSegment(segment = "") {
  const id = SEGMENT_TO_ID[segment.toLowerCase()];
  if (!id) return null;
  return SECTIONS.find((s) => s.id === id);
}
