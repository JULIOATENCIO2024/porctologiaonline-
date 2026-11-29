# Evidence pack — proctologiaonline.com guides (lote 1, 20 temas)

Built 29-nov-2026 from the Consensus MCP search tool (one search per topic, `medical_mode=true`, `exclude_preprints=true`, `page_size=12`). Every source, author, year, journal and URL in the JSON files comes from what Consensus returned; URLs are the exact `consensus.app` links. Facts are paraphrased from the returned abstracts/excerpts and contain no drug or active-ingredient names (some source *titles* do, because they are cited verbatim).

File shape: `<key>.json` → `key`, `query`, `sources[] {label, url, type}`, `facts[] {fact, source}` (source = 0-based index).

| key | query | sources | facts |
|---|---|---|---|
| hemorroides-externas | external hemorrhoids diagnosis and management clinical practice guideline | 6 | 14 |
| sintomas-hemorroides | hemorrhoidal disease symptoms prevalence risk factors diagnosis review | 6 | 14 |
| hemorroides-internas | internal hemorrhoids Goligher grade prolapse treatment by grade guideline | 6 | 14 |
| hemorroides-trombosadas | thrombosed external hemorrhoid management excision versus conservative | 4 | 14 |
| hemorroides-embarazo | hemorrhoids during pregnancy and postpartum prevalence risk factors management | 4 | 13 |
| ligadura-hemorroides | rubber band ligation hemorrhoids efficacy complications recurrence systematic review | 6 | 12 |
| cirugia-hemorroides | hemorrhoidectomy postoperative pain recovery complications laser hemorrhoidoplasty comparison meta-analysis | 6 | 13 |
| fisura-cronica | chronic anal fissure lateral internal sphincterotomy healing incontinence guideline | 6 | 13 |
| fisura-tratamiento | acute anal fissure conservative treatment fiber sitz bath topical therapy healing rates | 6 | 12 |
| fistula-causas | anal fistula classification Parks cryptoglandular etiology diagnosis MRI clinical practice guideline | 6 | 13 |
| fistula-cirugia | anal fistula surgery fistulotomy seton LIFT advancement flap healing recurrence incontinence guideline | 6 | 13 |
| absceso-perianal | perianal abscess incision and drainage antibiotics packing fistula formation recurrence guideline | 6 | 13 |
| condilomas-vph | anal condylomata acuminata HPV epidemiology anal intraepithelial neoplasia HIV men who have sex with men risk | 6 | 12 |
| condilomas-tratamiento | anogenital warts treatment surgical excision cryotherapy ablation clearance recurrence systematic review guideline | 6 | 14 |
| sangrado-anal | rectal bleeding outpatient evaluation colorectal cancer risk colonoscopy indications hematochezia guideline | 6 | 13 |
| picazon-anal | pruritus ani causes diagnosis management review idiopathic secondary | 5 | 12 |
| estrenimiento-cronico | chronic idiopathic constipation management guideline fiber laxatives dyssynergic defecation biofeedback | 6 | 13 |
| cuando-ir-al-proctologo | benign anorectal disorders evaluation alarm symptoms referral colorectal surgeon digital rectal examination anoscopy | 6 | 13 |
| segunda-opinion | second opinion surgery change in diagnosis or treatment recommendation telemedicine surgical consultation outcomes | 6 | 11 |
| hemorroides-fisura-fistula | differential diagnosis hemorrhoids anal fissure anal fistula perianal symptoms clinical features primary care review | 6 | 12 |

## Topics where evidence was thin

- **hemorroides-embarazo** — only 4 relevant sources (one prospective cohort, one cross-sectional study, one old Cochrane review from 2005, one general cross-sectional). No pregnancy-specific guideline was returned; the AGA statement on pregnancy (up to two-thirds of pregnant women) is in `sintomas-hemorroides`.
- **hemorroides-trombosadas** — 4 sources; no RCT or meta-analysis on excision vs conservative care was returned. Sources disagree in tone (AGA favours incision/drainage; BJS review and JAMA favour conservative care after 72 h) — present both.
- **picazon-anal** — no anal-itching guideline; mostly older papers (1979, 1992, 1999) plus one RCT and the European chronic-pruritus guideline. No population prevalence figure for pruritus ani specifically.
- **segunda-opinion** — no proctology/colorectal second-opinion data; evidence is general and oncology/orthopaedic (systematic reviews of patient-initiated second opinions and telemedicine). Use as context, not as specialty-specific claims.
- **condilomas-vph** — results focus on anal HPV, precancer and HIV; wart-specific epidemiology is limited (HPV 6/11 data from one trial post hoc analysis).
- **hemorroides-fisura-fistula** — fistula-specific comparative features were scarce; use `fistula-causas` / `fistula-cirugia` for fistula details.

## Notes

- Source `type` uses the requested set; `cross-sectional` was added for 4 observational surveys that are not cohorts (sintomas-hemorroides, hemorroides-embarazo, hemorroides-fisura-fistula).
- Searches: 20 successful (one per topic) plus 3 calls rejected by the tool's rate limit before running; no upgrade messages were copied into the files.
