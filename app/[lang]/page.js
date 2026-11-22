import Topbar from '@/components/Topbar';
import Subheader from '@/components/Subheader';
import EmailList from '@/components/EmailList';
import Footer from '@/components/Footer';
import { getEmails } from '@/lib/emails';
import { getDictionary } from '@/dictionaries';

export default async function InboxPage({ params }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  // Dynamically import emails
  const emails = await getEmails();

  return (
    <section id="inbox" className="flex min-w-0 flex-1 flex-col">
      <Topbar lang={lang} dict={dict} />
      <Subheader count={emails.length} dict={dict} />
      <EmailList emails={emails} lang={lang} dict={dict} />
      <Footer dict={dict} />
    </section>
  );
}

