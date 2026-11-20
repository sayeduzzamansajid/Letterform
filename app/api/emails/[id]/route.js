import { NextResponse } from 'next/server';
import {
  getEmailByIdFromStore,
  updateEmailInStore,
  deleteEmailFromStore,
} from '@/data/emails-store';

export async function GET(request, { params }) {
  const { id } = await params;
  const email = getEmailByIdFromStore(id);

  if (!email) {
    return NextResponse.json(
      { error: `Email with id ${id} not found` },
      { status: 404 }
    );
  }

  return NextResponse.json(email, { status: 200 });
}

export async function PATCH(request, { params }) {
  const { id } = await params;

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const keys = Object.keys(body);
  if (keys.length === 0) {
    return NextResponse.json(
      { error: "At least one of 'subject' or 'body' must be provided." },
      { status: 400 }
    );
  }

  const allowedFields = ['subject', 'body'];
  const hasInvalidFields = keys.some((k) => !allowedFields.includes(k));

  if (hasInvalidFields) {
    return NextResponse.json(
      { error: "Only 'subject' and 'body' can be updated. Other properties are not allowed." },
      { status: 400 }
    );
  }

  const existingEmail = getEmailByIdFromStore(id);
  if (!existingEmail) {
    return NextResponse.json(
      { error: `Email with id ${id} not found` },
      { status: 404 }
    );
  }

  const updated = updateEmailInStore(id, body);
  return NextResponse.json(updated, { status: 200 });
}

export async function DELETE(request, { params }) {
  const { id } = await params;
  const existingEmail = getEmailByIdFromStore(id);

  if (!existingEmail) {
    return NextResponse.json(
      { error: `Email with id ${id} not found` },
      { status: 404 }
    );
  }

  const deleted = deleteEmailFromStore(id);
  return NextResponse.json(
    { message: "Email deleted successfully", email: deleted },
    { status: 200 }
  );
}

