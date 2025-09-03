import { cookies } from "next/headers"
import { decodeToken } from "./token";

export const getEmailFromCookies = async () => {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;
    if(token){
        return decodeToken(token);
    }
    return null;
}