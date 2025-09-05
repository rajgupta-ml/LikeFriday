import { getEmailFromCookies } from "@/helper/cookies";
import { prisma } from "@/helper/prismaClient";
import { decodeToken } from "@/helper/token";
import { GoogleApisService } from "@/services/googleapi";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const userDetails = await getEmailFromCookies();

    if(!userDetails){
      return NextResponse.json({
        status : 401,
        error : "Unauthorized Access"
      },
      {
        status : 401,
      })
    }
    const oauthClient = GoogleApisService.googleApiInstance(userDetails.email);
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

   if (!authCode) {
      return new Response("Bad Request: Missing authorization code", { status: 400 });
    }

    
    
    const {tokens} = await oauthClient.getToken(authCode)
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
        providerEmail : "",
        connection: "DISCONNECTED",
        user: { connect: { id: user?.id } },
        token: {
          create: {
            token: tokens.access_token,
            refreshToken: tokens.refresh_token ?? null,
            scope : tokens.scope ?? null,
            expiry_date : tokens.expiry_date ?? null,
            id_token : tokens.id_token ?? null,
            token_type : tokens.token_type ?? null



          },
        },
      },
      include: {
        token: true,
      },
    });
    const origin = process.env.NEXT_PUBLIC_NGROK_URL || request.nextUrl.origin || process.env.NEXT_PUBLIC_APP_URL;
    const successUrl = new URL("/integrations/success", origin).toString();
    return NextResponse.redirect(successUrl)
  } catch (err) {
    console.log(err)
    const origin = process.env.NEXT_PUBLIC_NGROK_URL || request.nextUrl.origin || process.env.NEXT_PUBLIC_APP_URL;
    console.error("Error creating GMAIL integration:", (err as any).response), "cause", (err as any).cause;
    const errorUrl   = new URL("/integrations/error", origin).toString();    
    console.log(errorUrl)
    return NextResponse.redirect(errorUrl)

  }
}
