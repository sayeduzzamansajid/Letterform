'use client';

import Link from 'next/link';
import './globals.css';

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground antialiased flex items-center justify-center p-8">
        <div className="max-w-md text-center space-y-4">
          <h1 className="font-display text-4xl font-normal text-foreground">404</h1>
          <h2 className="font-display text-2xl font-normal text-foreground">
            Page Not Found
          </h2>
          <p className="text-sm text-muted-foreground">
            The page you are looking for does not exist or has been moved.
          </p>
          <div className="pt-2">
            <Link
              href="/"
              className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Back to Inbox
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}

