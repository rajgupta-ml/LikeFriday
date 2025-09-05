import { prisma } from "@/helper/prismaClient";
import { IntegrationPopup } from "./integrationPopup";
import { getEmailFromCookies } from "@/helper/cookies";
import { GoogleApisService } from "@/services/googleapi";
import { email } from "zod";

const getIntegration = async (email  :string) => {
    let integration;
    if(email) {
        integration = await prisma.integration.count({
            where : {
                user : {
                    email,
                }
            }
        })
    }
    return integration
}


export const Dashboard = async () => {
    const userDetails = await getEmailFromCookies() 
    if(!userDetails) {
      return;
    }
    const integration = await getIntegration(userDetails.email)
    if(integration){
      await GoogleApisService.setCredantialsForGmail(userDetails.email) 
      await GoogleApisService.initGmail(userDetails.email);
    }
    return (
      <div className="flex flex-1">
        {integration === 0 && (
          <IntegrationPopup email = {userDetails.email}></IntegrationPopup>
        )}

        <div className="flex h-full w-full flex-1 flex-col gap-2 rounded-tl-2xl border border-neutral-200 bg-white p-2 md:p-10 dark:border-neutral-700 dark:bg-neutral-900">
          <div className="flex gap-2">
            {[...new Array(4)].map((i, idx) => (
              <div
                key={"first-array-demo-2" + idx}
                className="h-20 w-full animate-pulse rounded-lg bg-gray-100 dark:bg-neutral-800"
              ></div>
            ))}
          </div>
          <div className="flex flex-1 gap-2">
            {[...new Array(2)].map((i, idx) => (
              <div
                key={"second-array-demo-2" + idx}
                className="h-full w-full animate-pulse rounded-lg bg-gray-100 dark:bg-neutral-800"
              ></div>
            ))}
          </div>
        </div>
      </div>
    );
}
  
