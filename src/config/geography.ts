/** Le 20 regioni italiane. Il codice è stabile e coincide con quello usato nel database. */
export const REGIONS = [
  { code: 'ABR', name: 'Abruzzo' },
  { code: 'BAS', name: 'Basilicata' },
  { code: 'CAL', name: 'Calabria' },
  { code: 'CAM', name: 'Campania' },
  { code: 'EMR', name: 'Emilia-Romagna' },
  { code: 'FVG', name: 'Friuli-Venezia Giulia' },
  { code: 'LAZ', name: 'Lazio' },
  { code: 'LIG', name: 'Liguria' },
  { code: 'LOM', name: 'Lombardia' },
  { code: 'MAR', name: 'Marche' },
  { code: 'MOL', name: 'Molise' },
  { code: 'PIE', name: 'Piemonte' },
  { code: 'PUG', name: 'Puglia' },
  { code: 'SAR', name: 'Sardegna' },
  { code: 'SIC', name: 'Sicilia' },
  { code: 'TOS', name: 'Toscana' },
  { code: 'TAA', name: 'Trentino-Alto Adige' },
  { code: 'UMB', name: 'Umbria' },
  { code: 'VDA', name: "Valle d'Aosta" },
  { code: 'VEN', name: 'Veneto' },
] as const;

export type RegionCode = (typeof REGIONS)[number]['code'];

export const regionName = (code: string): string =>
  REGIONS.find((r) => r.code === code)?.name ?? code;

/** Fasce d'età dichiarate volontariamente. Non chiediamo mai la data di nascita. */
export const AGE_BANDS = [
  { code: '18-29', label: '18–29 anni', short: '18–29' },
  { code: '30-44', label: '30–44 anni', short: '30–44' },
  { code: '45-59', label: '45–59 anni', short: '45–59' },
  { code: '60+', label: '60+ anni', short: '60+' },
] as const;

export type AgeBand = (typeof AGE_BANDS)[number]['code'];

export const ageBandLabel = (code: string): string =>
  AGE_BANDS.find((a) => a.code === code)?.label ?? code;
