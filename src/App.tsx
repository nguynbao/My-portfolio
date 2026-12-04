import {useCallback, useEffect, useRef, useState} from 'react';
import {MotionConfig} from 'framer-motion';
import {Theme} from '@astryxdesign/core/theme';
import {Chapter0Prologue} from './chapters/Chapter0Prologue';
import {Chapter1Beginning} from './chapters/Chapter1Beginning';
import {ChapterProjectsHub} from './chapters/ChapterProjectsHub';
import {Chapter5AIWorkflow} from './chapters/Chapter5AIWorkflow';
import {Chapter6Toolkit} from './chapters/Chapter6Toolkit';
import {Chapter7NextChapter} from './chapters/Chapter7NextChapter';
import {SectionDeckTransition} from './components/SectionDeckTransition';
import {StoryShell} from './components/StoryShell';
import {type Lang, PORTFOLIO_CONTENT, type ThemeMode} from './data/content';
import {defaultThemeSlug, themes} from './astryx-themes';
import {portfolioTheme} from './theme/portfolioTheme';

const TOTAL_CHAPTERS = 6;
const WHEEL_COOLDOWN_MS = 1150;
const WHEEL_DELTA_THRESHOLD = 28;

function parseChapterFromHash(): number {
  const match = window.location.hash.match(/^#chapter-(\d+)$/);
  if (!match) return 0;
  const parsed = Number(match[1]);
  if (Number.isInteger(parsed) && parsed >= 0 && parsed < TOTAL_CHAPTERS) {
    return parsed;
  }
  return 0;
}

export function App() {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = window.localStorage.getItem('portfolio_lang');
    return saved === 'en' ? 'en' : 'vi';
  });

  const [themeMode, setThemeMode] = useState<ThemeMode>(() => {
    const saved = window.localStorage.getItem('portfolio_theme_v2');
    return saved === 'dark' ? 'dark' : 'light';
  });

  const [chapter, setChapter] = useState<number>(() => parseChapterFromHash());
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isCurtainActive, setIsCurtainActive] = useState(false);

  const viewportRef = useRef<HTMLElement | null>(null);
  const lockUntilRef = useRef<number>(0);
  const touchStartYRef = useRef<number | null>(null);

  const copy = PORTFOLIO_CONTENT[lang];

  useEffect(() => {
    window.localStorage.setItem('portfolio_lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    window.localStorage.setItem('portfolio_theme_v2', themeMode);
    document.documentElement.dataset.theme = themeMode;
    document.documentElement.style.colorScheme = themeMode;
  }, [themeMode]);

  const navigateToChapter = useCallback(
    (nextIndex: number) => {
      if (nextIndex === chapter || nextIndex < 0 || nextIndex >= TOTAL_CHAPTERS) return;
      lockUntilRef.current = Date.now() + WHEEL_COOLDOWN_MS;
      setDirection(nextIndex > chapter ? 1 : -1);
      setIsCurtainActive(true);

      setTimeout(() => {
        setChapter(nextIndex);
        window.history.replaceState(null, '', `#chapter-${nextIndex}`);
        if (viewportRef.current) {
          viewportRef.current.scrollTop = 0;
        }
      }, 360);

      setTimeout(() => {
        setIsCurtainActive(false);
      }, 920);
    },
    [chapter],
  );

  useEffect(() => {
    const onHashChange = () => {
      const target = parseChapterFromHash();
      if (target !== chapter) {
        setDirection(target >= chapter ? 1 : -1);
        setChapter(target);
        if (viewportRef.current) {
          viewportRef.current.scrollTop = 0;
        }
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [chapter]);

  // Wheel-stepped, swipe-stepped & keyboard-stepped single-scroll navigation
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const canStep = (deltaY: number): boolean => {
      const {scrollTop, scrollHeight, clientHeight} = viewport;
      const atTop = scrollTop <= 4;
      const atBottom = scrollTop + clientHeight >= scrollHeight - 6;
      if (deltaY > 0) return atBottom;
      if (deltaY < 0) return atTop;
      return false;
    };

    const isPopupOrInnerScrollActive = (target: EventTarget | null): boolean => {
      if (document.querySelector('[data-popup-open="true"]')) return true;
      if (!(target instanceof HTMLElement)) return false;
      if (target.closest('[data-scroll-lock="true"]')) return true;
      return false;
    };

    const handleWheel = (event: WheelEvent) => {
      if (isPopupOrInnerScrollActive(event.target)) return;
      if (Math.abs(event.deltaY) < WHEEL_DELTA_THRESHOLD) return;
      if (!canStep(event.deltaY)) return;

      const now = Date.now();
      if (now < lockUntilRef.current) {
        event.preventDefault();
        return;
      }

      if (event.deltaY > 0 && chapter < TOTAL_CHAPTERS - 1) {
        event.preventDefault();
        navigateToChapter(chapter + 1);
      } else if (event.deltaY < 0 && chapter > 0) {
        event.preventDefault();
        navigateToChapter(chapter - 1);
      }
    };

    const handleTouchStart = (event: TouchEvent) => {
      touchStartYRef.current = event.touches[0]?.clientY ?? null;
    };

    const handleTouchEnd = (event: TouchEvent) => {
      if (isPopupOrInnerScrollActive(event.target)) return;
      if (touchStartYRef.current === null) return;
      const endY = event.changedTouches[0]?.clientY ?? touchStartYRef.current;
      const deltaY = touchStartYRef.current - endY;
      touchStartYRef.current = null;

      if (Math.abs(deltaY) < 52) return;
      if (!canStep(deltaY)) return;
      if (Date.now() < lockUntilRef.current) return;

      if (deltaY > 0 && chapter < TOTAL_CHAPTERS - 1) {
        navigateToChapter(chapter + 1);
      } else if (deltaY < 0 && chapter > 0) {
        navigateToChapter(chapter - 1);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (document.querySelector('[data-popup-open="true"]')) return;
      const target = event.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      if (Date.now() < lockUntilRef.current) return;

      if (
        (event.key === 'ArrowDown' || event.key === 'PageDown' || event.key === 'ArrowRight') &&
        chapter < TOTAL_CHAPTERS - 1
      ) {
        if (event.key === 'ArrowDown' && !canStep(1)) return;
        event.preventDefault();
        navigateToChapter(chapter + 1);
      } else if (
        (event.key === 'ArrowUp' || event.key === 'PageUp' || event.key === 'ArrowLeft') &&
        chapter > 0
      ) {
        if (event.key === 'ArrowUp' && !canStep(-1)) return;
        event.preventDefault();
        navigateToChapter(chapter - 1);
      }
    };

    viewport.addEventListener('wheel', handleWheel, {passive: false});
    viewport.addEventListener('touchstart', handleTouchStart, {passive: true});
    viewport.addEventListener('touchend', handleTouchEnd, {passive: true});
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      viewport.removeEventListener('wheel', handleWheel);
      viewport.removeEventListener('touchstart', handleTouchStart);
      viewport.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [chapter, navigateToChapter]);

  const renderChapter = () => {
    switch (chapter) {
      case 0:
        return (
          <Chapter0Prologue
            data={copy.chapter0}
            onStartStory={() => navigateToChapter(1)}
            onJumpContact={() => navigateToChapter(5)}
          />
        );
      case 1:
        return <Chapter1Beginning data={copy.chapter1} />;
      case 2:
        return (
          <ChapterProjectsHub
            lang={lang}
            c11Sport={copy.chapter2}
            cMebi={copy.chapter3}
            cSoarig={copy.chapter4}
          />
        );
      case 3:
        return <Chapter5AIWorkflow data={copy.chapter5} />;
      case 4:
        return <Chapter6Toolkit data={copy.chapter6} />;
      case 5:
        return (
          <Chapter7NextChapter
            data={copy.chapter7}
            onReplay={() => navigateToChapter(0)}
          />
        );
      default:
        return null;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <Theme theme={themes[defaultThemeSlug]} mode={themeMode}>
        <Theme theme={portfolioTheme} mode={themeMode}>
          <StoryShell
            copy={copy}
            lang={lang}
            onLangChange={setLang}
            themeMode={themeMode}
            onThemeToggle={() => setThemeMode((prev) => (prev === 'dark' ? 'light' : 'dark'))}
            currentChapter={chapter}
            totalChapters={TOTAL_CHAPTERS}
            onSelectChapter={navigateToChapter}
            viewportRef={viewportRef}>
            <SectionDeckTransition
              chapterKey={chapter}
              direction={direction}
              chapterMeta={copy.chaptersMeta[chapter]}
              isCurtainActive={isCurtainActive}>
              {renderChapter()}
            </SectionDeckTransition>
          </StoryShell>
        </Theme>
      </Theme>
    </MotionConfig>
  );
}

export default App;
