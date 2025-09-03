import { getGoogleApiInstance } from "@/helper/googleApi";
import { NextRequest} from "next/server";





export async function GET(request: NextRequest) { 
    const oauthClient = getGoogleApiInstance()
    const scopes = [
        "https://mail.google.com/"
    ];

    const url = oauthClient.generateAuthUrl({
        scope: scopes,
        access_type : "offline"
    });

    return new Response(url, {
        status: 200,
    });
}