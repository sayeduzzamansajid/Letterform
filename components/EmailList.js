import EmailListItem from './EmailListItem';

export default function EmailList({ emails, lang, dict }) {
  return (
    <div className="min-h-0 flex-1 overflow-y-auto">
      <div className="divide-y divide-border/80">
        {emails.map((email) => (
          <EmailListItem key={email.id} email={email} lang={lang} dict={dict} />
        ))}
      </div>
    </div>
  );
}

