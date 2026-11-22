import Link from 'next/link';
import { headers } from 'next/headers';

export default async function EmailNotFound() {
  const headerList = await headers();
  let emailId = headerList.get('x-email-id');
  const pathname = headerList.get('x-pathname') || '';

  if (!emailId && pathname) {
    const match = pathname.match(/\/emails\/([^/?#]+)/);
    if (match) emailId = match[1];
  }

  if (!emailId) {
    const referer = headerList.get('referer') || '';
    const match = referer.match(/\/emails\/([^/?#]+)/);
    if (match) emailId = match[1];
  }

  if (!emailId) emailId = 'unknown';

  const lang = pathname.startsWith('/bn') ? 'bn' : 'en';

  return (
    <section className="flex min-w-0 flex-1 flex-col items-center justify-center p-8 text-center">
      <div className="max-w-md space-y-4">
        <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
          <img src="/icons/circle-help.svg" alt="" className="size-6" />
        </div>
        <h1 className="font-display text-2xl font-normal text-foreground sm:text-3xl">
          {`This email with ${emailId} id was not found!`}
        </h1>
        <p className="text-sm text-muted-foreground">
          The message you are looking for may have been deleted or the link is incorrect.
        </p>
        <div className="pt-2">
          <Link
            href={`/${lang}`}
            className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Back to Inbox
          </Link>
        </div>
      </div>
    </section>
  );
}
