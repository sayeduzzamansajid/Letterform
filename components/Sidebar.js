import Link from 'next/link';

export default function Sidebar({ lang, dict }) {
  const sidebar = dict.sidebar;

  return (
    <aside className="fixed inset-y-0 left-0 z-30 flex w-[264px] shrink-0 -translate-x-full flex-col border-r border-border bg-sidebar px-5 transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:self-start lg:translate-x-0 lg:overflow-y-auto mt-4">
      {/* Logo & Mobile Close */}
      <div className="flex h-[76px] items-center justify-between border-b border-border">
        <Link href={`/${lang}`} className="flex items-center gap-2.5" aria-label="Letterform home">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <img src="/icons/mail-white.svg" alt="Letterform Mail Logo" className="size-[17px]" />
          </span>
          <span className="font-display text-[22px] leading-none">{dict.brand}</span>
        </Link>
        <button
          type="button"
          className="inline-flex size-9 items-center justify-center rounded-md hover:bg-accent text-foreground lg:hidden"
          aria-label={sidebar.closeNav}
        >
          <img src="/icons/x.svg" alt="Close" className="size-4" />
        </button>
      </div>

      {/* Compose Button */}
      <div className="pb-5 pt-5">
        <button
          type="button"
          className="inline-flex h-11 w-full items-center justify-start gap-3 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground shadow-none transition-colors hover:bg-primary/90"
        >
          <img src="/icons/pen-line-white.svg" alt="" className="size-4" />
          <span>{sidebar.compose}</span>
          <span className="ml-auto text-primary-foreground/70">{sidebar.composeShortcut}</span>
        </button>
      </div>

      {/* Navigation Folders */}
      <nav aria-label="Mail folders" className="space-y-1">
        <Link
          href={`/${lang}`}
          className="flex h-10 w-full items-center gap-3 rounded-md bg-accent px-3 text-left text-[13px] font-semibold text-accent-foreground transition-colors"
        >
          <img src="/icons/inbox.svg" alt="" className="size-[17px]" />
          <span>{sidebar.inbox}</span>
          <span className="ml-auto text-[11px] font-normal tabular-nums text-muted-foreground">
            2,481
          </span>
        </Link>
        <Link
          href={`/${lang}`}
          className="flex h-10 w-full items-center gap-3 rounded-md px-3 text-left text-[13px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <img src="/icons/star.svg" alt="" className="size-[17px]" />
          <span>{sidebar.starred}</span>
        </Link>
        <Link
          href={`/${lang}`}
          className="flex h-10 w-full items-center gap-3 rounded-md px-3 text-left text-[13px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <img src="/icons/calendar-days.svg" alt="" className="size-[17px]" />
          <span>{sidebar.snoozed}</span>
        </Link>
        <Link
          href={`/${lang}`}
          className="flex h-10 w-full items-center gap-3 rounded-md px-3 text-left text-[13px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <img src="/icons/send.svg" alt="" className="size-[17px]" />
          <span>{sidebar.sent}</span>
        </Link>
        <Link
          href={`/${lang}`}
          className="flex h-10 w-full items-center gap-3 rounded-md px-3 text-left text-[13px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <img src="/icons/pen-line.svg" alt="" className="size-[17px]" />
          <span>{sidebar.drafts}</span>
          <span className="ml-auto text-[11px] font-normal tabular-nums text-muted-foreground">3</span>
        </Link>
        <Link
          href={`/${lang}`}
          className="flex h-10 w-full items-center gap-3 rounded-md px-3 text-left text-[13px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <img src="/icons/mail.svg" alt="" className="size-[17px]" />
          <span>{sidebar.allMail}</span>
        </Link>
        <Link
          href={`/${lang}`}
          className="flex h-10 w-full items-center gap-3 rounded-md px-3 text-left text-[13px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <img src="/icons/circle-help.svg" alt="" className="size-[17px]" />
          <span>{sidebar.spam}</span>
        </Link>
        <Link
          href={`/${lang}`}
          className="flex h-10 w-full items-center gap-3 rounded-md px-3 text-left text-[13px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <img src="/icons/trash-2.svg" alt="" className="size-[17px]" />
          <span>{sidebar.trash}</span>
        </Link>
      </nav>

      {/* Labels Section */}
      <div className="mt-8">
        <div className="mb-2 flex items-center justify-between px-3">
          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            {sidebar.yourLabels}
          </span>
          <button
            type="button"
            className="inline-flex size-7 items-center justify-center rounded-md hover:bg-accent text-muted-foreground transition-colors"
            aria-label="Label options"
          >
            <img src="/icons/ellipsis.svg" alt="Options" className="size-4" />
          </button>
        </div>
        <div className="space-y-1">
          <Link
            href={`/${lang}`}
            className="flex h-9 w-full items-center gap-3 rounded-md px-3 text-[13px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <span className="size-2.5 rounded-[3px] bg-avatar-rose"></span>
            <span>{sidebar.personal}</span>
          </Link>
          <Link
            href={`/${lang}`}
            className="flex h-9 w-full items-center gap-3 rounded-md px-3 text-[13px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <span className="size-2.5 rounded-[3px] bg-avatar-sky"></span>
            <span>{sidebar.work}</span>
          </Link>
          <Link
            href={`/${lang}`}
            className="flex h-9 w-full items-center gap-3 rounded-md px-3 text-[13px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <span className="size-2.5 rounded-[3px] bg-avatar-gold"></span>
            <span>{sidebar.travel}</span>
          </Link>
          <Link
            href={`/${lang}`}
            className="flex h-9 w-full items-center gap-3 rounded-md px-3 text-[13px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <span className="size-2.5 rounded-[3px] bg-avatar-mint"></span>
            <span>{sidebar.family}</span>
          </Link>
        </div>
      </div>

      {/* User Footer */}
      <div className="mt-auto border-t border-border py-4">
        <div className="flex w-full items-center gap-3 rounded-md px-2 py-2 text-left hover:bg-muted cursor-pointer transition-colors">
          <img
            src="/avatar/uifaces-cartoon-avatar.jpg"
            alt={sidebar.userName}
            className="size-9 shrink-0 rounded-full object-cover border border-border"
          />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[13px] font-medium">{sidebar.userName}</span>
            <span className="block truncate text-[11px] text-muted-foreground">
              {sidebar.userRole}
            </span>
          </span>
          <img src="/icons/settings-2.svg" alt="Settings" className="size-4" />
        </div>
      </div>
    </aside>
  );
}

