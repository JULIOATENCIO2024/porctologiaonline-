# Estrategia SEO + GEO — proctologiaonline.com (29-nov-2026)

Objetivo: posicionar orgánicamente la teleconsulta de proctología (USD 50) en todos los países de habla hispana,
inglesa y francesa, en Google (SEO) y en las respuestas de ChatGPT, Gemini, Perplexity y AI Overviews de Google (GEO),
y convertir ese tráfico en consultas por WhatsApp y pagos con PayPal.

## 1. Datos usados
| Fuente | Qué aportó |
|---|---|
| **Supermetrics → Planificador de palabras clave de Google** (cuenta Ads 469-958-6209) | Búsquedas mensuales por país e idioma: México, Colombia, España, EE. UU., Francia, Quebec y Senegal. |
| **Google Ads (MCC Proctología)** | Términos reales que ya buscan los pacientes en las cuentas de la Clínica (p. ej. «hemorroides trombosadas», «ligadura de hemorroides», «proctólogo para mujeres», «cirugía de fístula»). El informe de términos de Supermetrics no está en tu licencia; se leyó en Google Ads. |
| **Ahrefs** | Dificultad (KD) y tráfico potencial en MX, CO, US y FR. |
| **Consensus** | Guías clínicas (ESCP, ASCRS, AGA, SIUCP…) y revisiones con cifras para sustentar cada artículo (`docs/evidencia/`). |

## 2. Hallazgos clave
1. **Nadie busca «proctólogo online»** (volumen cero en todos los mercados, BUILD §5): se busca la enfermedad. Las guías
   capturan esa búsqueda y la teleconsulta es la respuesta.
2. **La competencia orgánica es baja**: KD 0–13 en México y Colombia, 0–28 en Francia y 1–22 en EE. UU., salvo
   «anal fissure treatment» (KD 52) y «rectal bleeding causes» (KD 40). Un sitio nuevo puede posicionar en meses.
3. **Volúmenes grandes sin cubrir**: hemorroides (MX 135 000), hemorroides externas (MX 49 500), síntomas de
   hemorroides (MX 14 800), absceso perianal (MX 14 800 · US 60 500), hemorrhoids (US 1,2 M), anal fissure (US 201 000),
   hémorroïdes (FR 90 500), proctologue (FR 33 100), fistule anale (FR 18 000).
4. **Tráfico potencial alto en temas informativos**: «hemorrhoids during pregnancy» (potencial 109 000), «chronic
   constipation» (64 000), «crise hémorroïdaire» (24 000), «síntomas de hemorroides» (23 000).
5. Los buscadores con IA citan páginas con **respuesta directa, datos con fuente, tablas, FAQ y autoría médica
   verificable**. Eso es lo que cada guía lleva por plantilla.

## 3. Arquitectura (hub & spoke)
- **Hubs** = las 7 páginas de enfermedad ya publicadas (hemorroides, fisura, fístula, condilomas, sangrado, picazón,
  estreñimiento) + segunda opinión y tratamiento en Lima.
- **Spokes** = guías de 2 000 palabras en `/guias/` (ES), `/en/guides/` (EN) y `/fr/guides/` (FR). Cada guía enlaza a su
  hub, a «cómo funciona» y a 1–3 guías hermanas; el hub y el índice de guías enlazan a las guías.
- Mismo `key` en los 3 idiomas → `hreflang` es/en/fr + `x-default`.

## 4. Primer lote: 60 guías (20 temas × 3 idiomas)
| # | Tema (key) | ES | EN | FR | Hub |
|---|---|---|---|---|---|
| 1 | hemorroides-externas | hemorroides externas (MX 49,5 k) | external hemorrhoids treatment (US 18 k) | hémorroïde externe (FR 14,8 k) | hemorroides |
| 2 | sintomas-hemorroides | síntomas de hemorroides (MX 14,8 k) | hemorrhoids symptoms (US 60,5 k) | symptômes hémorroïdes | hemorroides |
| 3 | hemorroides-internas | hemorroides internas (MX 8,1 k) | internal hemorrhoids / grades | hémorroïdes internes (FR 4,4 k) | hemorroides |
| 4 | hemorroides-trombosadas | hemorroide trombosada | thrombosed hemorrhoid | crise hémorroïdaire (FR 2,7 k) | hemorroides |
| 5 | hemorroides-embarazo | hemorroides embarazo (MX 1,9 k) | hemorrhoids during pregnancy (pot. 109 k) | hémorroïdes grossesse | hemorroides |
| 6 | ligadura-hemorroides | ligadura de hemorroides | hemorrhoid banding (US 4,5 k, KD 1) | ligature élastique | hemorroides |
| 7 | cirugia-hemorroides | cirugía de hemorroides (MX 1,6 k, KD 0) | hemorrhoid surgery recovery (US 2,9 k) | opération hémorroïdes (FR 1,9 k) | hemorroides |
| 8 | fisura-cronica | fisura anal crónica | chronic anal fissure | fissure anale chronique | fisura |
| 9 | fisura-tratamiento | fisura anal tratamiento (MX 18,1 k) | anal fissure treatment (US 74 k) | fissure anale traitement (FR 27,1 k) | fisura |
| 10 | fistula-causas | fístula anal (MX 9,9 k) | anal fistula (US 60,5 k) | fistule anale (FR 18 k) | fistula |
| 11 | fistula-cirugia | cirugía de fístula anal | anal fistula surgery (pot. 13 k) | opération fistule anale | fistula |
| 12 | absceso-perianal | absceso perianal (MX 14,8 k) | perianal abscess (US 60,5 k) | abcès anal | fistula |
| 13 | condilomas-vph | verrugas en el ano (MX 8,1 k, KD 0) | anal warts (US 27 k) | condylome anal | condilomas |
| 14 | condilomas-tratamiento | tratamiento de condilomas | anal warts removal | traitement condylomes | condilomas |
| 15 | sangrado-anal | sangrado anal | rectal bleeding (US 40,5 k) | saignement anal (pot. 12 k) | sangrado |
| 16 | picazon-anal | picazón anal | anal itching (US 49,5 k) | démangeaisons anales (FR 6,6 k) | picazon |
| 17 | estrenimiento-cronico | estreñimiento crónico (MX 3,6 k) | chronic constipation (US 14,8 k) | constipation chronique (FR 4,4 k) | estrenimiento |
| 18 | cuando-ir-al-proctologo | proctólogo (MX 33,1 k, KD 1) | colorectal surgeon (US 14,8 k) | proctologue (FR 33,1 k, KD 0) | — |
| 19 | segunda-opinion | segunda opinión cirugía | second opinion colorectal surgery | deuxième avis chirurgie | segunda opinión |
| 20 | hemorroides-fisura-fistula | hemorroides, fisura o fístula | hemorrhoids vs fissure vs fistula | hémorroïdes, fissure ou fistule | — |

Detalle completo (slugs, palabras secundarias, datos por país) en `docs/mapa-guias.json`.

## 5. On-page (cada guía)
- `title` ≤ 60 caracteres con la palabra clave al inicio; `description` 140–160; un H1; 6–9 H2 en forma de pregunta.
- 1 800–2 300 palabras de cuerpo + resumen + puntos clave + 5–7 FAQ (> 2 000 en total).
- Tabla, lista, datos con fuente, señales de alarma, sección de teleconsulta, 3–6 enlaces internos.
- Revisión médica visible (Dra. Milagros Quinto en ES/EN, Dra. Andrea Arbañil en FR, con CMP/RNE) y fecha.
- Reglas legales de BRIEF_CONTENIDO.md (sin fármacos, sin recetas en línea, sin «cura», «rápido», «sin dolor»…).

## 6. GEO (buscadores con IA)
- Bloque «Respuesta corta» (40–60 palabras) + «Puntos clave» arriba de cada guía.
- Primera frase de cada H2 = respuesta autocontenida; frases con entidad + dato + fuente.
- Schema: `MedicalWebPage` (reviewedBy, lastReviewed), `Article`/`MedicalScholarlyArticle` con `citation`,
  `FAQPage`, `BreadcrumbList`, `Physician` con CMP/RNE, `MedicalOrganization`.
- `llms.txt` en los 3 idiomas lista las guías con su resumen.
- Referencias visibles a guías clínicas (ESCP, ASCRS, AGA…) con enlace.
- Consistencia de entidad: «Clínica Proctológica de Lima» + «Proctología Online» + médicos con CMP en todas las webs
  de la red.

## 7. Técnico
- Sitemaps por idioma con hreflang (incluyen guías); enviar `sitemap.xml` en Google Search Console y Bing Webmaster.
- Sin segmentación geográfica en Search Console (sitio multipaís por idioma).
- Las landings `/lp/` siguen `noindex`.
- Core Web Vitals: HTML estático, CSS inline, fuentes locales.

## 8. Autoridad (off-page)
1. Enlaces desde las webs de la red (clinicaproctologicalima.com, cirugiahemorroides.com, fistulaanallima.com,
   fisuraanallima.com, condilomasdelima.com, dramilagrosquinto.com) hacia las guías equivalentes en ES.
2. Perfiles médicos (Doctoralia, Colegio Médico del Perú, Google Business de la clínica) con enlace a la web.
3. Contenido citable: tablas y datos propios (p. ej. preguntas frecuentes de pacientes extranjeros).

## 9. Medición
- Google Search Console: impresiones y clics por país e idioma; consultas que activan cada guía.
- GA4 (`click_contacto`) + conversión «Contacto WhatsApp – Proctología Online» en Google Ads; PostHog para el embudo
  guía → WhatsApp.
- Revisión mensual: guías con impresiones y CTR bajo → mejorar título/description; consultas nuevas → nuevas guías.

## 10. Próximos lotes (sugeridos)
- Lote 2 (60): absceso vs. fístula, hemorroides con sangre, plicomas, prolapso rectal, quiste pilonidal, colonoscopia,
  incontinencia fecal, proctalgia, hemorroides en hombres/mujeres, dieta con fibra, recuperación por días, láser.
- Versiones locales por país (México, Colombia, España, Francia, África francófona) solo donde haya demanda distinta.
