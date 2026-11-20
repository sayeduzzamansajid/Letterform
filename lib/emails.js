export async function getEmails() {
  const data = await import('@/data/emails.json');
  return data.default;
}

export async function getEmailById(id) {
  const emails = await getEmails();
  return emails.find((email) => email.id.toString() === id.toString()) || null;
}

