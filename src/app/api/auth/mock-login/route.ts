import { NextResponse } from 'next/server';

export async function POST() {
  // Set a mock JSESSIONID cookie so the middleware allows access
  const response = NextResponse.json({ success: true });
  response.cookies.set('JSESSIONID', 'mock-session-id-for-slice-1', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
  });
  
  return response;
}
