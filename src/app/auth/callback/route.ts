import { NextResponse, type NextRequest } from "next/server";

/**
 * /auth/callback: the address the site package uses for links in account emails.
 * The site's own handler is /auth/confirm (it verifies the one-time token, starts the
 * session and handles password recovery), so this forwards there with every parameter,
 * and either address can be set as a redirect URL in Supabase.
 */
export function GET(request: NextRequest) {
  const url = new URL(request.url);
  const target = new URL("/auth/confirm", url.origin);
  target.search = url.search;
  const response = NextResponse.redirect(target);
  // Keep the one-time token out of the Referer header of the next page.
  response.headers.set("Referrer-Policy", "no-referrer");
  return response;
}
