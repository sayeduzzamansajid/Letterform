export default function Footer({ dict }) {
  return (
    <footer className="flex items-center justify-between border-t border-border px-4 py-3.5 text-[11px] text-muted-foreground sm:px-7">
      <span>{dict.footer.storage}</span>
      <span className="hidden sm:inline">{dict.footer.lastSynced}</span>
    </footer>
  );
}

