import nextAuthMiddleware from 'next-auth/middleware';

export default function proxy(...args: Parameters<typeof nextAuthMiddleware>) {
  return nextAuthMiddleware(...args);
}

export const config = {
  matcher: [
    '/issues/new',
    '/issues/edit/:id+',
  ]
}