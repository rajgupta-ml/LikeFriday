import { prisma } from "@/helper/prismaClient";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request : NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const provider = searchParams.get("provider");
    const email = searchParams.get("email");
    if(!provider || !email){
        return NextResponse.json({
            status :400
        })
    }


    const integration = await prisma.integration.findFirst({
        where : {
            user : {
                email
            },
            provider : provider == "gmail" ? "GMAIL" : "MICROSOFT"

        }
    })
  
    if (!integration) {
        return NextResponse.json({ error: "Integration not found" }, { status: 404 });
    }
    
    if (integration.connection === "CONNECTED") {
    return NextResponse.json({ connection: "CONNECTED" }, { status: 200 });
    }
    
      return NextResponse.json({ connection: integration.connection }, { status: 409 });
}