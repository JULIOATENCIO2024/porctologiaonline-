// Datos del negocio en un solo lugar (BUILD_proctologiaonline.md, 21-nov-2026).
// Todo lo marcado TODO es PENDIENTE del cliente (BUILD §0): NO inventarlo. Mientras esté vacío, el sitio compila,
// los scripts de medición no se cargan y los enlaces de WhatsApp/pago apuntan a "#agendar" (ver waHref/payHref).

export const site = {
  name: 'Proctología Online',
  tagline: 'by Clínica Proctológica Lima',
  url: 'https://proctologiaonline.com',
  priceUsd: 50,
  minutes: 30,
  // TODO(BUILD §0.1): WhatsApp internacional de agenda, formato 51XXXXXXXXX.
  WHATSAPP_INTL: '51904050708', // mismo WhatsApp de la Clínica Proctológica (Kommo), confirmado por Julio el 29-nov-2026
  // TODO(BUILD §0.2): link de pago de USD 50 (Mercado Pago, PayPal, Stripe o SaludPay).
  PAY_LINK_USD50: 'https://www.paypal.com/ncp/payment/MBZYXB4TEXN8Y', // PayPal USD 50 fijo, verificado el 29-nov-2026
  // TODO(BUILD §0.3–0.5): píxeles y Google nuevos de esta web.
  META_PIXEL_ID: '1486064163617586', // mismo píxel de la Clínica Proctológica (decisión de Julio, 29-nov-2026)
  TIKTOK_PIXEL_ID: 'DBUV143C77UB463C7T80', // mismo píxel de la Clínica Proctológica
  GA4_ID: 'G-BD420K7QQ8', // propiedad «Proctología Online» en la cuenta Grupo 24 (29-nov-2026)
  AW_ID: 'AW-18571669503', // Google Ads Clínica Proctológica Lima (443-441-2742)
  // TODO: etiqueta de la conversión «Clic WhatsApp/Pago – Proctología Online» en Google Ads.
  CONTACT_LABEL: 'JSjiCP763MEdEP_f1JdF', // conversión «WhatsApp - Proctología Online»
  // TODO(BUILD §6): Microsoft Clarity.
  CLARITY_ID: '',
  // Clínica (datos ya confirmados en las webs hermanas de la red).
  clinic: {
    name: 'Clínica Proctológica de Lima',
    legalName: 'CLINICA PROCTOLOGICA DE LIMA SAC',
    ruc: '20616704614',
    url: 'https://clinicaproctologicalima.com/',
    email: 'clinicaproctologicalima@gmail.com',
    address: 'Av. Javier Prado Este 1510',
    district: 'San Isidro',
    city: 'Lima',
    country: 'PE',
  },
  // TODO(BUILD §0.7): horarios de teleconsulta por idioma, en hora de Lima (UTC−5).
  hours: { es: '', en: '', fr: '' } as Record<string, string>,
  reviewedOn: '2026-11-21',
  // TODO(BUILD §4): video corto del médico para las landings de Meta y TikTok (MP4 vertical en /public/video/).
  // Vacío = se muestra la foto del médico.
  LP_VIDEO: { es: '', en: '', fr: '' } as Record<string, string>,
} as const;

export type Doctor = {
  id: string;
  name: string;
  cmp: string; // TODO si está vacío
  rne: string; // TODO si está vacío
  photo: string; // '' = sin foto (se muestra la inicial)
  langs: ('es' | 'en' | 'fr')[];
  url?: string;
};

// Equipo (BUILD §0.6 y tabla de idiomas). CMP/RNE tomados de las webs hermanas de la red
// (fisuraanallima.com, src/data/site.ts) y de clinicaproctologicalima.com.
export const doctors: Doctor[] = [
  { id: 'milagros-quinto', name: 'Dra. Milagros Quinto', cmp: '53588', rne: '30074', photo: '/equipo/milagros-quinto.webp', langs: ['es', 'en'], url: 'https://dramilagrosquinto.com/' },
  { id: 'diana-quevedo', name: 'Dra. Diana Violeta Quevedo Reyes', cmp: '084440', rne: '047805', photo: '/equipo/diana-quevedo.webp', langs: ['es'] },
  { id: 'diana-estrada', name: 'Dra. Diana Elizabeth Estrada', cmp: '070859', rne: '052902', photo: '/equipo/diana-estrada.webp', langs: ['es'] },
  { id: 'hristo-roman', name: 'Dr. Hristo Román Vargas', cmp: '84489', rne: '52457', photo: '/equipo/hristo-roman.webp', langs: ['es'] },
  // Sin RNE publicado: figura como médica del equipo (igual que en las webs hermanas). TODO confirmar RNE.
  { id: 'xiomara-lazo', name: 'Dra. Jhossebely Xiomara Lazo Lock', cmp: '089957', rne: '', photo: '/equipo/xiomara-lazo.webp', langs: ['es'] },
  // Datos y foto tomados de clinicaproctologicalima.com (29-nov-2026).
  { id: 'andrea', name: 'Dra. Andrea Estefania Arbañil Garcia', cmp: '80317', rne: '48307', photo: '/equipo/andrea-arbanil.webp', langs: ['es', 'fr'] },
];

export const doctorById = (id: string) => doctors.find((d) => d.id === id)!;

// Revisora médica de los contenidos (confirmada como revisora en las webs hermanas): Dra. Milagros Quinto.
export const reviewer = doctorById('milagros-quinto');
// Quién atiende en cada idioma (tabla del BUILD).
export const attending: Record<'es' | 'en' | 'fr', string[]> = {
  es: ['milagros-quinto', 'diana-quevedo', 'diana-estrada', 'hristo-roman', 'xiomara-lazo', 'andrea'],
  en: ['milagros-quinto'],
  fr: ['andrea'],
};

export const filled = (v: string | undefined) => !!v && v.trim() !== '' && !/TODO/.test(v);

/** Código WEB de esta web para Kommo/Make (tabla del encargo, 3-dic-2026). No cambiar sin cambiar Make.
 *  El texto es el mismo en ES, EN y FR: Make busca este texto exacto. */
export const WA_CODIGO = 'WEB-PON';
export const WA_TEXTO = `Hola, vengo de la web Proctología Online y quiero información (${WA_CODIGO})`;

// Mensaje precargado de WhatsApp: único para toda la web (el mensaje propio se ignora), SIN síntomas.
export const waHref = (_msg?: string) =>
  filled(site.WHATSAPP_INTL) ? `https://wa.me/${site.WHATSAPP_INTL}?text=${encodeURIComponent(WA_TEXTO)}` : '#agendar';
export const payHref = () => (filled(site.PAY_LINK_USD50) ? site.PAY_LINK_USD50 : '#agendar');

// Nombre del médico según idioma (Dra. → Dr. en inglés, Dre en francés).
export const docName = (d: Doctor, lang: 'es' | 'en' | 'fr') => {
  if (lang === 'es') return d.name;
  const bare = d.name.replace(/^Dra?\.\s*/, '');
  const fem = d.name.startsWith('Dra.');
  return lang === 'en' ? `Dr. ${bare}` : `${fem ? 'Dre' : 'Dr'} ${bare}`;
};
