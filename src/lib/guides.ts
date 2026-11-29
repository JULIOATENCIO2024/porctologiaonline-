// Guías SEO/GEO (estrategia en docs/ESTRATEGIA_SEO_GEO.md). Un archivo Markdown por artículo e idioma en
// src/guias/<lang>/<slug>.md. El mismo `key` en los 3 idiomas enlaza las versiones (hreflang).
import type { Lang, Faq, Ref } from '../data/types';

export type GuideFm = {
  key: string; // mismo en ES/EN/FR
  lang: Lang;
  slug: string; // sin barras
  title: string; // <title>, ≤ 60 caracteres
  description: string; // 140–160 caracteres
  h1: string;
  keyword: string; // palabra principal (Planificador de Google / Ahrefs)
  condition?: string; // key de la enfermedad relacionada (para enlace y CTA)
  summary: string; // respuesta directa de 40–60 palabras (bloque GEO)
  takeaways: string[]; // 3–5 puntos clave
  faqs: Faq[];
  refs: Ref[]; // 4–8 fuentes (guías y revisiones) de Consensus/PubMed
  date: string; // AAAA-MM-DD
  updated?: string;
  reviewer: string; // id del médico revisor (site.ts)
};

type Mod = { frontmatter: GuideFm; Content: unknown; rawContent?: () => string };
const mods = import.meta.glob<Mod>('../guias/*/*.md', { eager: true });

export type Guide = GuideFm & { Content: any; words: number; minutes: number };

export const guides: Guide[] = Object.values(mods)
  .map((m) => {
    const raw = m.rawContent ? m.rawContent() : '';
    const words = raw.split(/\s+/).filter(Boolean).length;
    return { ...m.frontmatter, Content: m.Content, words, minutes: Math.max(1, Math.round(words / 220)) };
  })
  .sort((a, b) => a.key.localeCompare(b.key));

export const GUIDE_BASE: Record<Lang, string> = { es: 'guias', en: 'guides', fr: 'guides' };
export const guidesOf = (lang: Lang) => guides.filter((g) => g.lang === lang);
export const guideOf = (lang: Lang, key: string) => guides.find((g) => g.lang === lang && g.key === key);
