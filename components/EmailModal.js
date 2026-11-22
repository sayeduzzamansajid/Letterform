'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function EmailModal({ email, lang, dict }) {
  const router = useRouter();
  const detail = dict.detail;

  const handleClose = () => {
    router.back();
  };

  // Close modal on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const avatarSrc = email.avatar
    ? email.avatar.startsWith('/')
      ? email.avatar
      : `/${email.avatar}`
    : null;

  return (
    <>
      {/* Backdrop Overlay */}
      <div
        onClick={handleClose}
        className="fixed inset-0 z-50 bg-black/80 cursor-default"
        aria-label="Close modal overlay"
      />

      {/* Modal Content Dialog (Centered) */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
        className="fixed left-1/2 top-1/2 z-50 flex max-h-[92vh] w-[calc(100%-24px)] max-w-[720px] -translate-x-1/2 -translate-y-1/2 flex-col gap-0 overflow-hidden rounded-lg border border-border bg-card p-0 shadow-lg"
      >
        {/* Modal Top Bar */}
        <div className="flex h-14 shrink-0 items-center justify-between border-b border-border px-4 sm:px-6">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleClose}
              className="inline-flex size-8 items-center justify-center rounded-md hover:bg-muted text-foreground transition-colors"
              aria-label={detail.backAria}
            >
              <img src="/icons/arrow-left.svg" alt="Back" className="size-4" />
            </button>
            <span className="ml-1 text-[12px] text-muted-foreground">
              {detail.backToInbox}
            </span>
          </div>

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
            <button
              type="button"
              onClick={handleClose}
              className="inline-flex size-8 items-center justify-center rounded-md hover:bg-muted text-foreground transition-colors ml-1"
              aria-label={detail.closeDialog}
            >
              <img src="/icons/x.svg" alt="Close dialog" className="size-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Message Content */}
        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-6 sm:px-10 sm:py-8">
          <h2
            id="dialog-title"
            className="font-display text-[25px] font-normal leading-snug text-foreground sm:text-[30px]"
          >
            {email.subject}
          </h2>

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

          {/* Body Text & Attachment */}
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
        </div>

        {/* Modal Bottom Actions */}
        <div className="flex shrink-0 items-center gap-2 border-t border-border px-5 py-4 sm:px-10">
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
    </>
  );
}

