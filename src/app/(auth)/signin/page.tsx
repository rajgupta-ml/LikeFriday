"use client"
import axios, { AxiosError } from 'axios'
import React from 'react'
import { toast } from 'sonner'
import AuthForm from '../_component/AuthForm'
import { useRouter } from 'next/navigation'

const page = () => {

    const router = useRouter()
    const handleLogin = async(email :string, password : string) => {
        try {
            const response =  await axios.post("/api/auth/signin", {email, password})
            if(response.status === 200){
              toast(`Login Succesfull ${email}`)
              router.push("/dashboard")
            }
          } catch (error) {
            if(error instanceof AxiosError){
                console.log(error)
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