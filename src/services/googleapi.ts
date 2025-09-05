import { gmail_v1, google } from "googleapis";
import {OAuth2Client} from "google-auth-library"
import { prisma } from "@/helper/prismaClient";


// If this server dies we need reboot this service creadantials so that it does effect the 

export class GoogleApisService {
    static oauthClient : Map<string, OAuth2Client> = new Map();
    static gmail : Map<string, gmail_v1.Gmail> = new Map();
    static googleApiInstance(email :string ) { 
        if(!GoogleApisService.oauthClient.get(email)) {
            const clientId = process.env.GMAIL_CLIENT_ID!;
            const clientSecret = process.env.GMAIL_CLIENT_SECRET!;
            const redirectURI = "https://miserably-charming-mink.ngrok-free.app/api/integrations/google/callback";
            GoogleApisService.oauthClient.set(email, new google.auth.OAuth2(
                clientId,
                clientSecret,
                redirectURI,
    
            ));
        }
        return this.oauthClient.get(email)!;    
    }


    static async setCredantialsForGmail(email : string) : Promise<void> {


        return new Promise(async (resolve, reject) => {
            try{
                const oauthClient = this.googleApiInstance(email);
                const integration = await prisma.integration.findFirstOrThrow({
                    where : {
                        user : {
                            email
                        },
                        provider : "GMAIL"
                    }
                })
                const token = await prisma.token.findFirstOrThrow({
                    where : {
                        integrationId : integration.id
                    }
                })
                if(oauthClient) {
                    oauthClient.setCredentials({access_token : token.token, refresh_token : token.refreshToken, expiry_date : Number(token.expiry_date), token_type : token.token_type, scope : token.scope ?? undefined, id_token : token.id_token})
                    resolve();
                }else{
                    reject("OAuth Client is not initialized")
                    return
                }
            }catch(error) {
                reject()
                console.log(error);
            }

        })
    }



    static async getUserProfileWithAccessToken(email : string) : Promise<string> {
        const gmail =  google.gmail({
            version : "v1",
            auth : GoogleApisService.oauthClient.get(email)!  
        })

        const {emailAddress} =  (await gmail.users.getProfile({userId : "me"})).data 
        return emailAddress!;
    }


    static async initGmail(email : string) {
        
        if(!GoogleApisService.gmail.get(email)) {
            GoogleApisService.gmail.set(email, google.gmail({
                version : "v1",
                auth : GoogleApisService.oauthClient.get(email)!   
            }))
        }
        
        return GoogleApisService.gmail.get(email)
    }

    static async getGmail (email : string) {
        if(!GoogleApisService.gmail.get(email)){
            return GoogleApisService.initGmail(email)
        }
        return GoogleApisService.gmail.get(email)!
    }
}
    
    
 