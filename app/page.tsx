"use client"

import { ClinicaProvider } from "@/lib/store"
import { ClinicaApp } from "@/components/clinica-app"

export default function Page() {
  return (
    <ClinicaProvider>
      <ClinicaApp />
    </ClinicaProvider>
  )
}
