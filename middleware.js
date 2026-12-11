import { timingSafeEqual } from 'node:crypto';

const EMAIL_DOMAIN = '@spaceforsquash.com';

// Only preview deployments (the develop branch and staging) ask for a sign-in.
// The password is the STAGING_PASSWORD environment variable in Vercel; while it
// is unset nobody can get in.
export default function middleware(request) {
  if (process.env.VERCEL_ENV !== 'preview') return;

  const expected = process.env.STAGING_PASSWORD;
  const header = request.headers.get('authorization') ?? '';

  if (expected && header.startsWith('Basic ')) {
    const decoded = Buffer.from(header.slice(6), 'base64').toString();
    const separator = decoded.indexOf(':');
    const email = decoded.slice(0, separator).toLowerCase();
    const password = Buffer.from(decoded.slice(separator + 1));
    const expectedBytes = Buffer.from(expected);

    if (
      email.length > EMAIL_DOMAIN.length &&
      email.endsWith(EMAIL_DOMAIN) &&
      password.length === expectedBytes.length &&
      timingSafeEqual(password, expectedBytes)
    ) {
      return;
    }
  }

  return new Response('Sign in with a Space for Squash email address.', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="Space for Squash staging"' },
  });
}
