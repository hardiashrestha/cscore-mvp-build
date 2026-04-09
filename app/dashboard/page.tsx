'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { DashboardHeader } from '@/components/dashboard-header'
import { Upload, FileText, CheckCircle, AlertTriangle, Clock, TrendingUp } from 'lucide-react'

interface Analysis {
  id: string
  fileName: string
  uploadDate: string
  status: 'completed' | 'processing' | 'failed'
  score: number | null
  riskLevel: 'low' | 'medium' | 'high' | null
}

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [analyses, setAnalyses] = useState<Analysis[]>([])

  useEffect(() => {
    // Check authentication
    const authData = localStorage.getItem('cscore_auth')
    if (!authData) {
      router.push('/login')
      return
    }

    const auth = JSON.parse(authData)
    setUser(auth.user)

    // Load analyses from localStorage
    const savedAnalyses = localStorage.getItem('cscore_analyses')
    if (savedAnalyses) {
      setAnalyses(JSON.parse(savedAnalyses))
    }
  }, [router])

  if (!user) {
    return null
  }

  const completedCount = analyses.filter(a => a.status === 'completed').length
  const processingCount = analyses.filter(a => a.status === 'processing').length
  const avgScore = analyses.filter(a => a.score !== null).reduce((acc, a) => acc + (a.score || 0), 0) / (completedCount || 1)

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader user={user} />

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold font-space-grotesk mb-2">
            Welcome back, {user.name}!
          </h1>
          <p className="text-muted-foreground">
            Manage your carbon credit verifications and view analysis results
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardDescription className="flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Total Analyses
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold font-space-grotesk">{analyses.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardDescription className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-primary" />
                Completed
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold font-space-grotesk text-primary">{completedCount}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardDescription className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-orange-500" />
                Processing
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold font-space-grotesk text-orange-500">{processingCount}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardDescription className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-primary" />
                Avg. Score
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold font-space-grotesk">{avgScore.toFixed(1)}%</div>
            </CardContent>
          </Card>
        </div>

        {/* Upload CTA */}
        <Card className="mb-8 border-2 border-dashed border-primary/30 bg-primary/5">
          <CardContent className="flex flex-col md:flex-row items-center justify-between py-8 px-6">
            <div className="mb-4 md:mb-0">
              <h3 className="text-xl font-semibold font-space-grotesk mb-2">
                Ready to analyze a new document?
              </h3>
              <p className="text-muted-foreground">
                Upload your carbon credit PDD and get results in 60 seconds
              </p>
            </div>
            <Button size="lg" asChild className="shadow-lg">
              <Link href="/upload">
                <Upload className="w-5 h-5 mr-2" />
                Upload Document
              </Link>
            </Button>
          </CardContent>
        </Card>

        {/* Recent Analyses */}
        <Card>
          <CardHeader>
            <CardTitle className="font-space-grotesk">Recent Analyses</CardTitle>
            <CardDescription>
              View and manage your carbon credit verification results
            </CardDescription>
          </CardHeader>
          <CardContent>
            {analyses.length === 0 ? (
              <div className="text-center py-12">
                <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground mb-4">No analyses yet</p>
                <Button asChild variant="outline">
                  <Link href="/upload">Upload Your First Document</Link>
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {analyses.map((analysis) => (
                  <div
                    key={analysis.id}
                    className="flex items-center justify-between p-4 rounded-lg border border-border hover:border-primary/50 transition-all cursor-pointer"
                    onClick={() => router.push(`/results/${analysis.id}`)}
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        analysis.status === 'completed' ? 'bg-primary/10' :
                        analysis.status === 'processing' ? 'bg-orange-500/10' :
                        'bg-destructive/10'
                      }`}>
                        {analysis.status === 'completed' && <CheckCircle className="w-5 h-5 text-primary" />}
                        {analysis.status === 'processing' && <Clock className="w-5 h-5 text-orange-500" />}
                        {analysis.status === 'failed' && <AlertTriangle className="w-5 h-5 text-destructive" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium truncate">{analysis.fileName}</h4>
                        <p className="text-sm text-muted-foreground">{analysis.uploadDate}</p>
                      </div>
                    </div>
                    {analysis.score !== null && (
                      <div className="text-right">
                        <div className="text-2xl font-bold font-space-grotesk">{analysis.score}%</div>
                        <div className={`text-xs uppercase font-medium ${
                          analysis.riskLevel === 'low' ? 'text-primary' :
                          analysis.riskLevel === 'medium' ? 'text-orange-500' :
                          'text-destructive'
                        }`}>
                          {analysis.riskLevel} risk
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
