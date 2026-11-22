'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function NotFound() {
  const pathname = usePathname();
  const lang = pathname.startsWith('/bn') ? 'bn' : 'en';

  return (
    <section className="flex min-w-0 flex-1 flex-col items-center justify-center p-8 text-center">
      <div className="max-w-md space-y-4">
        <h1 className="font-display text-4xl font-normal text-foreground">404</h1>
        <h2 className="font-display text-2xl font-normal text-foreground">
          {lang === 'bn' ? 'পৃষ্ঠা পাওয়া যায়নি' : 'Page Not Found'}
        </h2>
        <p className="text-sm text-muted-foreground">
          {lang === 'bn'
            ? 'আপনি যে পৃষ্ঠাটি খুঁজছেন তা বিদ্যমান নেই বা সরিয়ে নেওয়া হয়েছে।'
            : 'The page you are looking for does not exist or has been moved.'}
        </p>
        <div className="pt-2">
          <Link
            href={`/${lang}`}
            className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {lang === 'bn' ? 'ইনবক্সে ফিরে যান' : 'Back to Inbox'}
          </Link>
        </div>
      </div>
    </section>
  );
}

