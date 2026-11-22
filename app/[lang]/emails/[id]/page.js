import { getEmailById } from '@/lib/emails';
import { getDictionary } from '@/dictionaries';
import EmailDetailView from '@/components/EmailDetailView';
import Footer from '@/components/Footer';
import { notFound } from 'next/navigation';

export default async function EmailDetailPage({ params }) {
  const { lang, id } = await params;
  const dict = await getDictionary(lang);
  const email = await getEmailById(id);

  if (!email) {
    notFound();
  }

  return (
    <section className="flex min-w-0 flex-1 flex-col">
      <EmailDetailView email={email} lang={lang} dict={dict} />
      <Footer dict={dict} />
    </section>
  );
}

