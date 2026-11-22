'use client';

import { usePathname, useRouter } from 'next/navigation';

export default function ModalEmailNotFound() {
  const pathname = usePathname();
  const router = useRouter();
  const segments = pathname.split('/').filter(Boolean);
  const emailId = segments[segments.length - 1] || 'unknown';

  return (
    <>
      <div
        onClick={() => router.back()}
        className="fixed inset-0 z-50 bg-black/80 cursor-default"
      />
      <div
        role="dialog"
        aria-modal="true"
        className="fixed left-1/2 top-1/2 z-50 flex max-h-[92vh] w-[calc(100%-24px)] max-w-[500px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-lg border border-border bg-card p-8 text-center shadow-lg"
      >
        <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
          <img src="/icons/circle-help.svg" alt="" className="size-6" />
        </div>
        <h2 className="font-display text-2xl font-normal text-foreground">
          This email with {emailId} id was not found!
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The requested email could not be located.
        </p>
        <button
          type="button"
          onClick={() => router.back()}
          className="mt-6 inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          Close
        </button>
      </div>
    </>
  );
}

