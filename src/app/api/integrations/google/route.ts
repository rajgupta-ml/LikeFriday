import { getEmailFromCookies } from "@/helper/cookies";
import { GoogleApisService } from "@/services/googleapi";
import { NextRequest, NextResponse} from "next/server";





export async function GET(request: NextRequest) { 
    const userDetails = await getEmailFromCookies();
    if(!userDetails?.email){
        return NextResponse.json({
            status : 401,
            message : "Unauthorized"
        }, {status :401})
    }
    
    const oauthClient = GoogleApisService.googleApiInstance(userDetails.email)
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