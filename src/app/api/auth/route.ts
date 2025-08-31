import { getGoogleApiInstance } from "@/helper.ts/googleApi";
import { NextRequest, NextResponse } from "next/server";





export async function GET(request: NextRequest) { 
    const oauthClient = getGoogleApiInstance()
    const scopes = [
        "https://mail.google.com/"
    ];

    const url = oauthClient.generateAuthUrl({
        scope: scopes
    });

    return new Response(url, {
        status: 200,
    });
}