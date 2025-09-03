import { google } from "googleapis";
import {OAuth2Client} from "google-auth-library"


let oauthClient : OAuth2Client;
export function getGoogleApiInstance() : OAuth2Client{
    if(!oauthClient) {
        const clientId = process.env.GMAIL_CLIENT_ID!;
        const clientSecret = process.env.GMAIL_CLIENT_SECRET!;
        const redirectURI = "http://localhost:3000/api/integrations/google/callback";
        oauthClient  = new google.auth.OAuth2(
            clientId,
            clientSecret,
            redirectURI,

        );
    }
    return oauthClient
}