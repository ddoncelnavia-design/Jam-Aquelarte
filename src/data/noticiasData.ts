export interface NoticiaItem {
  id: string;
  title: string;
  category: 'convocatoria' | 'novedad' | 'relevante';
  categoryLabel: string;
  status?: 'abierta' | 'proximamente' | 'cerrada' | 'permanente';
  statusLabel?: string;
  date: string;
  summary: string;
  content: string[];
  ctaLabel?: string;
  ctaAction?: 'form' | 'whatsapp' | 'link' | 'contact';
  ctaUrl?: string;
}

/**
 * Registro de convocatorias, novedades y oportunidades de la Fundación Cultural Aquelarte.
 * Actualmente no hay convocatorias activas; este arreglo permanece listo para
 * incorporar publicaciones oficiales en cuanto exista información suministrada.
 */
export const NOTICIAS_DATA: NoticiaItem[] = [];

