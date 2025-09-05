import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";



export async function middleware(req: NextRequest) {
   

  const {pathname} = req.nextUrl;
  const token = (await cookies()).get("token")?.value;
  if (!token) {
    if (pathname === "/signin" || pathname === "/signup") {
        return NextResponse.next();
    }
    return NextResponse.redirect(new URL("/signin", req.url));
  }

  try {
    jwt.verify(token, process.env.JWT_SECRET!);
    if (pathname === "/signin" || pathname === "/signup") {
        return NextResponse.redirect(new URL("/dashboard", req.url));
    }
    return NextResponse.next();
  } catch (err) {
    return NextResponse.redirect(new URL("/signin", req.url));
  }
}


// This matcher ensures middleware only runs on pages, not static assets
export const config = {
    runtime : "nodejs",
    matcher: [

    '/((?!_next/static|_next/image|favicon.ico|api/auth|.*|api/integration/google/webhook|\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js)$).*)',
],
}