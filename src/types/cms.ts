import { WorkLineId, ActionRouteType } from './index';
import { NoticiaItem } from '../data/noticiasData';

export interface HeroContent {
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  ctaPrimaryLabel: string;
  ctaSecondaryLabel: string;
  photoUrl: string;
  photoAlt: string;
  photoBadge: string;
}

export interface ManifestoPrinciple {
  id: string;
  title: string;
  description: string;
  detail: string;
}

export interface ManifestoContent {
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  titleLine3: string;
  introText: string;
  photoUrl: string;
  photoAlt: string;
  photoCaption: string;
  missionTitle: string;
  missionText: string;
  visionTitle: string;
  visionText: string;
  manifestoTitle: string;
  manifestoHeadlineStart: string;
  manifestoHeadlineHighlight: string;
  manifestoParagraphs: string[];
  manifestoClosing: string;
  principles: ManifestoPrinciple[];
}

export interface HuellaMetric {
  label: string;
  value: string;
  accentSuffix: string;
  description: string;
}

export interface HuellaContent {
  eyebrow: string;
  yearsNumber: string;
  headlineLine1: string;
  headlineLine2: string;
  timelineLabel: string;
  description: string;
  photoUrl: string;
  photoAlt: string;
  photoCaption: string;
  metrics: HuellaMetric[];
}

export interface TerritoryNode {
  name: string;
  type: string;
  zone: string;
}

export interface CartografiaContent {
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  quote: string;
  photoUrl: string;
  photoAlt: string;
  photoBadge: string;
  territories: TerritoryNode[];
}

export interface VocesContent {
  eyebrow: string;
  quote: string;
  authorName: string;
  authorRole: string;
  videoUrl: string;
  ctaLabel: string;
  photoUrl: string;
  photoAlt: string;
  photoCaption: string;
  locationLabel: string;
}

export interface TransparencyInfoCard {
  label: string;
  value: string;
  note: string;
  isEmail?: boolean;
  wide?: boolean;
}

export interface TransparencyDocItem {
  code: string;
  title: string;
  description: string;
  status: string;
  actionType: 'request' | 'view_privacy';
}

export interface TransparencyContent {
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  intro: string;
  infoCards: TransparencyInfoCard[];
  documents: TransparencyDocItem[];
  bannerEyebrow: string;
  bannerText: string;
  bannerCtaLabel: string;
}

export interface ContactContent {
  email: string;
  whatsappNumber: string;
  whatsappUrl: string;
  instagramHandle: string;
  instagramUrl: string;
  tiktokHandle: string;
  tiktokUrl: string;
  youtubeHandle: string;
  youtubeUrl: string;
  location: string;
}

export interface AficheContent {
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  titleLine3: string;
  subtitle: string;
  teamPhotoUrl: string;
  teamPhotoAlt: string;
  teamPhotoCaption: string;
}

export interface EditableWorkLine {
  id: WorkLineId;
  number: string;
  title: string;
  shortDesc: string;
  includes: string[];
  developedWith: string[];
  color: string;
  bgClass: string;
  badgeText: string;
  photoUrl: string;
  photoCaption: string;
  order: number;
}

export interface EditableExperience {
  id: string;
  name: string;
  categoryTag: string;
  lineId: WorkLineId;
  lineName: string;
  formatDescription: string;
  targetAudience: string;
  potentialHosts: string[];
  actionType: 'contract' | 'participate' | 'both' | 'none';
  photoUrl: string;
  secondaryPhotoUrl: string;
  photoAlt: string;
  ctaLabel: string;
  layoutSlot: 'featured' | 'spotlight' | 'card' | 'wide' | 'bottom';
  themeColor: 'violeta' | 'rosa' | 'verde' | 'crema';
  active: boolean;
  hasDetailModal: boolean;
  order: number;
}

export interface EditableNoticia extends NoticiaItem {
  published: boolean;
  order: number;
}

export interface EditableAlly {
  id: string;
  name: string;
  src: string;
  alt: string;
  maxClass: string;
  noMultiply: boolean;
  active: boolean;
  order: number;
}

export interface EditableStimulus {
  id: string;
  year: number;
  pillar: 'estimulos' | 'formacion' | 'redes' | 'consolidacion';
  pillarLabel: string;
  program: string;
  title: string;
  description: string;
  featured: boolean;
  order: number;
}

export interface EditableArchiveItem {
  id: string;
  src: string;
  caption: string;
  place: string;
  year: string;
  order: number;
}

export interface MediaAssetDoc {
  id: string;
  name: string;
  mimeType: 'image/webp' | 'image/png' | 'image/jpeg';
  dataUrl: string;
  width: number;
  height: number;
  uploadedBy: string;
}

export interface AdminUserDoc {
  uid: string;
  email: string;
  displayName: string;
  role: 'owner' | 'editor';
  inviteId: string;
}

export interface AdminInviteDoc {
  id: string;
  email: string;
  name: string;
  role: 'editor';
  active: boolean;
  invitedBy: string;
  createdAt?: unknown;
}

export interface ConvocatoriaSubmissionDoc {
  id: string;
  noticiaId: string;
  noticiaTitle: string;
  fullName: string;
  contactInfo: string;
  territory: string;
  collective: string;
  message: string;
  status: 'nueva' | 'revisada' | 'archivada';
  createdAt?: { seconds?: number; toDate?: () => Date } | null;
}

export type ActionRouteReference = ActionRouteType;
