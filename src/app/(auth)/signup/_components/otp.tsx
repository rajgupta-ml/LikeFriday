import { Button } from '@/components/ui/button';
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from '@/components/ui/input-otp'
import axios, { AxiosError } from 'axios';
import React, { useEffect, useState } from 'react'
import { toast } from 'sonner';

const OTP = ({email, password} : {email : string, password : string}) => {
  const [otp, setOtp] = useState<string>();

  const handleOTPSubmit = async() => {
    try {
        const response =  await axios.post("/api/auth/signup/verify-otp", {email, password, otp})
        if(response.data.success){
          toast(`An OTP has been sent to your email ${email}`)
        }
      } catch (error) {
        if(error instanceof AxiosError) {
            toast(`Error: ${error.response?.data.errorMessage || "Internal Server Error"}`)
        }
      }
  }


  return (
    <div className='w-[40%] '>


        <div className='flex flex-col items-center justify-center '>
            <h1 className='text-xl font-bold'>Verification Code</h1>
            <p className='text-sm text-muted-foreground mt-2 mb-3'>We have sent the verification code to your email</p>

            <InputOTP maxLength={6} value = {otp} onChange={(value) => setOtp(value)}>
                <InputOTPGroup>
                    <InputOTPSlot index={0}/>
                    <InputOTPSlot index={1}/>
                    <InputOTPSlot index={2}/>
                </InputOTPGroup>
                <InputOTPSeparator/>
                <InputOTPGroup>
                    <InputOTPSlot index={3}/>
                    <InputOTPSlot index={4}/>
                    <InputOTPSlot index={5}/>
                </InputOTPGroup>
            </InputOTP>

            <Button className='w-full mt-4' onClick={handleOTPSubmit}>Sign In</Button>

        </div>
    </div>
  )
}

export default OTP