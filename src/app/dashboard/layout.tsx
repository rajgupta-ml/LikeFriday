import { cn } from "@/lib/utils"
import { ReactNode } from "react"
import DashboardSidebar from "./_components/dashboardSidebar"
const DashboardLayout = ({children} : {children : ReactNode}) => {
    return (
        <div className={cn(
        " flex w-full flex-1 flex-col overflow-hidden rounded-md border border-neutral-200 bg-gray-100 md:flex-row dark:border-neutral-700 dark:bg-neutral-800",
        "h-screen", 
      )}>
        <DashboardSidebar/>
        {children}</div>        
    )
}




export default DashboardLayout