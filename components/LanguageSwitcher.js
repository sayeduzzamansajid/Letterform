'use client';

import { usePathname, useRouter } from 'next/navigation';

export default function LanguageSwitcher({ lang, dict }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLanguageChange = (newLang) => {
    if (newLang === lang) return;

    // Replace the language segment in current URL
    let newPath = pathname;
    if (pathname.startsWith('/en')) {
      newPath = pathname.replace('/en', `/${newLang}`);
    } else if (pathname.startsWith('/bn')) {
      newPath = pathname.replace('/bn', `/${newLang}`);
    } else {
      newPath = `/${newLang}${pathname}`;
    }

    router.push(newPath);
  };

  return (
    <div className="flex items-center gap-1 rounded-md border border-border bg-muted/50 p-1 text-xs">
      <button
        type="button"
        onClick={() => handleLanguageChange('en')}
        className={`px-2 py-1 rounded font-medium transition-colors ${
          lang === 'en'
            ? 'bg-card text-foreground shadow-xs font-semibold'
            : 'text-muted-foreground hover:text-foreground'
        }`}
        aria-label="Switch to English"
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => handleLanguageChange('bn')}
        className={`px-2 py-1 rounded font-medium transition-colors ${
          lang === 'bn'
            ? 'bg-card text-foreground shadow-xs font-semibold'
            : 'text-muted-foreground hover:text-foreground'
        }`}
        aria-label="Switch to Bangla"
      >
        বাং
      </button>
    </div>
  );
}

