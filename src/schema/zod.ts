import { password } from "bun";
import z, { email } from "zod";


export const userSignupSchema = z.object({
    email : z.email(),
})

export const otpSignupSchema = z.object({
    email : z.email(),
    password : z.string().min(6).max(32),
    otp : z.string().length(6)
})

