import Sidebar from '@/components/Sidebar';
import { getDictionary } from '@/dictionaries';

export default async function LangLayout({ children, modal, params }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <html lang={lang}>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <main className="min-h-screen bg-background text-foreground">
          <div className="mx-auto flex min-h-screen max-w-[1600px] border-x border-border bg-card shadow-sm">
            <Sidebar lang={lang} dict={dict} />
            {children}
          </div>
          {modal}
        </main>
      </body>
    </html>
  );
}

