export default function Subheader({ count, dict }) {
  const subheader = dict.subheader;
  const paginationText = subheader.pagination.replace('{count}', count || '0');

  return (
    <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-5 sm:px-7 sm:py-6">
      <div className="min-w-0">
        <div className="flex items-baseline gap-2.5">
          <h1 className="font-display text-[28px] leading-tight sm:text-[32px]">
            {subheader.title}
          </h1>
          <span className="text-[12px] text-muted-foreground">
            {count} {subheader.messages}
          </span>
        </div>
        <p className="mt-1 text-[12px] text-muted-foreground">
          {subheader.tagline}
        </p>
      </div>

      <div className="hidden items-center gap-2 text-[12px] text-muted-foreground sm:flex">
        <span>{paginationText}</span>
        <button
          type="button"
          className="inline-flex size-8 items-center justify-center rounded-md hover:bg-accent text-foreground transition-colors"
          aria-label={subheader.newer}
        >
          <img src="/icons/chevron-left.svg" alt="Newer" className="size-4" />
        </button>
        <button
          type="button"
          className="inline-flex size-8 items-center justify-center rounded-md hover:bg-accent text-foreground transition-colors"
          aria-label={subheader.older}
        >
          <img src="/icons/chevron-right.svg" alt="Older" className="size-4" />
        </button>
      </div>
    </div>
  );
}

