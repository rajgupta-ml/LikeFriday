import { getGoogleApiInstance } from "@/helper.ts/googleApi";
import { NextRequest, NextResponse } from "next/server";
export async function GET(request : NextRequest, response : NextResponse) {
    const oauthClient = getGoogleApiInstance()
    const authCode = request.nextUrl.searchParams.get("code");
    if(!authCode) {
        return new Response("Bad Request: Missing authorization code", { status: 400 });
    }
    const token =  await oauthClient.getToken(authCode);
    return new Response("ok", {status : 200});
}