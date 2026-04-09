'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { DashboardHeader } from '@/components/dashboard-header'
import { FileUploader } from '@/components/file-uploader'

export default function UploadPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    // Check authentication
    const authData = localStorage.getItem('cscore_auth')
    if (!authData) {
      router.push('/login')
      return
    }

    const auth = JSON.parse(authData)
    setUser(auth.user)
  }, [router])

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader user={user} />

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold font-space-grotesk mb-2">
              Upload Carbon Credit Document
            </h1>
            <p className="text-muted-foreground">
              Upload your PDD document for AI-powered quality analysis and risk assessment
            </p>
          </div>

          {/* File Uploader */}
          <FileUploader />

          {/* Information */}
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-lg border border-border bg-card">
              <h3 className="font-semibold mb-3">Supported Formats</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  PDF documents up to 50MB
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Project Design Documents (PDD)
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Verra, Gold Standard, CDM formats
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-lg border border-border bg-card">
              <h3 className="font-semibold mb-3">What We Analyze</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Additionality & baseline methodology
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Monitoring & verification plans
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Risk factors & compliance issues
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
