/** Categorie editoriali. In Fase 2 arrivano dalla tabella `categories`. */
export const CATEGORIES = [
  { id: 'vita-quotidiana', label: 'Vita quotidiana', color: '#086B4C' },
  { id: 'lavoro', label: 'Lavoro', color: '#2F5D8A' },
  { id: 'costumi-tradizioni', label: 'Costumi e tradizioni', color: '#B4532A' },
  { id: 'cibo', label: 'Cibo e tavola', color: '#A0402F' },
  { id: 'tempo-libero', label: 'Tempo libero', color: '#7A4E9C' },
  { id: 'tecnologia', label: 'Tecnologia', color: '#26707A' },
  { id: 'viaggi', label: 'Viaggi', color: '#A23B4A' },
  { id: 'societa', label: 'Società', color: '#8A6A14' },
] as const;

export type CategoryId = (typeof CATEGORIES)[number]['id'];

export const getCategory = (id: string) =>
  CATEGORIES.find((c) => c.id === id) ?? { id, label: id, color: '#7D8994' };
