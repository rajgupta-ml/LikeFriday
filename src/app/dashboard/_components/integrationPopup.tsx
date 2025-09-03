"use client"

import React, {useState, useEffect, useRef} from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check, Mail } from "lucide-react"
import { cn } from "@/lib/utils"
import axios from "axios"

type Step = "provider" | "permissions" | "success"

export interface IntegrationPopupProps {
  email : string
  className?: string
}

export function IntegrationPopup({ className, email }: IntegrationPopupProps) {

  const [open, setOpen] = useState(true);
  const [step, setStep] = useState<Step>("provider")
  const [isConnecting, setIsConnecting] = useState(false)
  const [connected, setConnected] = useState(false)
  const url = useRef("")
  useEffect(() => {
    if (open) {
        setStep("provider")
        setIsConnecting(false)
        setConnected(false)
    }
  }, [open])


  const handlePooling = () => {
    const interval = setInterval(async () => {
    const response = await axios.get(`/api/integrations/status?provider=gmail&email=${email}`)
    if(response.status === 200) {
        setConnected(true)
        setStep("success");
        setIsConnecting(false)
        clearInterval(interval)
        return;
      }
    }, 1000)

    setTimeout(() => {
      clearInterval(interval)
    }, 60 * 1000)


  }

  const handleConnectGmail = async () => {
    setIsConnecting(true)
    try {
      url.current = (await axios.get("/api/integrations/google")).data; 
      setStep("permissions")
    } catch (e) {
      console.error("[v0] Gmail connect error:", e)
    } finally {
      setIsConnecting(false)
    }
  }

  const handleGrantPermissions = async () => {
    setIsConnecting(true)
    try {
        if(url.current){
          window.open(url.current, "_blank", "width=500,height=600");
        }
        handlePooling();
    } finally {
      setIsConnecting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className={cn("sm:max-w-lg", className)}>
        <DialogHeader>
          <DialogTitle className="text-pretty">Connect an Integration</DialogTitle>
          <DialogDescription className="text-pretty">
            Set up integrations to enhance your workspace. Gmail is the only available provider right now.
          </DialogDescription>
        </DialogHeader>

        <Stepper step={step} />

        {step === "provider" && (
          <div className="mt-4 grid gap-3">
            <ProviderCard
              name="Gmail"
              description="Sync email data and enable sending directly from your workspace."
              onConnect={handleConnectGmail}
              disabled={isConnecting}
              connected={connected}
            />
          </div>
        )}

        {step === "permissions" && (
          <div className="mt-2 grid gap-4">
            <div className="rounded-lg border p-4">
              <h3 className="font-medium">Requested permissions</h3>
              <ul className="mt-2 list-disc pl-5 text-sm leading-relaxed">
                <li>View your email address</li>
                <li>Read email metadata</li>
                <li>Send emails on your behalf</li>
              </ul>
              <p className="mt-3 text-sm text-muted-foreground">
                You can revoke access anytime from your Google Account settings.
              </p>
            </div>
            <div className="flex items-center justify-end gap-2">
              <Button variant="outline" onClick={() => setStep("provider")} disabled={isConnecting}>
                Back
              </Button>
              <Button onClick={handleGrantPermissions} disabled={isConnecting}>
                {isConnecting ? "Granting..." : "Grant & Continue"}
              </Button>
            </div>
          </div>
        )}

        {step === "success" && (
          <div className="mt-2 grid gap-4">
            <div className="flex items-center gap-3 rounded-lg border p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10">
                <Check className="h-5 w-5 text-primary" aria-hidden="true" />
                <span className="sr-only">Success</span>
              </div>
              <div className="space-y-0.5">
                <p className="font-medium">Gmail connected</p>
                <p className="text-sm text-muted-foreground">Your account is now linked and ready to use.</p>
              </div>
            </div>
            <div className="flex items-center justify-end">
              <Button onClick={() => setOpen(false)}>Done</Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}

function Stepper({ step }: { step: Step }) {
  const steps: { id: Step; label: string }[] = [
    { id: "provider", label: "Choose" },
    { id: "permissions", label: "Permissions" },
    { id: "success", label: "Finish" },
  ]
  const index = steps.findIndex((s) => s.id === step)

  return (
    <div className="mt-2 flex items-center justify-between gap-2">
      {steps.map((s, i) => {
        const active = i <= index
        return (
          <div key={s.id} className={cn("flex items-center gap-2", i < steps.length - 1 && "flex-1")}>
            <div
              className={cn(
                "flex h-6 w-6 items-center justify-center rounded-full border text-xs",
                active ? "bg-primary text-primary-foreground border-primary" : "bg-muted text-foreground/70",
              )}
              aria-current={s.id === step ? "step" : undefined}
            >
              {i + 1}
            </div>
            <span className={cn("text-xs", active ? "text-foreground" : "text-muted-foreground")}>{s.label}</span>
            {i < steps.length - 1 && (
              <div className={cn("mx-2 h-px flex-1", active ? "bg-primary/60" : "bg-muted")} role="presentation" />
            )}
          </div>
        )
      })}
    </div>
  )
}

function ProviderCard({
  name,
  description,
  onConnect,
  disabled,
  connected,
}: {
  name: string
  description: string
  onConnect: () => void
  disabled?: boolean
  connected?: boolean
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-lg border p-4">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-md bg-muted">
          <Mail className="h-5 w-5" aria-hidden="true" />
          <span className="sr-only">{name} icon</span>
        </div>
        <div>
          <div className="flex items-center gap-2">
            <p className="font-medium">{name}</p>
            <Badge variant="secondary" className="uppercase">
              Only option
            </Badge>
          </div>
          <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{description}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        {connected ? (
          <Badge className="bg-green-600 text-white hover:bg-green-600/90">Connected</Badge>
        ) : (
          <Button onClick={onConnect} disabled={disabled}>
            {disabled ? "Connecting..." : "Connect"}
          </Button>
        )}
      </div>
    </div>
  )
}
