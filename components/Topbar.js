import LanguageSwitcher from './LanguageSwitcher';

export default function Topbar({ lang, dict }) {
  return (
    <header className="sticky top-0 z-20 flex min-h-[76px] items-center gap-3 border-b border-border bg-card px-4 sm:px-7 mt-1">
      <button
        type="button"
        className="inline-flex size-9 shrink-0 items-center justify-center rounded-md hover:bg-accent text-foreground lg:hidden"
        aria-label={dict.topbar.openNav}
      >
        <img src="/icons/menu.svg" alt="Menu" className="size-5" />
      </button>

      <label className="relative min-w-0 flex-1">
        <img
          src="/icons/search.svg"
          alt=""
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-[17px]"
        />
        <input
          type="text"
          placeholder={dict.topbar.searchPlaceholder}
          aria-label={dict.topbar.searchPlaceholder}
          className="flex h-10 w-full rounded-md border border-transparent bg-muted/70 pl-10 pr-3 text-sm shadow-none placeholder:text-muted-foreground/80 focus-visible:border-border focus-visible:bg-card focus-visible:outline-none"
        />
      </label>

      {/* Language Switcher */}
      <LanguageSwitcher lang={lang} dict={dict} />

      <button
        type="button"
        className="hidden h-10 shrink-0 items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground shadow-none transition-colors hover:bg-primary/90 sm:inline-flex"
      >
        <img src="/icons/pen-line-white.svg" alt="" className="size-[15px]" />
        <span>{dict.topbar.compose}</span>
      </button>

      <button
        type="button"
        className="inline-flex size-10 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground shadow-none sm:hidden"
        aria-label={dict.topbar.compose}
      >
        <img src="/icons/pen-line-white.svg" alt="" className="size-[17px]" />
      </button>
    </header>
  );
}

