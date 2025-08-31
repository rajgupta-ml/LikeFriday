"use client"

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import axios from 'axios'
import React, { useState } from 'react'
import { toast } from 'sonner'
import OTP from './_components/otp'
const page = () => {
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [step, setStep] = useState<"email" | "otp">("email"); 
    const [loading, setLoading] = useState(false);

    const handleEmailSubmit   = async () => {

      try {
  
        const reponse =  await axios.post("/api/auth/signup", {email})
        if(reponse.data.success){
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
    <div className='flex p-0 m-0  h-screen'>
        <div className = "w-1/2 border-2 bg-primary rounded-md"> 

        </div>
        <div className = "w-1/2 p-4 flex flex-col justify-center items-center bg-background ">

        {
          (step === "email") ? (  <div className=' w-[40%] flex items-center justify-center flex-col'>
            <h1 className = "text-2xl font-bold ">Create an account</h1>
            <p className = "text-sm text-muted-foreground mt-1">Enter your email below to create your account</p>


            <div className='flex flex-col gap-2 w-full mt-5'>
              <Label >Email</Label>
              <Input title='email' type='email' onChange={(e) => setEmail(e.target.value)}></Input>
            </div>


            <div className='flex flex-col gap-2 w-full mt-2'>
              <Label >Password</Label>
              <Input placeholder='abc@gmail.com' title='email' type='email' onChange={(e) => setPassword(e.target.value)}></Input>
            </div>

            <Button className='w-full mt-4' onClick={handleEmailSubmit}>Sign With Email</Button>
        </div>) : ( <OTP email={email} password={password}></OTP>
)
        }
        
        
        </div>
    </div>
  )
}

export default page