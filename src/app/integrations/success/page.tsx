
import { ResultState } from "../_components/resultState"
import { prisma } from "@/helper/prismaClient"
import { getEmailFromCookies } from "@/helper/cookies"


export default async function SuccessPage() {
  const userDetails = await getEmailFromCookies()

  if (userDetails?.email) {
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
          connection: "CONNECTED"
        }
      });
    }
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
