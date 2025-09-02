"use client"

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import axios from 'axios'
import React, { useState } from 'react'
import { toast } from 'sonner'
import OTP from './_components/otp'
import AuthForm from '../_component/AuthForm'
const page = () => {
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [step, setStep] = useState<"email" | "otp">("email"); 

    const handleEmailSubmit   = async (email : string, password : string) => {

      try {
        
        const reponse =  await axios.post("/api/auth/signup", {email})
        if(reponse.data.success){
          setEmail(email);
          setPassword(password);
          toast(`An OTP has been sent to your email ${email}`)
          setStep("otp");
        }
        else{
          toast(`Error : ${reponse.data.errorMessage}`)
        }
        
      } catch (error) {
        toast("Internal Server Error")
      }
    }

  return (

        <div className=''>
        {
          (step === "email") ? (      
            <AuthForm title='Create an account' description='Enter your email below to create your account' buttonText='Sign With Email' onSubmit={handleEmailSubmit} />
          ) : 
          ( 
            <OTP email={email} password={password}></OTP>
          )
        }
              
    </div>
  )
}

export default page