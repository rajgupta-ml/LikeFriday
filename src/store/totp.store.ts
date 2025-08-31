import { randomInt } from "crypto";

export class TOTP {


    private static TOTPstore : Record<string, NodeJS.Timeout> = {}
    static generateOTP() : String { 
        let otp = ""
        for(let i = 0; i < 6; i++ ){ 
            otp += randomInt(0,10);
        }

        TOTP.TOTPstore[otp] = setInterval(() => {
            delete TOTP.TOTPstore[otp] 
        }, 60 * 1000 )

        return otp
    }


    static verifyOTP(otp : string) : Boolean {
        const intervalId = TOTP.TOTPstore[otp]
        if(intervalId) {
            clearInterval(intervalId);
            return true
        }
        return false;
    }
}