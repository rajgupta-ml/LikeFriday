import { userSigninSchema } from "@/schema/zod";
import { NextRequest } from "next/server";
import {prisma} from "@/helper/prismaClient";
import crypto from "node:crypto";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
export async function POST(req: NextRequest) {
    const body = await req.json();
    const useCookie = await cookies();
    const { data, error } = userSigninSchema.safeParse(body);

    if(error) {
        return new Response(error.message, {
            status: 400,
            statusText: error.message
        });
    }

    if(data) {
        const { email, password } = data;

        const user = await prisma.user.findUnique({
            where: {
                email: email
            }
        });

        if(!user) {
            return new Response("User not found", {
                status: 404,
                statusText: "User not found"
            });
        }

        const isPasswordValid = crypto.createHash("sha256").update(password).digest("hex") === user.password;
        

        if(!isPasswordValid) {
            return new Response("Invalid password", {
                status: 401,
                statusText: "Invalid password"
            });
        }
        const token = jwt.sign({ email: user.email }, process.env.JWT_SECRET!, { expiresIn: "1h" });
        useCookie.set("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            maxAge: 3600,
            path: "/"
        });
        return new Response("Login successful", {
            status: 200,
            statusText: "Login successful",
        });
    }
}