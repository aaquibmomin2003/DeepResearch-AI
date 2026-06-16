// middleware.js
import NextAuth from "next-auth";
import authConfig from "./auth.config";

// Initialize NextAuth with the Edge-safe config
const { auth } = NextAuth(authConfig);

export default auth((req) => {
  const isLoggedIn = !!req.auth;
  const isTryingToAccessApp = req.nextUrl.pathname.startsWith("/app");

  if (isTryingToAccessApp && !isLoggedIn) {
    // Redirect unauthenticated users to the sign-in page
    return Response.redirect(new URL("/sign-in", req.nextUrl));
  }
});

export const config = {
  // Run middleware on everything except API routes, static files, and images
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};