import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  auth,
  db,
  handleFirestoreError,
  OperationType,
  signInWithGoogle,
  signOutUser,
} from '../firebase';
import type {
  Article,
  BookmarkRecord,
  DepartmentSlug,
  EditorialDraftRecord,
  LanguageCode,
  QuizAttemptRecord,
  SvgProjectRecord,
} from '../types/editorial';
import { validateDraftInput, validateNewsletterEmail } from '../utils/editorialLogic';

type ThemeMode = 'light' | 'dark';

interface AppContextValue {
  user: User | null;
  authReady: boolean;
  authError: string | null;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  theme: ThemeMode;
  toggleTheme: () => void;
  bookmarks: BookmarkRecord[];
  isBookmarked: (slug: string) => boolean;
  toggleBookmark: (article: Article) => Promise<void>;
  quizAttempts: QuizAttemptRecord[];
  recordQuizAttempt: (quizId: string, quizTitle: string, score: number, totalQuestions: number) => Promise<void>;
  svgProjects: SvgProjectRecord[];
  saveSvgProject: (title: string, topic: string, svgMarkup: string) => Promise<SvgProjectRecord>;
  deleteSvgProject: (id: string) => Promise<void>;
  editorialDrafts: EditorialDraftRecord[];
  createEditorialDraft: (input: {
    title: string;
    department: DepartmentSlug;
    language: LanguageCode;
    summary: string;
    body: string;
    memeSourceUrl?: string;
  }) => Promise<{ ok: boolean; errors?: string[] }>;
  updateDraftStatus: (id: string, status: 'draft' | 'in_review' | 'published') => Promise<void>;
  deleteEditorialDraft: (id: string) => Promise<void>;
  newsletterSubscribedEmail: string | null;
  subscribeNewsletter: (email: string) => Promise<{ ok: boolean; message: string }>;
  submitContactMessage: (input: {
    name: string;
    email: string;
    message: string;
  }) => Promise<{ ok: boolean; message: string }>;
}

const AppContext = createContext<AppContextValue | null>(null);

const LS_KEYS = {
  lang: 'gyaan-lang',
  theme: 'gyaan-theme-v3',
  bookmarks: 'gyaan-bookmarks-v1',
  quizAttempts: 'gyaan-quiz-attempts-v1',
  svgProjects: 'gyaan-svg-projects-v1',
  drafts: 'gyaan-editorial-drafts-v1',
  newsletter: 'gyaan-newsletter-email',
};

function readLocalJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [language, setLanguageState] = useState<LanguageCode>(() => {
    try {
      const saved = localStorage.getItem(LS_KEYS.lang);
      if (saved === 'en' || saved === 'hi' || saved === 'gu' || saved === 'bn') {
        return saved;
      }
    } catch {
      // ignore
    }
    return 'en';
  });

  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      return localStorage.getItem(LS_KEYS.theme) === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  const [bookmarks, setBookmarks] = useState<BookmarkRecord[]>(() =>
    readLocalJson<BookmarkRecord[]>(LS_KEYS.bookmarks, [])
  );
  const [quizAttempts, setQuizAttempts] = useState<QuizAttemptRecord[]>(() =>
    readLocalJson<QuizAttemptRecord[]>(LS_KEYS.quizAttempts, [])
  );
  const [svgProjects, setSvgProjects] = useState<SvgProjectRecord[]>(() =>
    readLocalJson<SvgProjectRecord[]>(LS_KEYS.svgProjects, [])
  );
  const [editorialDrafts, setEditorialDrafts] = useState<EditorialDraftRecord[]>(() =>
    readLocalJson<EditorialDraftRecord[]>(LS_KEYS.drafts, [])
  );
  const [newsletterSubscribedEmail, setNewsletterSubscribedEmail] = useState<string | null>(() => {
    try {
      return localStorage.getItem(LS_KEYS.newsletter);
    } catch {
      return null;
    }
  });

  // Sync theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(LS_KEYS.theme, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  // Sync document language attribute
  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem(LS_KEYS.lang, language);
    } catch {
      // ignore
    }
  }, [language]);

  const ensureUserProfile = useCallback(async (firebaseUser: User, preferredLang: LanguageCode) => {
    const profilePath = `users/${firebaseUser.uid}`;
    try {
      const ref = doc(db, 'users', firebaseUser.uid);
      const snap = await getDoc(ref);
      if (!snap.exists()) {
        await setDoc(ref, {
          uid: firebaseUser.uid,
          email: (firebaseUser.email || 'reader@gyaan.exe').slice(0, 254),
          displayName: (firebaseUser.displayName || 'GYAAN Reader').slice(0, 100),
          preferredLanguage: preferredLang,
          newsletterOptIn: false,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } else {
        const data = snap.data();
        if (
          data?.preferredLanguage === 'en' ||
          data?.preferredLanguage === 'hi' ||
          data?.preferredLanguage === 'gu' ||
          data?.preferredLanguage === 'bn'
        ) {
          setLanguageState(data.preferredLanguage);
        }
        if (data?.newsletterOptIn && typeof data?.email === 'string') {
          setNewsletterSubscribedEmail(data.email);
        }
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, profilePath);
    }
  }, []);

  const loadUserFirestoreData = useCallback(async (uid: string) => {
    // Bookmarks
    const bookmarksPath = `users/${uid}/bookmarks`;
    try {
      const bq = query(
        collection(db, bookmarksPath),
        where('ownerId', '==', uid),
        limit(50)
      );
      const bSnap = await getDocs(bq);
      const loadedBookmarks = bSnap.docs.map((d) => d.data() as BookmarkRecord);
      setBookmarks(loadedBookmarks);
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, bookmarksPath);
    }

    // Quiz attempts
    const attemptsPath = `users/${uid}/quizAttempts`;
    try {
      const aq = query(
        collection(db, attemptsPath),
        where('ownerId', '==', uid),
        limit(50)
      );
      const aSnap = await getDocs(aq);
      const loadedAttempts = aSnap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<QuizAttemptRecord, 'id'>),
      }));
      setQuizAttempts(loadedAttempts);
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, attemptsPath);
    }

    // SVG projects
    const svgPath = `users/${uid}/svgProjects`;
    try {
      const sq = query(
        collection(db, svgPath),
        where('ownerId', '==', uid),
        limit(30)
      );
      const sSnap = await getDocs(sq);
      const loadedSvgs = sSnap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<SvgProjectRecord, 'id'>),
      }));
      setSvgProjects(loadedSvgs);
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, svgPath);
    }

    // Author's Editorial drafts
    const draftsPath = 'editorialDrafts';
    try {
      const dq = query(
        collection(db, draftsPath),
        where('authorId', '==', uid),
        limit(50)
      );
      const dSnap = await getDocs(dq);
      const loadedDrafts = dSnap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<EditorialDraftRecord, 'id'>),
      }));
      setEditorialDrafts(loadedDrafts);
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, draftsPath);
    }
  }, []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);
      if (firebaseUser) {
        void (async () => {
          try {
            await ensureUserProfile(firebaseUser, language);
            await loadUserFirestoreData(firebaseUser.uid);
          } catch (err) {
            console.error('Failed syncing reader data:', err);
          }
        })();
      }
    });
    return unsub;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ensureUserProfile, loadUserFirestoreData]);

  const signIn = useCallback(async () => {
    setAuthError(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Google Sign-In was cancelled or blocked.';
      setAuthError(msg);
    }
  }, []);

  const signOut = useCallback(async () => {
    setAuthError(null);
    await signOutUser();
    setBookmarks(readLocalJson<BookmarkRecord[]>(LS_KEYS.bookmarks, []));
    setQuizAttempts(readLocalJson<QuizAttemptRecord[]>(LS_KEYS.quizAttempts, []));
    setSvgProjects(readLocalJson<SvgProjectRecord[]>(LS_KEYS.svgProjects, []));
    setEditorialDrafts(readLocalJson<EditorialDraftRecord[]>(LS_KEYS.drafts, []));
  }, []);

  const setLanguage = useCallback(
    (lang: LanguageCode) => {
      setLanguageState(lang);
      if (user) {
        const profilePath = `users/${user.uid}`;
        void updateDoc(doc(db, 'users', user.uid), {
          preferredLanguage: lang,
          updatedAt: serverTimestamp(),
        }).catch((err) => handleFirestoreError(err, OperationType.UPDATE, profilePath));
      }
    },
    [user]
  );

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const isBookmarked = useCallback(
    (slug: string) => bookmarks.some((b) => b.articleSlug === slug),
    [bookmarks]
  );

  const toggleBookmark = useCallback(
    async (article: Article) => {
      const exists = bookmarks.some((b) => b.articleSlug === article.slug);
      if (user) {
        const docId = article.slug.slice(0, 120);
        const docPath = `users/${user.uid}/bookmarks/${docId}`;
        try {
          if (exists) {
            await deleteDoc(doc(db, 'users', user.uid, 'bookmarks', docId));
            setBookmarks((prev) => prev.filter((b) => b.articleSlug !== article.slug));
          } else {
            const payload = {
              ownerId: user.uid,
              articleSlug: article.slug.slice(0, 120),
              title: article.title.slice(0, 220),
              department: article.department,
              savedAt: serverTimestamp(),
            };
            await setDoc(doc(db, 'users', user.uid, 'bookmarks', docId), payload);
            setBookmarks((prev) => [
              {
                ownerId: user.uid,
                articleSlug: article.slug,
                title: article.title,
                department: article.department,
                savedAt: new Date().toISOString(),
              },
              ...prev,
            ]);
          }
        } catch (err) {
          handleFirestoreError(err, exists ? OperationType.DELETE : OperationType.CREATE, docPath);
        }
      } else {
        setBookmarks((prev) => {
          const next = exists
            ? prev.filter((b) => b.articleSlug !== article.slug)
            : [
                {
                  ownerId: 'local-reader',
                  articleSlug: article.slug,
                  title: article.title,
                  department: article.department,
                  savedAt: new Date().toISOString(),
                },
                ...prev,
              ];
          try {
            localStorage.setItem(LS_KEYS.bookmarks, JSON.stringify(next));
          } catch {
            // ignore
          }
          return next;
        });
      }
    },
    [bookmarks, user]
  );

  const recordQuizAttempt = useCallback(
    async (quizId: string, quizTitle: string, score: number, totalQuestions: number) => {
      const attemptId = `qa_${Date.now()}`;
      if (user) {
        const docPath = `users/${user.uid}/quizAttempts/${attemptId}`;
        try {
          await setDoc(doc(db, 'users', user.uid, 'quizAttempts', attemptId), {
            ownerId: user.uid,
            quizId: quizId.slice(0, 80),
            quizTitle: quizTitle.slice(0, 160),
            score: Math.max(0, Math.min(score, totalQuestions)),
            totalQuestions: Math.max(1, Math.min(totalQuestions, 50)),
            completedAt: serverTimestamp(),
          });
          setQuizAttempts((prev) => [
            {
              id: attemptId,
              ownerId: user.uid,
              quizId,
              quizTitle,
              score,
              totalQuestions,
              completedAt: new Date().toISOString(),
            },
            ...prev,
          ]);
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, docPath);
        }
      } else {
        setQuizAttempts((prev) => {
          const next: QuizAttemptRecord[] = [
            {
              id: attemptId,
              ownerId: 'local-reader',
              quizId,
              quizTitle,
              score,
              totalQuestions,
              completedAt: new Date().toISOString(),
            },
            ...prev.slice(0, 29),
          ];
          try {
            localStorage.setItem(LS_KEYS.quizAttempts, JSON.stringify(next));
          } catch {
            // ignore
          }
          return next;
        });
      }
    },
    [user]
  );

  const saveSvgProject = useCallback(
    async (title: string, topic: string, svgMarkup: string): Promise<SvgProjectRecord> => {
      const projectId = `svg_${Date.now()}`;
      const safeTitle = title.trim().slice(0, 160) || 'Editorial Diagram';
      const safeTopic = topic.trim().slice(0, 200) || 'GYAAN.exe Visual Essay';
      const safeSvg = svgMarkup.slice(0, 120000);

      if (user) {
        const docPath = `users/${user.uid}/svgProjects/${projectId}`;
        try {
          await setDoc(doc(db, 'users', user.uid, 'svgProjects', projectId), {
            ownerId: user.uid,
            title: safeTitle,
            topic: safeTopic,
            svgMarkup: safeSvg,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          const record: SvgProjectRecord = {
            id: projectId,
            ownerId: user.uid,
            title: safeTitle,
            topic: safeTopic,
            svgMarkup: safeSvg,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };
          setSvgProjects((prev) => [record, ...prev]);
          return record;
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, docPath);
        }
      }

      const record: SvgProjectRecord = {
        id: projectId,
        ownerId: 'local-reader',
        title: safeTitle,
        topic: safeTopic,
        svgMarkup: safeSvg,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setSvgProjects((prev) => {
        const next = [record, ...prev.slice(0, 14)];
        try {
          localStorage.setItem(LS_KEYS.svgProjects, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
      return record;
    },
    [user]
  );

  const deleteSvgProject = useCallback(
    async (id: string) => {
      if (user) {
        const docPath = `users/${user.uid}/svgProjects/${id}`;
        try {
          await deleteDoc(doc(db, 'users', user.uid, 'svgProjects', id));
          setSvgProjects((prev) => prev.filter((p) => p.id !== id));
        } catch (err) {
          handleFirestoreError(err, OperationType.DELETE, docPath);
        }
      } else {
        setSvgProjects((prev) => {
          const next = prev.filter((p) => p.id !== id);
          try {
            localStorage.setItem(LS_KEYS.svgProjects, JSON.stringify(next));
          } catch {
            // ignore
          }
          return next;
        });
      }
    },
    [user]
  );

  const createEditorialDraft = useCallback(
    async (input: {
      title: string;
      department: DepartmentSlug;
      language: LanguageCode;
      summary: string;
      body: string;
      memeSourceUrl?: string;
    }) => {
      const validation = validateDraftInput(input);
      if (!validation.valid || !validation.sanitized) {
        return { ok: false, errors: validation.errors };
      }
      const { sanitized } = validation;
      const draftId = `draft_${Date.now()}`;

      if (user) {
        const docPath = `editorialDrafts/${draftId}`;
        try {
          await setDoc(doc(db, 'editorialDrafts', draftId), {
            authorId: user.uid,
            authorName: (user.displayName || 'Contributor').slice(0, 100),
            title: sanitized.title,
            slug: sanitized.slug,
            department: sanitized.department,
            language: sanitized.language,
            summary: sanitized.summary,
            body: sanitized.body,
            ...(sanitized.memeSourceUrl ? { memeSourceUrl: sanitized.memeSourceUrl } : {}),
            status: 'draft',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          setEditorialDrafts((prev) => [
            {
              id: draftId,
              authorId: user.uid,
              authorName: user.displayName || 'Contributor',
              ...sanitized,
              status: 'draft',
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            },
            ...prev,
          ]);
          return { ok: true };
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, docPath);
        }
      } else {
        setEditorialDrafts((prev) => {
          const next: EditorialDraftRecord[] = [
            {
              id: draftId,
              authorId: 'local-contributor',
              authorName: 'Local Desk Draft',
              ...sanitized,
              status: 'draft',
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            },
            ...prev,
          ];
          try {
            localStorage.setItem(LS_KEYS.drafts, JSON.stringify(next));
          } catch {
            // ignore
          }
          return next;
        });
        return { ok: true };
      }
    },
    [user]
  );

  const updateDraftStatus = useCallback(
    async (id: string, status: 'draft' | 'in_review' | 'published') => {
      if (user) {
        const docPath = `editorialDrafts/${id}`;
        try {
          await updateDoc(doc(db, 'editorialDrafts', id), {
            status,
            updatedAt: serverTimestamp(),
          });
          setEditorialDrafts((prev) =>
            prev.map((d) => (d.id === id ? { ...d, status, updatedAt: new Date().toISOString() } : d))
          );
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, docPath);
        }
      } else {
        setEditorialDrafts((prev) => {
          const next = prev.map((d) =>
            d.id === id ? { ...d, status, updatedAt: new Date().toISOString() } : d
          );
          try {
            localStorage.setItem(LS_KEYS.drafts, JSON.stringify(next));
          } catch {
            // ignore
          }
          return next;
        });
      }
    },
    [user]
  );

  const deleteEditorialDraft = useCallback(
    async (id: string) => {
      if (user) {
        const docPath = `editorialDrafts/${id}`;
        try {
          await deleteDoc(doc(db, 'editorialDrafts', id));
          setEditorialDrafts((prev) => prev.filter((d) => d.id !== id));
        } catch (err) {
          handleFirestoreError(err, OperationType.DELETE, docPath);
        }
      } else {
        setEditorialDrafts((prev) => {
          const next = prev.filter((d) => d.id !== id);
          try {
            localStorage.setItem(LS_KEYS.drafts, JSON.stringify(next));
          } catch {
            // ignore
          }
          return next;
        });
      }
    },
    [user]
  );

  const subscribeNewsletter = useCallback(
    async (email: string) => {
      const check = validateNewsletterEmail(email);
      if (!check.valid) {
        return { ok: false, message: check.error || 'Please enter a valid email address.' };
      }
      setNewsletterSubscribedEmail(check.normalized);
      try {
        localStorage.setItem(LS_KEYS.newsletter, check.normalized);
      } catch {
        // ignore
      }

      // Persist every guest & reader signup to Firestore write-only dropbox
      const subscriberId = `sub_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
      const subscriberPath = `newsletterSubscribers/${subscriberId}`;
      try {
        await setDoc(doc(db, 'newsletterSubscribers', subscriberId), {
          email: check.normalized.slice(0, 254),
          preferredLanguage: language,
          source: 'homepage_dispatch',
          subscribedAt: serverTimestamp(),
        });
      } catch (err) {
        // Log structured Firestore error without blocking offline confirmation
        console.warn(`Firestore write notice (${subscriberPath}):`, err);
      }

      if (user) {
        const profilePath = `users/${user.uid}`;
        try {
          await updateDoc(doc(db, 'users', user.uid), {
            newsletterOptIn: true,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, profilePath);
        }
      }
      return {
        ok: true,
        message: `Confirmed — ${check.normalized} is on the Sunday GYAAN.exe dispatch.`,
      };
    },
    [language, user]
  );

  const submitContactMessage = useCallback(
    async (input: { name: string; email: string; message: string }) => {
      const cleanName = input.name.trim().slice(0, 100);
      if (cleanName.length < 2) {
        return { ok: false, message: 'Please enter your name (at least 2 characters).' };
      }
      const emailCheck = validateNewsletterEmail(input.email);
      if (!emailCheck.valid) {
        return { ok: false, message: emailCheck.error || 'Please enter a valid email.' };
      }
      const cleanMessage = input.message.trim().slice(0, 3000);
      if (cleanMessage.length < 10) {
        return { ok: false, message: 'Please write a short note of at least 10 characters.' };
      }

      const messageId = `msg_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
      const messagePath = `contactMessages/${messageId}`;
      try {
        await setDoc(doc(db, 'contactMessages', messageId), {
          name: cleanName,
          email: emailCheck.normalized.slice(0, 254),
          message: cleanMessage,
          language,
          createdAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, messagePath);
      }

      return {
        ok: true,
        message: `Thank you, ${cleanName}. Your note has been delivered to the GYAAN.exe editorial desk.`,
      };
    },
    [language]
  );

  return (
    <AppContext.Provider
      value={{
        user,
        authReady,
        authError,
        signIn,
        signOut,
        language,
        setLanguage,
        theme,
        toggleTheme,
        bookmarks,
        isBookmarked,
        toggleBookmark,
        quizAttempts,
        recordQuizAttempt,
        svgProjects,
        saveSvgProject,
        deleteSvgProject,
        editorialDrafts,
        createEditorialDraft,
        updateDraftStatus,
        deleteEditorialDraft,
        newsletterSubscribedEmail,
        subscribeNewsletter,
        submitContactMessage,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
