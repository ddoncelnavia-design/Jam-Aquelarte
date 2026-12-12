import React, { createContext, useContext, useState, useEffect, useCallback, useRef, ReactNode } from 'react';
import {
  User,
  onAuthStateChanged,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
  writeBatch,
} from 'firebase/firestore';
import {
  auth,
  db,
  ROOT_ADMIN_EMAIL,
  OperationType,
  handleFirestoreError,
  signInWithGooglePopup,
  signOutAdmin,
} from '../firebase';
import {
  HeroContent,
  ManifestoContent,
  HuellaContent,
  CartografiaContent,
  VocesContent,
  TransparencyContent,
  ContactContent,
  AficheContent,
  EditableWorkLine,
  EditableExperience,
  EditableNoticia,
  EditableAlly,
  EditableStimulus,
  EditableArchiveItem,
  AdminUserDoc,
  AdminInviteDoc,
  ConvocatoriaSubmissionDoc,
} from '../types/cms';
import {
  DEFAULT_HERO,
  DEFAULT_MANIFESTO,
  DEFAULT_HUELLA,
  DEFAULT_CARTOGRAFIA,
  DEFAULT_VOCES,
  DEFAULT_TRANSPARENCY,
  DEFAULT_CONTACT,
  DEFAULT_AFICHE,
  DEFAULT_WORK_LINES,
  DEFAULT_EXPERIENCES,
  DEFAULT_ALLIES,
  DEFAULT_STIMULI,
  DEFAULT_ARCHIVE_ITEMS,
} from '../data/defaultSiteContent';
import { compressImageForWeb, createCleanId } from '../utils/imageUpload';
import { primeMediaCache } from '../components/SmartImage';

interface SiteContentContextValue {
  // Auth & Admin state
  authReady: boolean;
  user: User | null;
  isAdmin: boolean;
  isRootAdmin: boolean;
  adminChecking: boolean;
  authError: string | null;
  deniedEmail: string | null;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;

  // Live CMS state
  loadingContent: boolean;
  hero: HeroContent;
  manifesto: ManifestoContent;
  huella: HuellaContent;
  cartografia: CartografiaContent;
  voces: VocesContent;
  transparency: TransparencyContent;
  contact: ContactContent;
  afiche: AficheContent;
  workLines: EditableWorkLine[];
  experiences: EditableExperience[];
  noticias: EditableNoticia[];
  allies: EditableAlly[];
  stimuli: EditableStimulus[];
  archiveItems: EditableArchiveItem[];
  customMedia: { id: string; name: string; dataUrl: string }[];
  adminsList: AdminUserDoc[];
  invitesList: AdminInviteDoc[];
  submissions: ConvocatoriaSubmissionDoc[];

  // Save & CRUD helpers
  refreshAllContent: () => Promise<void>;
  refreshTeamData: () => Promise<void>;
  saveSection: <T extends Record<string, unknown>>(
    sectionKey: 'hero' | 'manifesto' | 'huella' | 'cartografia' | 'voces' | 'transparency' | 'contact' | 'afiche',
    content: T
  ) => Promise<void>;
  saveWorkLine: (line: EditableWorkLine) => Promise<void>;
  saveExperience: (exp: EditableExperience) => Promise<void>;
  deleteExperience: (id: string) => Promise<void>;
  saveNoticia: (noticia: EditableNoticia) => Promise<void>;
  deleteNoticia: (id: string) => Promise<void>;
  submitConvocatoriaRegistration: (input: {
    noticiaId: string;
    noticiaTitle: string;
    fullName: string;
    contactInfo: string;
    territory: string;
    collective: string;
    message: string;
  }) => Promise<string>;
  updateSubmissionStatus: (id: string, status: ConvocatoriaSubmissionDoc['status']) => Promise<void>;
  deleteSubmission: (id: string) => Promise<void>;
  saveAlly: (ally: EditableAlly) => Promise<void>;
  deleteAlly: (id: string) => Promise<void>;
  saveStimulus: (stimulus: EditableStimulus) => Promise<void>;
  deleteStimulus: (id: string) => Promise<void>;
  saveArchiveItem: (item: EditableArchiveItem) => Promise<void>;
  deleteArchiveItem: (id: string) => Promise<void>;
  uploadMediaAsset: (file: File, preserveTransparency?: boolean) => Promise<string>;
  inviteTeamMember: (name: string, email: string) => Promise<void>;
  toggleInviteActive: (invite: AdminInviteDoc, active: boolean, uidToRemove?: string) => Promise<void>;
  revokeTeamMember: (inviteId: string, uid?: string) => Promise<void>;
  seedInitialCloudContent: () => Promise<void>;
}

const SiteContentContext = createContext<SiteContentContextValue | undefined>(undefined);

function sortByOrder<T extends { order?: number }>(items: T[]): T[] {
  return [...items].sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
}

/**
 * Merges Firestore collection documents with defaults by ID so that
 * any default items remain visible until explicitly saved/edited in Firestore,
 * while deleted items tracked via active:false or cloud-native items behave cleanly.
 */
function mergeCollections<T extends { id: string; order?: number }>(
  defaults: T[],
  cloudItems: T[],
  hasCloudSeeded: boolean
): T[] {
  if (cloudItems.length === 0) return defaults;
  if (hasCloudSeeded) {
    return sortByOrder(cloudItems);
  }
  const map = new Map<string, T>();
  for (const d of defaults) {
    map.set(d.id, d);
  }
  for (const c of cloudItems) {
    map.set(c.id, c);
  }
  return sortByOrder(Array.from(map.values()));
}

export const SiteContentProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isRootAdmin, setIsRootAdmin] = useState(false);
  const [adminChecking, setAdminChecking] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [deniedEmail, setDeniedEmail] = useState<string | null>(null);
  const pendingDeniedRef = useRef<{ email: string | null; message: string } | null>(null);

  const [loadingContent, setLoadingContent] = useState(true);
  const [hero, setHero] = useState<HeroContent>(DEFAULT_HERO);
  const [manifesto, setManifesto] = useState<ManifestoContent>(DEFAULT_MANIFESTO);
  const [huella, setHuella] = useState<HuellaContent>(DEFAULT_HUELLA);
  const [cartografia, setCartografia] = useState<CartografiaContent>(DEFAULT_CARTOGRAFIA);
  const [voces, setVoces] = useState<VocesContent>(DEFAULT_VOCES);
  const [transparency, setTransparency] = useState<TransparencyContent>(DEFAULT_TRANSPARENCY);
  const [contact, setContact] = useState<ContactContent>(DEFAULT_CONTACT);
  const [afiche, setAfiche] = useState<AficheContent>(DEFAULT_AFICHE);

  const [workLines, setWorkLines] = useState<EditableWorkLine[]>(DEFAULT_WORK_LINES);
  const [experiences, setExperiences] = useState<EditableExperience[]>(DEFAULT_EXPERIENCES);
  const [noticias, setNoticias] = useState<EditableNoticia[]>([]);
  const [allies, setAllies] = useState<EditableAlly[]>(DEFAULT_ALLIES);
  const [stimuli, setStimuli] = useState<EditableStimulus[]>(DEFAULT_STIMULI);
  const [archiveItems, setArchiveItems] = useState<EditableArchiveItem[]>(DEFAULT_ARCHIVE_ITEMS);

  const [customMedia, setCustomMedia] = useState<{ id: string; name: string; dataUrl: string }[]>([]);
  const [adminsList, setAdminsList] = useState<AdminUserDoc[]>([]);
  const [invitesList, setInvitesList] = useState<AdminInviteDoc[]>([]);
  const [submissions, setSubmissions] = useState<ConvocatoriaSubmissionDoc[]>([]);
  const [collectionsMeta, setCollectionsMeta] = useState<Record<string, boolean>>({});

  const refreshAllContent = useCallback(async () => {
    setLoadingContent(true);
    try {
      const [
        sectionsSnap,
        workLinesSnap,
        experiencesSnap,
        noticiasSnap,
        alliesSnap,
        stimuliSnap,
        archiveSnap,
      ] = await Promise.all([
        getDocs(query(collection(db, 'site_sections'), limit(20))),
        getDocs(query(collection(db, 'work_lines'), limit(20))),
        getDocs(query(collection(db, 'experiences'), limit(50))),
        getDocs(query(collection(db, 'noticias'), limit(50))),
        getDocs(query(collection(db, 'allies'), limit(60))),
        getDocs(query(collection(db, 'stimuli'), limit(60))),
        getDocs(query(collection(db, 'archive_items'), limit(50))),
      ]);

      let loadedMeta: Record<string, boolean> = {};
      sectionsSnap.forEach((docSnap) => {
        const data = docSnap.data() as { sectionKey?: string; content?: Record<string, unknown> };
        if (!data?.content) return;
        switch (data.sectionKey || docSnap.id) {
          case 'hero':
            setHero({ ...DEFAULT_HERO, ...(data.content as Partial<HeroContent>) });
            break;
          case 'manifesto':
            setManifesto({ ...DEFAULT_MANIFESTO, ...(data.content as Partial<ManifestoContent>) });
            break;
          case 'huella':
            setHuella({ ...DEFAULT_HUELLA, ...(data.content as Partial<HuellaContent>) });
            break;
          case 'cartografia':
            setCartografia({ ...DEFAULT_CARTOGRAFIA, ...(data.content as Partial<CartografiaContent>) });
            break;
          case 'voces':
            setVoces({ ...DEFAULT_VOCES, ...(data.content as Partial<VocesContent>) });
            break;
          case 'transparency':
            setTransparency({ ...DEFAULT_TRANSPARENCY, ...(data.content as Partial<TransparencyContent>) });
            break;
          case 'contact':
            setContact({ ...DEFAULT_CONTACT, ...(data.content as Partial<ContactContent>) });
            break;
          case 'afiche':
            setAfiche({ ...DEFAULT_AFICHE, ...(data.content as Partial<AficheContent>) });
            break;
          case 'collections_meta':
            loadedMeta = data.content as Record<string, boolean>;
            setCollectionsMeta(loadedMeta);
            break;
          default:
            break;
        }
      });

      const cloudWorkLines = workLinesSnap.docs.map((d) => d.data() as EditableWorkLine);
      setWorkLines(mergeCollections(DEFAULT_WORK_LINES, cloudWorkLines, Boolean(loadedMeta.work_lines) || cloudWorkLines.length >= DEFAULT_WORK_LINES.length));

      const cloudExperiences = experiencesSnap.docs.map((d) => d.data() as EditableExperience);
      setExperiences(mergeCollections(DEFAULT_EXPERIENCES, cloudExperiences, Boolean(loadedMeta.experiences) || cloudExperiences.length >= DEFAULT_EXPERIENCES.length));

      const cloudNoticias = noticiasSnap.docs.map((d) => d.data() as EditableNoticia);
      setNoticias(sortByOrder(cloudNoticias));

      const cloudAllies = alliesSnap.docs.map((d) => d.data() as EditableAlly);
      setAllies(mergeCollections(DEFAULT_ALLIES, cloudAllies, Boolean(loadedMeta.allies) || cloudAllies.length >= DEFAULT_ALLIES.length));

      const cloudStimuli = stimuliSnap.docs.map((d) => d.data() as EditableStimulus);
      setStimuli(mergeCollections(DEFAULT_STIMULI, cloudStimuli, Boolean(loadedMeta.stimuli) || cloudStimuli.length >= DEFAULT_STIMULI.length));

      const cloudArchive = archiveSnap.docs.map((d) => d.data() as EditableArchiveItem);
      setArchiveItems(mergeCollections(DEFAULT_ARCHIVE_ITEMS, cloudArchive, Boolean(loadedMeta.archive_items) || cloudArchive.length >= DEFAULT_ARCHIVE_ITEMS.length));
    } catch (error) {
      console.warn('CMS fallback to local defaults:', error);
    } finally {
      setLoadingContent(false);
    }
  }, []);

  useEffect(() => {
    void refreshAllContent();
  }, [refreshAllContent]);

  const refreshTeamData = useCallback(async () => {
    if (!auth.currentUser) return;
    try {
      const [adminsSnap, invitesSnap, mediaSnap, submissionsSnap] = await Promise.all([
        getDocs(query(collection(db, 'admins'), limit(50))),
        getDocs(query(collection(db, 'admin_invites'), limit(50))),
        getDocs(query(collection(db, 'media_assets'), limit(40))),
        getDocs(query(collection(db, 'convocatoria_submissions'), orderBy('createdAt', 'desc'), limit(100))),
      ]);
      setAdminsList(adminsSnap.docs.map((d) => d.data() as AdminUserDoc));
      setInvitesList(invitesSnap.docs.map((d) => d.data() as AdminInviteDoc));
      setSubmissions(submissionsSnap.docs.map((d) => d.data() as ConvocatoriaSubmissionDoc));
      const mediaItems = mediaSnap.docs.map((d) => {
        const data = d.data() as { id: string; name: string; dataUrl: string };
        primeMediaCache(data.id, data.dataUrl);
        return { id: data.id, name: data.name, dataUrl: data.dataUrl };
      });
      setCustomMedia(mediaItems);
    } catch (error) {
      console.warn('Could not load admin metadata:', error);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);

      if (!firebaseUser) {
        setIsAdmin(false);
        setIsRootAdmin(false);
        if (pendingDeniedRef.current) {
          setDeniedEmail(pendingDeniedRef.current.email);
          setAuthError(pendingDeniedRef.current.message);
          pendingDeniedRef.current = null;
        } else {
          setDeniedEmail(null);
        }
        setAuthReady(true);
        return;
      }

      pendingDeniedRef.current = null;
      setDeniedEmail(null);
      setAuthError(null);
      setAdminChecking(true);

      try {
        const email = (firebaseUser.email || '').toLowerCase();
        const isVerified = firebaseUser.emailVerified;
        const root = isVerified && email === ROOT_ADMIN_EMAIL.toLowerCase();
        setIsRootAdmin(root);

        if (root) {
          setIsAdmin(true);
          // Ensure owner doc exists for team visibility
          const ownerRef = doc(db, 'admins', firebaseUser.uid);
          const ownerSnap = await getDoc(ownerRef);
          if (!ownerSnap.exists()) {
            await setDoc(ownerRef, {
              uid: firebaseUser.uid,
              email,
              displayName: firebaseUser.displayName || 'Administración Principal',
              role: 'owner',
              inviteId: '',
              createdAt: serverTimestamp(),
            });
          }
          await refreshTeamData();
        } else if (isVerified && email) {
          const adminRef = doc(db, 'admins', firebaseUser.uid);
          const invQuery = query(
            collection(db, 'admin_invites'),
            where('email', '==', email),
            limit(5)
          );
          const [adminSnap, invSnap] = await Promise.all([
            getDoc(adminRef),
            getDocs(invQuery),
          ]);
          const activeInvite = invSnap.docs
            .map((d) => d.data() as AdminInviteDoc)
            .find((inv) => inv.active);

          if (adminSnap.exists()) {
            if (activeInvite) {
              setIsAdmin(true);
              await refreshTeamData();
            } else {
              // Access was paused or revoked: clean up stale editor record and sign out
              await deleteDoc(adminRef).catch(() => {});
              const msg = `Acceso privado restringido: el correo ${email} fue desactivado o ya no está en la lista autorizada.`;
              pendingDeniedRef.current = { email, message: msg };
              setDeniedEmail(email);
              setAuthError(msg);
              setIsAdmin(false);
              await signOutAdmin();
            }
          } else if (activeInvite) {
            await setDoc(adminRef, {
              uid: firebaseUser.uid,
              email,
              displayName: firebaseUser.displayName || activeInvite.name,
              role: 'editor',
              inviteId: activeInvite.id,
              createdAt: serverTimestamp(),
            });
            setIsAdmin(true);
            await refreshTeamData();
          } else {
            const msg = `Acceso denegado para ${email}. Este correo no figura en la lista privada de cuentas Gmail autorizadas.`;
            pendingDeniedRef.current = { email, message: msg };
            setDeniedEmail(email);
            setAuthError(msg);
            setIsAdmin(false);
            await signOutAdmin();
          }
        } else {
          const msg = 'Necesitas una cuenta de Google (Gmail) verificada y autorizada para acceder.';
          pendingDeniedRef.current = { email: email || null, message: msg };
          setDeniedEmail(email || null);
          setAuthError(msg);
          setIsAdmin(false);
          await signOutAdmin();
        }
      } catch (err) {
        console.error('Admin verification error:', err);
        setIsAdmin(false);
        setAuthError('No pudimos verificar tus permisos en este momento. Intenta de nuevo.');
      } finally {
        setAdminChecking(false);
        setAuthReady(true);
      }
    });

    return unsubscribe;
  }, [refreshTeamData]);

  const loginWithGoogle = useCallback(async () => {
    pendingDeniedRef.current = null;
    setDeniedEmail(null);
    setAuthError(null);
    try {
      await signInWithGooglePopup();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : '';
      if (!msg.includes('popup-closed-by-user')) {
        setAuthError('No fue posible abrir el inicio de sesión con Google. Revisa si tu navegador bloqueó la ventana emergente.');
      }
    }
  }, []);

  const logout = useCallback(async () => {
    pendingDeniedRef.current = null;
    setDeniedEmail(null);
    setAuthError(null);
    await signOutAdmin();
    setIsAdmin(false);
    setIsRootAdmin(false);
  }, []);

  const requireAdminUid = (): string => {
    const uid = auth.currentUser?.uid;
    if (!uid || !isAdmin) {
      throw new Error('Debes iniciar sesión como editor autorizado para guardar cambios.');
    }
    return uid;
  };

  const saveSection = useCallback(
    async <T extends Record<string, unknown>>(
      sectionKey: 'hero' | 'manifesto' | 'huella' | 'cartografia' | 'voces' | 'transparency' | 'contact' | 'afiche',
      content: T
    ) => {
      const uid = requireAdminUid();
      const path = `site_sections/${sectionKey}`;
      try {
        await setDoc(doc(db, 'site_sections', sectionKey), {
          id: sectionKey,
          sectionKey,
          content,
          updatedBy: uid,
          updatedAt: serverTimestamp(),
        });
        switch (sectionKey) {
          case 'hero':
            setHero(content as unknown as HeroContent);
            break;
          case 'manifesto':
            setManifesto(content as unknown as ManifestoContent);
            break;
          case 'huella':
            setHuella(content as unknown as HuellaContent);
            break;
          case 'cartografia':
            setCartografia(content as unknown as CartografiaContent);
            break;
          case 'voces':
            setVoces(content as unknown as VocesContent);
            break;
          case 'transparency':
            setTransparency(content as unknown as TransparencyContent);
            break;
          case 'contact':
            setContact(content as unknown as ContactContent);
            break;
          case 'afiche':
            setAfiche(content as unknown as AficheContent);
            break;
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, path);
      }
    },
    [isAdmin]
  );

  const ensureCollectionSeededWithState = useCallback(
    async <T extends { id: string }>(
      collectionName: 'work_lines' | 'experiences' | 'allies' | 'stimuli' | 'archive_items',
      nextItems: T[],
      uid: string
    ) => {
      if (collectionsMeta[collectionName]) return false;
      const batch = writeBatch(db);
      for (const item of nextItems) {
        batch.set(doc(db, collectionName, item.id), {
          ...item,
          updatedBy: uid,
          updatedAt: serverTimestamp(),
        });
      }
      const nextMeta = { ...collectionsMeta, [collectionName]: true };
      batch.set(doc(db, 'site_sections', 'collections_meta'), {
        id: 'collections_meta',
        sectionKey: 'collections_meta',
        content: nextMeta,
        updatedBy: uid,
        updatedAt: serverTimestamp(),
      });
      await batch.commit();
      setCollectionsMeta(nextMeta);
      return true;
    },
    [collectionsMeta]
  );

  const saveWorkLine = useCallback(
    async (line: EditableWorkLine) => {
      const uid = requireAdminUid();
      const path = `work_lines/${line.id}`;
      try {
        const nextList = sortByOrder(
          workLines.some((w) => w.id === line.id) ? workLines.map((w) => (w.id === line.id ? line : w)) : [...workLines, line]
        );
        const seededBatch = await ensureCollectionSeededWithState('work_lines', nextList, uid);
        if (!seededBatch) {
          await setDoc(doc(db, 'work_lines', line.id), {
            ...line,
            updatedBy: uid,
            updatedAt: serverTimestamp(),
          });
        }
        setWorkLines(nextList);
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, path);
      }
    },
    [isAdmin, workLines, ensureCollectionSeededWithState]
  );

  const saveExperience = useCallback(
    async (exp: EditableExperience) => {
      const uid = requireAdminUid();
      const path = `experiences/${exp.id}`;
      try {
        const nextList = sortByOrder(
          experiences.some((e) => e.id === exp.id) ? experiences.map((e) => (e.id === exp.id ? exp : e)) : [...experiences, exp]
        );
        const seededBatch = await ensureCollectionSeededWithState('experiences', nextList, uid);
        if (!seededBatch) {
          await setDoc(doc(db, 'experiences', exp.id), {
            ...exp,
            updatedBy: uid,
            updatedAt: serverTimestamp(),
          });
        }
        setExperiences(nextList);
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, path);
      }
    },
    [isAdmin, experiences, ensureCollectionSeededWithState]
  );

  const deleteExperience = useCallback(
    async (id: string) => {
      const uid = requireAdminUid();
      const path = `experiences/${id}`;
      try {
        const nextList = experiences.filter((e) => e.id !== id);
        const seededBatch = await ensureCollectionSeededWithState('experiences', nextList, uid);
        if (!seededBatch) {
          await deleteDoc(doc(db, 'experiences', id));
        }
        setExperiences(nextList);
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, path);
      }
    },
    [isAdmin, experiences, ensureCollectionSeededWithState]
  );

  const saveNoticia = useCallback(
    async (noticia: EditableNoticia) => {
      const uid = requireAdminUid();
      const path = `noticias/${noticia.id}`;
      const normalized: EditableNoticia = {
        ...noticia,
        status: noticia.status || 'abierta',
        statusLabel: noticia.statusLabel || '',
        ctaLabel: noticia.ctaLabel || 'Participar',
        ctaAction: noticia.ctaAction || 'form',
        ctaUrl: (noticia.ctaUrl || '').trim().slice(0, 500),
      };
      try {
        await setDoc(doc(db, 'noticias', noticia.id), {
          id: normalized.id,
          title: normalized.title.slice(0, 180),
          category: normalized.category,
          categoryLabel: normalized.categoryLabel.slice(0, 60),
          status: normalized.status,
          statusLabel: (normalized.statusLabel || '').slice(0, 60),
          date: normalized.date.slice(0, 80),
          summary: normalized.summary.slice(0, 500),
          content: normalized.content.slice(0, 15),
          ctaLabel: (normalized.ctaLabel || '').slice(0, 60),
          ctaAction: normalized.ctaAction,
          ctaUrl: normalized.ctaUrl || '',
          published: normalized.published,
          order: normalized.order,
          updatedBy: uid,
          updatedAt: serverTimestamp(),
        });
        setNoticias((prev) =>
          sortByOrder(
            prev.some((n) => n.id === normalized.id)
              ? prev.map((n) => (n.id === normalized.id ? normalized : n))
              : [...prev, normalized]
          )
        );
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, path);
      }
    },
    [isAdmin]
  );

  const deleteNoticia = useCallback(
    async (id: string) => {
      requireAdminUid();
      const path = `noticias/${id}`;
      try {
        await deleteDoc(doc(db, 'noticias', id));
        setNoticias((prev) => prev.filter((n) => n.id !== id));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, path);
      }
    },
    [isAdmin]
  );

  const submitConvocatoriaRegistration = useCallback(
    async (input: {
      noticiaId: string;
      noticiaTitle: string;
      fullName: string;
      contactInfo: string;
      territory: string;
      collective: string;
      message: string;
    }): Promise<string> => {
      const id = createCleanId('insc');
      const path = `convocatoria_submissions/${id}`;
      try {
        await setDoc(doc(db, 'convocatoria_submissions', id), {
          id,
          noticiaId: input.noticiaId.slice(0, 80),
          noticiaTitle: input.noticiaTitle.trim().slice(0, 180),
          fullName: input.fullName.trim().slice(0, 120),
          contactInfo: input.contactInfo.trim().slice(0, 160),
          territory: input.territory.trim().slice(0, 120),
          collective: input.collective.trim().slice(0, 120),
          message: input.message.trim().slice(0, 1500),
          status: 'nueva',
          createdAt: serverTimestamp(),
        });
        return id;
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, path);
      }
    },
    []
  );

  const updateSubmissionStatus = useCallback(
    async (id: string, status: ConvocatoriaSubmissionDoc['status']) => {
      requireAdminUid();
      const path = `convocatoria_submissions/${id}`;
      try {
        await updateDoc(doc(db, 'convocatoria_submissions', id), { status });
        setSubmissions((prev) => prev.map((s) => (s.id === id ? { ...s, status } : s)));
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, path);
      }
    },
    [isAdmin]
  );

  const deleteSubmission = useCallback(
    async (id: string) => {
      requireAdminUid();
      const path = `convocatoria_submissions/${id}`;
      try {
        await deleteDoc(doc(db, 'convocatoria_submissions', id));
        setSubmissions((prev) => prev.filter((s) => s.id !== id));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, path);
      }
    },
    [isAdmin]
  );

  const saveAlly = useCallback(
    async (ally: EditableAlly) => {
      const uid = requireAdminUid();
      const path = `allies/${ally.id}`;
      try {
        const nextList = sortByOrder(
          allies.some((a) => a.id === ally.id) ? allies.map((a) => (a.id === ally.id ? ally : a)) : [...allies, ally]
        );
        const seededBatch = await ensureCollectionSeededWithState('allies', nextList, uid);
        if (!seededBatch) {
          await setDoc(doc(db, 'allies', ally.id), {
            ...ally,
            updatedBy: uid,
            updatedAt: serverTimestamp(),
          });
        }
        setAllies(nextList);
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, path);
      }
    },
    [isAdmin, allies, ensureCollectionSeededWithState]
  );

  const deleteAlly = useCallback(
    async (id: string) => {
      const uid = requireAdminUid();
      const path = `allies/${id}`;
      try {
        const nextList = allies.filter((a) => a.id !== id);
        const seededBatch = await ensureCollectionSeededWithState('allies', nextList, uid);
        if (!seededBatch) {
          await deleteDoc(doc(db, 'allies', id));
        }
        setAllies(nextList);
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, path);
      }
    },
    [isAdmin, allies, ensureCollectionSeededWithState]
  );

  const saveStimulus = useCallback(
    async (stimulus: EditableStimulus) => {
      const uid = requireAdminUid();
      const path = `stimuli/${stimulus.id}`;
      try {
        const nextList = sortByOrder(
          stimuli.some((s) => s.id === stimulus.id) ? stimuli.map((s) => (s.id === stimulus.id ? stimulus : s)) : [...stimuli, stimulus]
        );
        const seededBatch = await ensureCollectionSeededWithState('stimuli', nextList, uid);
        if (!seededBatch) {
          await setDoc(doc(db, 'stimuli', stimulus.id), {
            ...stimulus,
            updatedBy: uid,
            updatedAt: serverTimestamp(),
          });
        }
        setStimuli(nextList);
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, path);
      }
    },
    [isAdmin, stimuli, ensureCollectionSeededWithState]
  );

  const deleteStimulus = useCallback(
    async (id: string) => {
      const uid = requireAdminUid();
      const path = `stimuli/${id}`;
      try {
        const nextList = stimuli.filter((s) => s.id !== id);
        const seededBatch = await ensureCollectionSeededWithState('stimuli', nextList, uid);
        if (!seededBatch) {
          await deleteDoc(doc(db, 'stimuli', id));
        }
        setStimuli(nextList);
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, path);
      }
    },
    [isAdmin, stimuli, ensureCollectionSeededWithState]
  );

  const saveArchiveItem = useCallback(
    async (item: EditableArchiveItem) => {
      const uid = requireAdminUid();
      const path = `archive_items/${item.id}`;
      try {
        const nextList = sortByOrder(
          archiveItems.some((a) => a.id === item.id) ? archiveItems.map((a) => (a.id === item.id ? item : a)) : [...archiveItems, item]
        );
        const seededBatch = await ensureCollectionSeededWithState('archive_items', nextList, uid);
        if (!seededBatch) {
          await setDoc(doc(db, 'archive_items', item.id), {
            ...item,
            updatedBy: uid,
            updatedAt: serverTimestamp(),
          });
        }
        setArchiveItems(nextList);
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, path);
      }
    },
    [isAdmin, archiveItems, ensureCollectionSeededWithState]
  );

  const deleteArchiveItem = useCallback(
    async (id: string) => {
      const uid = requireAdminUid();
      const path = `archive_items/${id}`;
      try {
        const nextList = archiveItems.filter((a) => a.id !== id);
        const seededBatch = await ensureCollectionSeededWithState('archive_items', nextList, uid);
        if (!seededBatch) {
          await deleteDoc(doc(db, 'archive_items', id));
        }
        setArchiveItems(nextList);
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, path);
      }
    },
    [isAdmin, archiveItems, ensureCollectionSeededWithState]
  );

  const uploadMediaAsset = useCallback(
    async (file: File, preserveTransparency = false): Promise<string> => {
      const uid = requireAdminUid();
      const compressed = await compressImageForWeb(file, {
        maxDimension: preserveTransparency ? 640 : 1200,
        preserveTransparency,
      });
      const id = createCleanId('img');
      const path = `media_assets/${id}`;
      try {
        await setDoc(doc(db, 'media_assets', id), {
          id,
          name: file.name.slice(0, 130) || 'imagen_subida',
          mimeType: compressed.mimeType,
          dataUrl: compressed.dataUrl,
          width: compressed.width,
          height: compressed.height,
          uploadedBy: uid,
          createdAt: serverTimestamp(),
        });
        primeMediaCache(id, compressed.dataUrl);
        setCustomMedia((prev) => [{ id, name: file.name, dataUrl: compressed.dataUrl }, ...prev]);
        return `media://${id}`;
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, path);
      }
    },
    [isAdmin]
  );

  const inviteTeamMember = useCallback(
    async (name: string, email: string) => {
      const uid = requireAdminUid();
      if (!isRootAdmin) {
        throw new Error('Solo la administración principal puede autorizar nuevos correos.');
      }
      const normalizedEmail = email.trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
        throw new Error('Escribe un correo electrónico válido.');
      }
      if (normalizedEmail === ROOT_ADMIN_EMAIL.toLowerCase()) {
        throw new Error('Ese correo ya tiene acceso principal permanente.');
      }
      const existingInvite = invitesList.find((inv) => inv.email.toLowerCase() === normalizedEmail);
      if (existingInvite) {
        if (existingInvite.active) {
          throw new Error('Este correo ya está autorizado en el equipo.');
        }
        await updateDoc(doc(db, 'admin_invites', existingInvite.id), {
          active: true,
          name: name.trim() || existingInvite.name,
        });
        await refreshTeamData();
        return;
      }

      const id = createCleanId('inv');
      const path = `admin_invites/${id}`;
      try {
        await setDoc(doc(db, 'admin_invites', id), {
          id,
          email: normalizedEmail,
          name: name.trim(),
          role: 'editor',
          active: true,
          invitedBy: uid,
          createdAt: serverTimestamp(),
        });
        await refreshTeamData();
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, path);
      }
    },
    [isAdmin, isRootAdmin, invitesList, refreshTeamData]
  );

  const toggleInviteActive = useCallback(
    async (invite: AdminInviteDoc, active: boolean, uidToRemove?: string) => {
      requireAdminUid();
      if (!isRootAdmin) {
        throw new Error('Solo la administración principal puede modificar permisos.');
      }
      const path = `admin_invites/${invite.id}`;
      try {
        await updateDoc(doc(db, 'admin_invites', invite.id), { active });
        if (!active && uidToRemove) {
          await deleteDoc(doc(db, 'admins', uidToRemove));
        }
        await refreshTeamData();
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, path);
      }
    },
    [isAdmin, isRootAdmin, refreshTeamData]
  );

  const revokeTeamMember = useCallback(
    async (inviteId: string, uidToDelete?: string) => {
      requireAdminUid();
      if (!isRootAdmin) {
        throw new Error('Solo la administración principal puede retirar accesos.');
      }
      try {
        if (inviteId) {
          await deleteDoc(doc(db, 'admin_invites', inviteId));
        }
        if (uidToDelete) {
          await deleteDoc(doc(db, 'admins', uidToDelete));
        }
        await refreshTeamData();
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `admin_invites/${inviteId}`);
      }
    },
    [isAdmin, isRootAdmin, refreshTeamData]
  );

  const seedInitialCloudContent = useCallback(async () => {
    const uid = requireAdminUid();
    try {
      const batch = writeBatch(db);
      const seededMeta = {
        work_lines: true,
        experiences: true,
        allies: true,
        stimuli: true,
        archive_items: true,
      };
      const sectionEntries: [string, unknown][] = [
        ['hero', hero],
        ['manifesto', manifesto],
        ['huella', huella],
        ['cartografia', cartografia],
        ['voces', voces],
        ['transparency', transparency],
        ['contact', contact],
        ['afiche', afiche],
        ['collections_meta', seededMeta],
      ];
      for (const [key, content] of sectionEntries) {
        batch.set(doc(db, 'site_sections', key), {
          id: key,
          sectionKey: key,
          content,
          updatedBy: uid,
          updatedAt: serverTimestamp(),
        });
      }
      for (const line of workLines) {
        batch.set(doc(db, 'work_lines', line.id), { ...line, updatedBy: uid, updatedAt: serverTimestamp() });
      }
      for (const exp of experiences) {
        batch.set(doc(db, 'experiences', exp.id), { ...exp, updatedBy: uid, updatedAt: serverTimestamp() });
      }
      for (const ally of allies) {
        batch.set(doc(db, 'allies', ally.id), { ...ally, updatedBy: uid, updatedAt: serverTimestamp() });
      }
      for (const st of stimuli) {
        batch.set(doc(db, 'stimuli', st.id), { ...st, updatedBy: uid, updatedAt: serverTimestamp() });
      }
      for (const item of archiveItems) {
        batch.set(doc(db, 'archive_items', item.id), { ...item, updatedBy: uid, updatedAt: serverTimestamp() });
      }
      await batch.commit();
      setCollectionsMeta(seededMeta);
      await refreshAllContent();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'batch_seed');
    }
  }, [isAdmin, hero, manifesto, huella, cartografia, voces, transparency, contact, afiche, workLines, experiences, allies, stimuli, archiveItems, refreshAllContent]);

  return (
    <SiteContentContext.Provider
      value={{
        authReady,
        user,
        isAdmin,
        isRootAdmin,
        adminChecking,
        authError,
        deniedEmail,
        loginWithGoogle,
        logout,
        loadingContent,
        hero,
        manifesto,
        huella,
        cartografia,
        voces,
        transparency,
        contact,
        afiche,
        workLines,
        experiences,
        noticias,
        allies,
        stimuli,
        archiveItems,
        customMedia,
        adminsList,
        invitesList,
        submissions,
        refreshAllContent,
        refreshTeamData,
        saveSection,
        saveWorkLine,
        saveExperience,
        deleteExperience,
        saveNoticia,
        deleteNoticia,
        submitConvocatoriaRegistration,
        updateSubmissionStatus,
        deleteSubmission,
        saveAlly,
        deleteAlly,
        saveStimulus,
        deleteStimulus,
        saveArchiveItem,
        deleteArchiveItem,
        uploadMediaAsset,
        inviteTeamMember,
        toggleInviteActive,
        revokeTeamMember,
        seedInitialCloudContent,
      }}
    >
      {children}
    </SiteContentContext.Provider>
  );
};

export function useSiteContent() {
  const ctx = useContext(SiteContentContext);
  if (!ctx) {
    throw new Error('useSiteContent debe usarse dentro de SiteContentProvider');
  }
  return ctx;
}
