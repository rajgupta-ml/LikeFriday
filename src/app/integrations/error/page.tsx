
import { ResultState } from "../_components/resultState"

type Props = {
  searchParams?: Record<string, string | string[] | undefined>
}

function friendlyMessage(reason?: string) {
  switch (reason) {
    case "access_denied":
      return "You denied access to Gmail. To continue, please grant permissions when prompted."
    case "server_error":
      return "We encountered a server error while connecting Gmail. Please try again."
    case "temporarily_unavailable":
      return "Gmail was temporarily unavailable. Please try again in a moment."
    case "invalid_scope":
      return "The requested Gmail permissions were invalid. Please restart the connection."
    case "auth_canceled":
      return "The connection was canceled before completion. Please try again."
    default:
      return "Something went wrong while connecting your Gmail account. Please try again."
  }
}

export default function ErrorPage({ searchParams }: Props) {
  const param = searchParams?.reason
  const reason = Array.isArray(param) ? param[0] : param

  return (
    <ResultState
      status="error"
      title="Could not connect Gmail"
      description={friendlyMessage(reason)}
      primary={{ href: "/", label: "Try again" }}
      secondary={{ href: "/", label: "Back to home" }}
    />
  )
}
