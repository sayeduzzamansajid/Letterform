import Link from 'next/link';

export default function EmailListItem({ email, lang, dict }) {
  const emailHref = `/${lang}/emails/${email.id}`;

  return (
    <Link
      href={emailHref}
      className={`group flex min-h-[80px] cursor-pointer items-center gap-3 px-4 py-3 outline-none transition-colors hover:bg-muted/60 focus-visible:bg-muted/60 sm:gap-4 sm:px-7 ${
        email.unread ? 'bg-primary/[0.025]' : ''
      }`}
    >
      {/* Star Icon */}
      {email.starred ? (
        <span
          className="flex size-5 shrink-0 items-center justify-center rounded-sm text-avatar-gold-foreground transition-colors"
          aria-label={dict.detail.starred}
        >
          <img src="/icons/star-gold.svg" alt="Starred" className="size-[15px]" />
        </span>
      ) : (
        <span
          className="flex size-5 shrink-0 items-center justify-center rounded-sm text-muted-foreground/50 opacity-0 transition-colors group-hover:opacity-100 hover:text-avatar-gold-foreground"
          aria-label={dict.detail.star}
        >
          <img src="/icons/star.svg" alt="Star" className="size-[15px]" />
        </span>
      )}

      {/* Avatar / Initials */}
      {email.avatar ? (
        <img
          src={email.avatar.startsWith('/') ? email.avatar : `/${email.avatar}`}
          alt={email.name}
          className="size-9 shrink-0 rounded-full object-cover"
        />
      ) : (
        <span
          className={`relative flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-avatar-${
            email.color || 'sky'
          } text-avatar-${email.color || 'sky'}-foreground text-[11px] font-semibold`}
        >
          {email.initials}
        </span>
      )}

      {/* Content */}
      <div className="min-w-0 flex-1">
        <div className="flex min-w-0 items-center justify-between gap-3">
          <span
            className={`truncate text-[13px] ${
              email.unread ? 'font-semibold text-foreground' : 'font-medium text-foreground'
            }`}
          >
            {email.name}
          </span>
          <span
            className={`shrink-0 text-[11px] tabular-nums ${
              email.unread ? 'font-semibold text-foreground' : 'text-muted-foreground'
            }`}
          >
            {email.date}
          </span>
        </div>

        <div className="mt-1 flex min-w-0 items-baseline gap-1.5">
          <span
            className={`truncate text-[13px] ${
              email.unread ? 'font-semibold text-foreground' : 'font-medium text-foreground/90'
            }`}
          >
            {email.subject}
          </span>
          <span className="hidden min-w-0 truncate text-[12px] text-muted-foreground sm:inline">
            — {email.preview}
          </span>
        </div>

        <p className="mt-1 truncate text-[12px] text-muted-foreground sm:hidden">
          {email.preview}
        </p>
      </div>

      {/* Unread indicator */}
      {email.unread && (
        <span className="ml-0.5 size-2 shrink-0 rounded-full bg-primary" aria-label="Unread"></span>
      )}
    </Link>
  );
}

