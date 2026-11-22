import { getEmailById } from '@/lib/emails';
import { getDictionary } from '@/dictionaries';
import EmailModal from '@/components/EmailModal';
import { notFound } from 'next/navigation';

export default async function InterceptedEmailPage({ params }) {
  const { lang, id } = await params;
  const dict = await getDictionary(lang);
  const email = await getEmailById(id);

  if (!email) {
    notFound();
  }

  return <EmailModal email={email} lang={lang} dict={dict} />;
}

