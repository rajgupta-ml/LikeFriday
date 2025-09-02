import { userSignupSchema } from "@/schema/zod";
import { TOTP } from "@/store/totp.store";
import { NextRequest } from "next/server";
import { prisma } from "@/helper/prismaClient";
export async function POST(req: NextRequest) {
    const body = await req.json();
    const { data, error } = userSignupSchema.safeParse(body);
    if (error) {
        return new Response("Bad Request: Email And Password Required", {
            status : 400,
            statusText : "Bad Request"
        });
    }

    if(data) {
        const {email} = data;
        const user = await prisma.user.findUnique({
            where: {
                email: email
            }
        });

        if(user) {
            return new Response("User Already Exists", {
                status: 400,
                statusText: "User Already Exists"
            });
        }

        const otp = TOTP.generateOTP()        

        if(process.env.NODE_ENV === "development") {
            console.log("The OTP is:", otp);
        }else{
            // Send the the mail to the user
        }
    }

    return Response.json(
        { success: true },
        { status: 200 }
    );
}






