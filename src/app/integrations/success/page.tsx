
import { ResultState } from "../_components/resultState"
import { prisma } from "@/helper/prismaClient"
import { getEmailFromCookies } from "@/helper/cookies"
import { GoogleApisService } from "@/services/googleapi"

export default async function SuccessPage() {
  const userDetails = await getEmailFromCookies()
  try {
    if (userDetails?.email) {
      await GoogleApisService.setCredantialsForGmail(userDetails.email)
      const providerEmail = await GoogleApisService.getUserProfileWithAccessToken(userDetails.email);
      const gmail = await GoogleApisService.initGmail(userDetails.email);
      const integration = await prisma.integration.findFirst({
        where: {
          user: {
            email: userDetails.email
          }
        }
      });
  
      if (integration) {
        await prisma.integration.update({
          where: {
            id: integration.id
          },
          data: {
            providerEmail,
            connection: "CONNECTED"
          }
        });
      }

      if(gmail){
        gmail.users.watch({
          userId : "me",
          requestBody : {
            topicName : "projects/gen-lang-client-0650025484/topics/my-gmail-notification"
          }
        })
      }
    }
  } catch (error) {
    console.log((error as any).response)
  }


  return (
    <ResultState
      status="success"
      title="Gmail connected successfully"
      description="Your Gmail account is now linked. You can start using features that require Gmail access."
      primary={{ href: "/", label: "Go to dashboard" }}
      secondary={{ href: "/", label: "Back to home" }}
    />
  )
}
