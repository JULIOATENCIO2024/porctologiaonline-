# Brief de redacción — Guías SEO/GEO de proctologiaonline.com

Lee antes: `BRIEF_CONTENIDO.md` (reglas legales y de tono, obligatorias), `docs/mapa-guias.json` (tema, slug, palabra
clave, datos) y `docs/evidencia/<key>.json` (fuentes y datos de Consensus). Escribe SOLO los archivos que se te asignan,
en `src/guias/<lang>/<slug>.md`.

## Objetivo
Posicionar en Google (SEO) y aparecer citados en ChatGPT, Gemini, Perplexity y AI Overviews (GEO) para búsquedas
informativas de proctología en todos los países del idioma, y llevar al lector a la teleconsulta (USD 50, 30 min).

## Extensión
- Cuerpo (Markdown, sin contar el frontmatter): **1 800 a 2 300 palabras**. Con resumen, puntos clave y FAQ, el total
  de la página supera las 2 000 palabras.
- Cuenta las palabras al terminar (`(Get-Content f.md -Raw) -split '\s+'` o similar) y ajusta.

## Estructura obligatoria del cuerpo
1. Párrafo inicial de 2–3 frases que responde la pregunta principal y usa la palabra clave en la primera frase.
2. 6–9 secciones `##` redactadas como **preguntas reales** del buscador («¿Qué es…?», «¿Cuáles son los síntomas…?»,
   «¿Cuándo ir al proctólogo?», «¿Cuánto dura la recuperación?»). Debajo de cada `##`, la **primera frase responde
   directo** (40–60 palabras), luego el detalle. Puedes usar `###`.
3. Al menos **una tabla** Markdown (comparativa de opciones, grados, síntomas vs. causas, etc.).
4. Al menos **una lista** con viñetas o numerada.
5. Datos concretos con cifra y atribución en el texto: «Según la guía de la Sociedad Europea de Coloproctología
   (ESCP, 2020)…», «Una revisión publicada en JAMA en 2025 estima…». Solo datos que estén en `docs/evidencia/<key>.json`.
   Nunca inventes cifras, estudios ni años.
6. Sección «Señales de alarma: cuándo ir a urgencias» (o equivalente EN/FR).
7. Sección sobre **cómo ayuda la teleconsulta** (qué se puede resolver por video y qué no) con enlace interno a la
   página de la enfermedad y a «cómo funciona»; si aplica, a «segunda opinión» o «tratarte en Lima». Tono informativo,
   no publicitario; 1 sola sección así.
8. 3–6 **enlaces internos** en total (ver lista abajo), con texto descriptivo.
9. NO pongas H1 (lo pone la plantilla), NI la lista de referencias, NI las FAQ en el cuerpo (van en el frontmatter).

## Frontmatter (YAML, exacto)
```yaml
---
key: hemorroides-externas          # del mapa, igual en los 3 idiomas
lang: es                           # es | en | fr
slug: hemorroides-externas         # del mapa
title: "Hemorroides externas: síntomas, causas y tratamiento"   # ≤ 60 caracteres, palabra clave al inicio
description: "…"                   # 140–160 caracteres, con la palabra clave y un beneficio claro
h1: "Hemorroides externas: qué son, síntomas y opciones de tratamiento"
keyword: "hemorroides externas"
condition: hemorroides             # del mapa ("" si no tiene)
summary: "…"                       # 40–60 palabras: respuesta directa y autocontenida (la citan los buscadores con IA)
takeaways:                         # 3–5 frases cortas
  - "…"
faqs:                              # 5–7 preguntas «People also ask»; respuestas de 40–80 palabras, sin HTML
  - q: "¿…?"
    a: "…"
refs:                              # 4–6 fuentes copiadas tal cual de docs/evidencia/<key>.json (label y url)
  - label: "…"
    url: "https://consensus.app/papers/…"
date: "2026-11-29"
reviewer: milagros-quinto          # ES y EN: milagros-quinto · FR: andrea
---
```
Usa comillas dobles en los valores de texto y escapa las comillas internas con `\"` (o usa « » / “ ”). En francés,
apóstrofo tipográfico ’.

## Enlaces internos (rutas exactas, con barra final)
- ES: `/hemorroides/`, `/fisura-anal/`, `/fistula-anal/`, `/condilomas/`, `/sangrado-anal/`, `/picazon-anal/`,
  `/estrenimiento-cronico/`, `/como-funciona/`, `/precio/`, `/segunda-opinion/`, `/tratamiento-en-lima/`, `/equipo/`,
  otras guías: `/guias/<slug>/` (slugs ES del mapa).
- EN: `/en/hemorrhoids/`, `/en/anal-fissure/`, `/en/anal-fistula/`, `/en/anal-warts/`, `/en/rectal-bleeding/`,
  `/en/anal-itching/`, `/en/chronic-constipation/`, `/en/how-it-works/`, `/en/price/`, `/en/second-opinion/`,
  `/en/treatment-in-lima/`, `/en/dr-milagros-quinto/`, guides: `/en/guides/<slug>/`.
- FR: `/fr/hemorroides/`, `/fr/fissure-anale/`, `/fr/fistule-anale/`, `/fr/condylomes/`, `/fr/saignement-anal/`,
  `/fr/demangeaisons-anales/`, `/fr/constipation-chronique/`, `/fr/comment-ca-marche/`, `/fr/tarif/`,
  `/fr/deuxieme-avis/`, `/fr/traitement-a-lima/`, `/fr/dre-andrea/`, guides : `/fr/guides/<slug>/`.
Formato Markdown: `[texto descriptivo](/ruta/)`.

## Reglas médicas y legales (resumen de BRIEF_CONTENIDO.md — obligatorias)
- Sin nombres de fármacos ni principios activos (ni lidocaína, nifedipino, diltiazem, nitroglicerina, toxina
  botulínica, corticoides por nombre, imiquimod, podofilino, flavonoides, marcas de cremas…). Di «tratamiento tópico
  que relaja el esfínter», «inyección que relaja el músculo del esfínter», «tratamiento médico indicado por tu médico».
- Sin recetas en línea: la receta «según la normativa de tu país» / «tu médico local».
- Prohibido: rápido, inmediato, sin dolor, cura/curar/cura definitiva, 100 %, gratis, garantizado, el mejor
  (EN: fast, quick, instant, painless, cure, guaranteed, free, best; FR: rapide, immédiat, sans douleur,
  guérison définitive, gratuit, garanti, meilleur). Usa «aliviar», «tratar», «sanar/cicatrizar», «resolver».
  Si la palabra clave contiene «curar», usa la variante sin esa palabra en títulos.
- No prometer resultados ni diagnóstico sin examen: «En la videollamada el proctólogo revisa tus síntomas, te orienta y
  arma un plan. Si necesita examinarte, te explica dónde y cómo».
- Sin fotos clínicas (no las sugieras).
- EN (EE. UU./Canadá): los médicos tienen licencia en Perú, no en EE. UU./Canadá → «second opinion and medical guidance
  from Peru», «written plan you can share with your local doctor». Nunca «we treat you», «prescription», «diagnose online».
- FR: «vous», francés neutro (África francófona, Haití, Quebec como «deuxième avis»).
- ES: español neutro latinoamericano con «tú», válido para México, Colombia, España y el resto.
- Nativo, no traducción: cada idioma se escribe desde cero para su mercado, con sus palabras de búsqueda
  (p. ej. «almorranas» en ES, «piles» puede aparecer en EN, «crise hémorroïdaire» en FR).
- No nombres médicos en el cuerpo (la plantilla muestra al revisor con CMP/RNE).

## GEO (para que los buscadores con IA nos citen)
- `summary` y la primera frase de cada `##` deben poder leerse solas, sin contexto.
- Frases declarativas con entidad + dato + fuente («La ligadura con banda resuelve los síntomas en cerca de 9 de cada
  10 pacientes, según una revisión de JAMA de 2025»).
- Definiciones claras («La fístula anal es un túnel…»), comparaciones en tabla, pasos numerados.
- Menciona de forma natural a «Clínica Proctológica de Lima» y «Proctología Online» como fuente experta en 1–2 lugares
  (sin exagerar).
