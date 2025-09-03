import { getGoogleApiInstance } from "@/helper/googleApi";
import { prisma } from "@/helper/prismaClient";
import { decodeToken } from "@/helper/token";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {

  try {
    const oauthClient = getGoogleApiInstance();
    const authCode = request.nextUrl.searchParams.get("code");
    const cookieStore = await cookies();
    const Authtoken = cookieStore.get("token")?.value;


    if(!Authtoken) {
        return NextResponse.json({
            status : 400,
            error : "Auth Token not available"
        }, {
            status : 400
        })
    }

    console.log("AuthToken:", Authtoken)
    if (!authCode) {
      return new Response("Bad Request: Missing authorization code", { status: 400 });
    }

    
    
    const {tokens} = await oauthClient.getToken(authCode)
    console.log("tokens:",tokens)    
    if (!tokens.access_token) {
        return new Response("Failed to get access token", { status: 500 });
    }
    
    const {email} = decodeToken(Authtoken);
    const user = await prisma.user.findUnique({
        where : {
            email
        }
    })
    await prisma.integration.create({
      data: {
        provider: "GMAIL",
        connection: "DISCONNECTED",
        user: { connect: { id: user?.id } },
        token: {
          create: {
            token: tokens.access_token,
            refreshToken: tokens.refresh_token ?? null,
          },
        },
      },
      include: {
        token: true,
      },
    });
    const origin = process.env.NEXT_PUBLIC_APP_URL || request.nextUrl.origin;
    const successUrl = new URL("/integrations/success", origin).toString();
    return NextResponse.redirect(successUrl)
  } catch (err) {
    console.error("Error creating GMAIL integration:", (err as any).response), "cause", (err as any).cause;
    const errorUrl   = new URL("/integrations/error", origin).toString();    
    console.log(errorUrl)
    return NextResponse.redirect(errorUrl)

  }
}
