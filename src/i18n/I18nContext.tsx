import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { TargetLang, translateWithPatternsAndSegments } from './dynamicPatterns';
import { TRANSLATIONS_DE_EN } from './translationsDeEn';

export type AppLanguage = 'de' | 'en' | 'vi';

interface I18nContextValue {
  lang: AppLanguage;
  setLang: (next: AppLanguage) => void;
  t: (viText: string) => string;
}

const STORAGE_KEY = 'agy_restaurant_lang_v1';
const TRANSLATABLE_ATTRS = ['placeholder', 'title', 'aria-label', 'alt'] as const;
const SKIP_TEXT_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA', 'CODE']);
const SKIP_ATTR_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'CODE']);

function exactLookup(normText: string, lang: TargetLang): string | undefined {
  const entry = TRANSLATIONS_DE_EN[normText];
  if (!entry) return undefined;
  return lang === 'de' ? entry[0] : entry[1];
}

export function translateStringToLang(raw: string, lang: AppLanguage): string {
  if (!raw || lang === 'vi') return raw;

  const wsMatch = raw.match(/^(\s*)([\s\S]*?)(\s*)$/);
  if (!wsMatch) return raw;
  const [, leading, core, trailing] = wsMatch;
  if (!core) return raw;

  const norm = core.replace(/\s+/g, ' ');

  const direct = exactLookup(norm, lang);
  if (direct !== undefined) {
    return `${leading}${direct}${trailing}`;
  }

  // Unit price suffixes like "19,20 €/khay" or "13,80 € / phần"
  if (norm.includes('€/khay')) {
    const unit = lang === 'de' ? '€/Platte' : '€/tray';
    return `${leading}${norm.replace(/€\/khay/g, unit)}${trailing}`;
  }
  if (norm.includes('€ / mẹt đầy ắp')) {
    const unit = lang === 'de' ? '€ / große Platte' : '€ / full platter';
    return `${leading}${norm.replace(/€ \/ mẹt đầy ắp/g, unit)}${trailing}`;
  }

  const translated = translateWithPatternsAndSegments(norm, lang, exactLookup);
  return `${leading}${translated}${trailing}`;
}

export function getTrilingualSearchBlob(viStrings: Array<string | undefined>): string {
  const parts: string[] = [];
  for (const s of viStrings) {
    if (!s) continue;
    const norm = s.replace(/\s+/g, ' ').trim();
    if (!norm) continue;
    parts.push(norm);
    const entry = TRANSLATIONS_DE_EN[norm];
    if (entry) {
      parts.push(entry[0], entry[1]);
    } else {
      parts.push(translateStringToLang(norm, 'de'), translateStringToLang(norm, 'en'));
    }
  }
  return parts.join(' ');
}

function getInitialLanguage(): AppLanguage {
  if (typeof window === 'undefined') return 'vi';
  try {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang')?.toLowerCase();
    if (urlLang === 'de' || urlLang === 'en' || urlLang === 'vi') {
      return urlLang;
    }
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'de' || saved === 'en' || saved === 'vi') {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return 'vi';
}

const I18nContext = createContext<I18nContextValue>({
  lang: 'vi',
  setLang: () => undefined,
  t: (s) => s,
});

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<AppLanguage>(getInitialLanguage);

  const originalTextMapRef = useRef(new WeakMap<Text, string>());
  const appliedTextMapRef = useRef(new WeakMap<Text, string>());
  const originalAttrMapRef = useRef(new WeakMap<Element, Map<string, string>>());
  const appliedAttrMapRef = useRef(new WeakMap<Element, Map<string, string>>());
  const origDocTitleRef = useRef<string>(typeof document !== 'undefined' ? document.title : '');
  const appliedDocTitleRef = useRef<string>(typeof document !== 'undefined' ? document.title : '');
  const isApplyingRef = useRef(false);

  const setLang = useCallback((next: AppLanguage) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  }, []);

  const syncTextNode = useCallback((node: Text, activeLang: AppLanguage) => {
    const parent = node.parentElement;
    if (!parent) return;
    if (SKIP_TEXT_TAGS.has(parent.tagName)) return;
    if (parent.closest('[data-no-i18n="true"]')) return;

    // Preserve explicit HTMLOptionElement value attribute before translating option label
    if (parent.tagName === 'OPTION' && !parent.hasAttribute('value')) {
      parent.setAttribute('value', parent.textContent ?? '');
    }

    const cur = node.nodeValue ?? '';
    const lastApplied = appliedTextMapRef.current.get(node);
    if (cur !== lastApplied) {
      originalTextMapRef.current.set(node, cur);
    }
    const orig = originalTextMapRef.current.get(node) ?? cur;
    const next = activeLang === 'vi' ? orig : translateStringToLang(orig, activeLang);
    appliedTextMapRef.current.set(node, next);
    if (cur !== next) {
      node.nodeValue = next;
    }
  }, []);

  const syncElementAttributes = useCallback((el: Element, activeLang: AppLanguage) => {
    if (SKIP_ATTR_TAGS.has(el.tagName)) return;
    if (el.closest('[data-no-i18n="true"]')) return;

    let origMap = originalAttrMapRef.current.get(el);
    let appliedMap = appliedAttrMapRef.current.get(el);

    for (const attr of TRANSLATABLE_ATTRS) {
      if (!el.hasAttribute(attr)) continue;
      const cur = el.getAttribute(attr) ?? '';
      if (!origMap) {
        origMap = new Map<string, string>();
        originalAttrMapRef.current.set(el, origMap);
      }
      if (!appliedMap) {
        appliedMap = new Map<string, string>();
        appliedAttrMapRef.current.set(el, appliedMap);
      }
      if (cur !== appliedMap.get(attr)) {
        origMap.set(attr, cur);
      }
      const orig = origMap.get(attr) ?? cur;
      const next = activeLang === 'vi' ? orig : translateStringToLang(orig, activeLang);
      appliedMap.set(attr, next);
      if (cur !== next) {
        el.setAttribute(attr, next);
      }
    }
  }, []);

  const syncSubtree = useCallback(
    (root: Node, activeLang: AppLanguage) => {
      if (root.nodeType === Node.TEXT_NODE) {
        syncTextNode(root as Text, activeLang);
        return;
      }
      if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_FRAGMENT_NODE) {
        return;
      }
      if (root.nodeType === Node.ELEMENT_NODE) {
        const el = root as Element;
        if (SKIP_ATTR_TAGS.has(el.tagName)) return;
        if (el.closest('[data-no-i18n="true"]')) return;
        syncElementAttributes(el, activeLang);
        if (SKIP_TEXT_TAGS.has(el.tagName)) return;
      }

      const walker = document.createTreeWalker(
        root,
        NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT
      );
      let current: Node | null = walker.nextNode();
      while (current) {
        if (current.nodeType === Node.TEXT_NODE) {
          syncTextNode(current as Text, activeLang);
        } else if (current.nodeType === Node.ELEMENT_NODE) {
          syncElementAttributes(current as Element, activeLang);
        }
        current = walker.nextNode();
      }
    },
    [syncElementAttributes, syncTextNode]
  );

  const syncDocumentTitle = useCallback((activeLang: AppLanguage) => {
    if (typeof document === 'undefined') return;
    const curTitle = document.title;
    if (curTitle !== appliedDocTitleRef.current) {
      origDocTitleRef.current = curTitle;
    }
    const orig = origDocTitleRef.current;
    const next = activeLang === 'vi' ? orig : translateStringToLang(orig, activeLang);
    appliedDocTitleRef.current = next;
    if (curTitle !== next) {
      document.title = next;
    }
  }, []);

  useLayoutEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.lang = lang;
    isApplyingRef.current = true;
    try {
      syncSubtree(document.body, lang);
      syncDocumentTitle(lang);
    } finally {
      isApplyingRef.current = false;
    }
  }, [lang, syncDocumentTitle, syncSubtree]);

  useEffect(() => {
    if (typeof document === 'undefined') return;

    const bodyObserver = new MutationObserver((mutations) => {
      if (isApplyingRef.current) return;
      isApplyingRef.current = true;
      try {
        for (const m of mutations) {
          if (m.type === 'characterData') {
            syncTextNode(m.target as Text, lang);
          } else if (m.type === 'attributes' && m.target.nodeType === Node.ELEMENT_NODE) {
            syncElementAttributes(m.target as Element, lang);
          } else if (m.type === 'childList') {
            m.addedNodes.forEach((added) => {
              syncSubtree(added, lang);
            });
          }
        }
      } finally {
        isApplyingRef.current = false;
      }
    });

    bodyObserver.observe(document.body, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: [...TRANSLATABLE_ATTRS],
    });

    const titleEl = document.querySelector('head > title');
    let titleObserver: MutationObserver | null = null;
    if (titleEl) {
      titleObserver = new MutationObserver(() => {
        if (isApplyingRef.current) return;
        isApplyingRef.current = true;
        try {
          syncDocumentTitle(lang);
        } finally {
          isApplyingRef.current = false;
        }
      });
      titleObserver.observe(titleEl, {
        childList: true,
        characterData: true,
        subtree: true,
      });
    }

    return () => {
      bodyObserver.disconnect();
      titleObserver?.disconnect();
    };
  }, [lang, syncDocumentTitle, syncElementAttributes, syncSubtree, syncTextNode]);

  const t = useCallback((viText: string) => translateStringToLang(viText, lang), [lang]);

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export function useI18n() {
  return useContext(I18nContext);
}
