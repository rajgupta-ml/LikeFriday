import { password } from "bun";
import z, { email } from "zod";


export const userSignupSchema = z.object({
    email : z.email(),
})

export const otpSignupSchema = z.object({
    email: z.email({ error: "Please enter a valid email address." }),
    password: z.string()
        .min(6, { message: "Password must be at least 6 characters long." })
        .max(32, { message: "Password must be at most 32 characters long." }),
    otp: z.string()
        .length(6, { message: "OTP must be exactly 6 digits." })
})


export const userSigninSchema = z.object({
    email: z.email({error: "Please enter a valid email address."}),
    password: z.string().min(6, {error: "Password must be at least 6 characters long." })
})