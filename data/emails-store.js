import initialEmails from './emails.json';

// In-memory store for backend API operations
let emails = JSON.parse(JSON.stringify(initialEmails));

export function getEmailsFromStore() {
  return emails;
}

export function getEmailByIdFromStore(id) {
  return emails.find((email) => email.id.toString() === id.toString()) || null;
}

export function updateEmailInStore(id, updates) {
  const index = emails.findIndex((email) => email.id.toString() === id.toString());
  if (index === -1) return null;

  emails[index] = {
    ...emails[index],
    ...updates,
  };
  return emails[index];
}

export function deleteEmailFromStore(id) {
  const index = emails.findIndex((email) => email.id.toString() === id.toString());
  if (index === -1) return null;

  const deleted = emails[index];
  emails.splice(index, 1);
  return deleted;
}

