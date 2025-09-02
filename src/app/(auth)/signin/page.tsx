"use client"
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import axios, { AxiosError } from 'axios'
import React, { useState } from 'react'
import { toast } from 'sonner'
import AuthForm from '../_component/AuthForm'

const page = () => {


    const [email, setEmail] = useState<string>();
    const [password,  setPassword] = useState<string>(); 
    const handleLogin = async() => {
        try {
            const reponse =  await axios.post("/api/auth/signin", {email, password})
            if(reponse.data.success){
              toast(`Login Succesfull ${email}`)
            }
          } catch (error) {
            if(error instanceof AxiosError){
                toast(`Error : ${error.response!.data.errorMessage}`)
            }
            toast("Internal Server Error")
          }
    }
  return (
    <div>
      <AuthForm title='Login to your account' description='Enter your email below to login into your account' buttonText='Login' onSubmit={handleLogin} />

    </div>
  )
}

export default page