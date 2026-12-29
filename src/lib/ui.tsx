import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Theme =
  | 'light'
  | 'pink'
  | 'sepia'
  | 'dark'
  | 'amoled';
export type ReadFont = 'serif' | 'sans';
export type Accent = 'pink' | 'amber';

interface UiCtx {
  theme: Theme;
  setTheme: (t: Theme) => void;

  accent: Accent;
  setAccent: (a: Accent) => void;

  readFont: ReadFont;
  setReadFont: (f: ReadFont) => void;

  
}

const UiContext = createContext<UiCtx>({
  theme: 'light',
  setTheme: () => {},

  accent: 'pink',
  setAccent: () => {},

  readFont: 'serif',
  setReadFont: () => {},

});

function load<T extends string>(key: string, fallback: T, valid: string[]): T {
  const v = localStorage.getItem(key);
  return v && valid.includes(v) ? (v as T) : fallback;
}

export function UiProvider({ children }: { children: ReactNode }) {
 const [theme, setTheme] = useState<Theme>(() =>
  load(
    'rb_theme',
    'light',
    ['light', 'pink', 'sepia', 'dark', 'amoled']
  )
);
  const [accent, setAccent] = useState<Accent>(() => load('rb_accent', 'pink', ['pink', 'amber']));
  const [readFont, setReadFont] = useState<ReadFont>(() => load('rb_font', 'serif', ['serif', 'sans']));

 useEffect(() => {
  document.documentElement.classList.toggle(
    'dark',
    theme === 'dark' || theme === 'amoled'
  );

  document.documentElement.dataset.theme = theme;
  document.documentElement.dataset.accent = accent;
  document.documentElement.dataset.font = readFont;

  localStorage.setItem('rb_theme', theme);
  localStorage.setItem('rb_accent', accent);
  localStorage.setItem('rb_font', readFont);
}, [theme, accent, readFont]);

  return (
   <UiContext.Provider
  value={{
    theme,
    setTheme,

    accent,
    setAccent,

    readFont,
    setReadFont,

  }}
>
      {children}
    </UiContext.Provider>
  );
}

export function useUi() {
  return useContext(UiContext);
}
