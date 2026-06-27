// import NextAuth from "next-auth";
// import type { NextRequest } from "next/server";
// import { authConfig } from "@/lib/auth.config";

// const { auth } = NextAuth(authConfig);

// export function proxy(request: NextRequest) {
//   return auth(request);
// }

// export const config = {
//   matcher: ["/dashboard/:path*", "/kyc/:path*", "/loans/:path*", "/admin/:path*"],
// };

export { auth as proxy } from "@/lib/auth";

export const config = {
  matcher: ["/dashboard/:path*", "/kyc/:path*", "/loans/:path*", "/admin/:path*"],
};