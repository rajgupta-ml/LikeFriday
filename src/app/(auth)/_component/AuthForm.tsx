import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
interface AuthFormProps {
    title: string;
    description: string;
    buttonText: string;
    onSubmit: (email: string, password: string) => void;
}
export default function AuthForm({ title, description, buttonText, onSubmit }: AuthFormProps) {

    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");

   
    return (
        <div >
            <div className='flex items-center justify-center flex-col'>
            <h1 className = "text-2xl font-bold ">{title}</h1>
            <p className = "text-sm text-muted-foreground mt-1">{description}</p>
    
    
            <div className='flex flex-col gap-2 w-full mt-5'>
                <Label >Email</Label>
                <Input title='email' type='email' onChange={(e) => setEmail(e.target.value)}></Input>
            </div>
    
            <div className='flex flex-col gap-2 w-full mt-2'>
                <Label >Password</Label>
                <Input placeholder='abc@gmail.com' title='email' type='email' onChange={(e) => setPassword(e.target.value)}></Input>
            </div>
    
            <Button className='w-full mt-4' onClick={() => onSubmit(email, password)}>{buttonText}</Button>      
     </div>
 </div>
    )
}