import Link from 'next/link';

export default function EmailDetailView({ email, lang, dict }) {
  const detail = dict.detail;
  const avatarSrc = email.avatar
    ? email.avatar.startsWith('/')
      ? email.avatar
      : `/${email.avatar}`
    : null;

  return (
    <div className="flex min-w-0 flex-1 flex-col">
      {/* Top Navigation / Action Bar */}
      <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center justify-between border-b border-border bg-card px-4 sm:px-7">
        {/* Left: Back Button & Breadcrumbs */}
        <div className="flex items-center gap-2">
          <Link
            href={`/${lang}`}
            className="inline-flex size-8 items-center justify-center rounded-md hover:bg-muted text-foreground transition-colors"
            aria-label={detail.backAria}
          >
            <img src="/icons/arrow-left.svg" alt="Back" className="size-4" />
          </Link>
          <Link
            href={`/${lang}`}
            className="text-[13px] font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            {detail.backToInbox}
          </Link>
        </div>

        {/* Right: Action Buttons */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            className="inline-flex size-8 items-center justify-center rounded-md hover:bg-muted text-foreground transition-colors"
            aria-label={detail.archive}
          >
            <img src="/icons/archive.svg" alt="Archive" className="size-4" />
          </button>
          <button
            type="button"
            className={`inline-flex size-8 items-center justify-center rounded-md hover:bg-muted transition-colors ${
              email.starred ? 'text-avatar-gold-foreground' : 'text-foreground'
            }`}
            aria-label={email.starred ? detail.unstar : detail.star}
          >
            <img
              src={email.starred ? '/icons/star-gold.svg' : '/icons/star.svg'}
              alt={email.starred ? 'Starred' : 'Star'}
              className="size-4"
            />
          </button>
          <button
            type="button"
            className="inline-flex size-8 items-center justify-center rounded-md hover:bg-muted text-foreground transition-colors"
            aria-label={detail.moreActions}
          >
            <img src="/icons/ellipsis.svg" alt="More actions" className="size-[17px]" />
          </button>
        </div>
      </header>

      {/* Scrollable Email Detail Content */}
      <div className="min-h-0 flex-1 overflow-y-auto px-5 py-6 sm:px-12 sm:py-8 lg:px-16">
        <div className="mx-auto max-w-[800px]">
          {/* Email Subject */}
          <h1 className="font-display text-[26px] font-normal leading-snug text-foreground sm:text-[32px]">
            {email.subject}
          </h1>

          {/* Sender Details */}
          <div className="mt-6 flex items-start gap-3">
            {avatarSrc ? (
              <img
                src={avatarSrc}
                alt={email.name}
                className="size-10 shrink-0 rounded-full object-cover"
              />
            ) : (
              <span
                className={`relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-avatar-${
                  email.color || 'sky'
                } text-avatar-${email.color || 'sky'}-foreground text-[12px] font-semibold`}
              >
                {email.initials}
              </span>
            )}
            <div className="min-w-0 flex-1 pt-0.5">
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                <p className="text-[13px] font-semibold text-foreground">{email.name}</p>
                <time className="text-[11px] text-muted-foreground">
                  {email.date} at {email.time}
                </time>
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-x-1 text-[11px] text-muted-foreground">
                <span>{email.email}</span>
                <span>{detail.toMe}</span>
                <img src="/icons/chevron-down.svg" alt="" className="size-[13px]" />
              </div>
            </div>
          </div>

          {/* Email Body Paragraphs & Attachment */}
          <div className="ml-[52px] mt-6 space-y-4 text-[14px] leading-[1.8] text-foreground/90 sm:mt-7">
            {Array.isArray(email.body) ? (
              email.body.map((paragraph, index) => <p key={index}>{paragraph}</p>)
            ) : (
              <p>{email.body}</p>
            )}

            {/* Attachment Figure */}
            {email.attachment && (
              <figure className="mt-6 overflow-hidden rounded-md border border-border">
                <img
                  src={
                    email.attachment.file.startsWith('/')
                      ? email.attachment.file
                      : `/${email.attachment.file}`
                  }
                  alt={email.attachment.alt || email.attachment.name}
                  loading="lazy"
                  width="992"
                  height="672"
                  className="aspect-[3/2] w-full object-cover"
                />
                <figcaption className="flex items-center gap-2 bg-muted/60 px-3 py-2 text-[11px] text-muted-foreground">
                  <img src="/icons/paperclip.svg" alt="" className="size-[13px]" />
                  <span>
                    {email.attachment.name} · {email.attachment.type}
                  </span>
                </figcaption>
              </figure>
            )}
          </div>

          {/* Action Buttons (Reply / Forward) */}
          <div className="ml-[52px] mt-8 flex items-center gap-3 border-t border-border pt-6">
            <button
              type="button"
              className="inline-flex h-9 items-center gap-2 rounded-md border border-input bg-card px-4 text-sm font-medium text-foreground shadow-none transition-colors hover:bg-muted"
            >
              <img src="/icons/arrow-left-right.svg" alt="" className="size-[15px]" />
              <span>{detail.reply}</span>
            </button>
            <button
              type="button"
              className="inline-flex h-9 items-center gap-2 rounded-md border border-input bg-card px-4 text-sm font-medium text-foreground shadow-none transition-colors hover:bg-muted"
            >
              <img src="/icons/arrow-right-left.svg" alt="" className="size-[15px]" />
              <span>{detail.forward}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

