import { PrismaClient } from "@/generated/prisma";
import { prisma } from "@/helper/prismaClient";
import { otpSignupSchema } from "@/schema/zod";
import { TOTP } from "@/store/totp.store";
import { NextRequest } from "next/server";
import { sign } from "jsonwebtoken";
import { cookies} from "next/headers";

export async function POST(request: NextRequest) {
    const body = await request.json();
    const { error, data } = otpSignupSchema.safeParse(body);

    if (error) {
        return Response.json(
            {
                success: false,
                errorMessage: error.cause,
                status: 400,
            },
            { status: 400 }
        );
    }

    // Check the otp
    const isOtpValid = TOTP.verifyOTP(data.otp);

    if (!isOtpValid) {
        return Response.json(
            {
                success: false,
                errorMessage: "Not a valid OTP",
                status: 400,
            },
            { status: 400 }
        );
    }

    try {
        const hshPassword = await Bun.password.hash(data.password);
        // Save it to the db
        await prisma.user.create({
            data: {
                email: data.email,
                password: hshPassword,
            },
        });

        const jwt = sign({ emailId: data.email }, process.env.JWT_SECRET!);
        const cookiesStore = await cookies()
        cookiesStore.set("token", jwt, {httpOnly :true, secure: process.env.NODE_ENV === 'production'})

        return new Response(
            JSON.stringify({
                success: true,
                
                status: 200,
            }),
            {
                status: 200,
                
            }
        );
    } catch (error) {
        console.log(error);
        return Response.json(
            {
                success: false,
                errorMessage: "Internal Server Error",
                status: 500,
            },
            { status: 500 }
        );
    }
}