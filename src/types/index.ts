export type WorkLineId = 'creacion' | 'circulacion' | 'lectura' | 'editorial' | 'gestion';

export interface WorkLine {
  id: WorkLineId;
  number: string;
  title: string;
  shortDesc: string;
  includes: string[];
  developedWith: string[];
  color: string;
  bgClass: string;
  badgeText: string;
}

export interface ConceptPrinciple {
  id: string;
  title: string;
  description: string;
  detail: string;
}

export type CoreConcept = ConceptPrinciple;

export interface ExperienceItem {
  id: string;
  name: string;
  lineId: WorkLineId;
  lineName: string;
  formatDescription: string;
  targetAudience: string;
  potentialHosts: string[];
  actionType: 'contract' | 'participate' | 'both' | 'none';
}

export type ActionRouteType = 'participa' | 'contrata' | 'aliado' | 'voluntariado' | 'apoya';

export interface ActionRoute {
  id: ActionRouteType;
  title: string;
  subtitle: string;
  description: string;
  audience: string;
  primaryCta: string;
}
