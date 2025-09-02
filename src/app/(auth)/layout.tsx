export default function AuthLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className='flex p-0 m-0  h-screen'>
            <div className = "w-1/2 border-2 bg-primary rounded-md"> 

            </div>
            <div className = "w-1/2 p-4 flex flex-col justify-center items-center bg-background ">
            {children}
            </div>
        </div>
    )
}