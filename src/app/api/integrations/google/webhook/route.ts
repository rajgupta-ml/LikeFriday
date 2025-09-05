import { prisma } from "@/helper/prismaClient";
import { GoogleApisService } from "@/services/googleapi";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request : NextRequest) {
    const message = (await request.json()).message
    const {data, messageId} = message
    console.log(message)
    if(messageId){
        const {emailAddress, historyId } = JSON.parse(atob(data))

        if(!emailAddress) {
            return NextResponse.json({}, {status : 200})
        }


        const integration = await prisma.integration.findUnique({
            where : {
                providerEmail : emailAddress
            }
        })

        if(!integration) {
            return NextResponse.json({}, {status : 200})
        }        

        const user = await prisma.user.findUnique({
            where : {
                id : integration.userId
            }
        })

        if(!user){
            return NextResponse.json({}, {status : 200})
        }

        const message = await extractTheMessage(user.email , messageId)
        console.log(message?.data.messages)
    }
    return NextResponse.json({}, {status : 200})
}


async function extractTheMessage(emailAddress : string, message_id : string) {


    try {
        await GoogleApisService.setCredantialsForGmail(emailAddress);
        const gmail = await GoogleApisService.getGmail(emailAddress);    

        if (!gmail) {
            throw new Error('Failed to get Gmail instance');
        }

        const message = await gmail.users.messages.list({
            userId: 'me',
            // id : message_id
        });

        console.log(message)
        return message
        
    } catch (error) {
        console.log((error as any).response, (error as any).cause)
        return null
    }
}