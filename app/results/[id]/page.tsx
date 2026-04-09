'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { DashboardHeader } from '@/components/dashboard-header'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { 
  Download, Share2, ArrowLeft, CheckCircle, AlertTriangle, 
  XCircle, FileText, Clock, TrendingUp, Shield, Activity 
} from 'lucide-react'
import Link from 'next/link'

interface RiskFlag {
  category: string
  severity: 'low' | 'medium' | 'high'
  description: string
}

export default function ResultsPage() {
  const router = useRouter()
  const params = useParams()
  const [user, setUser] = useState<any>(null)
  const [analysis, setAnalysis] = useState<any>(null)
  const [riskFlags, setRiskFlags] = useState<RiskFlag[]>([])

  useEffect(() => {
    // Check authentication
    const authData = localStorage.getItem('cscore_auth')
    if (!authData) {
      router.push('/login')
      return
    }

    const auth = JSON.parse(authData)
    setUser(auth.user)

    // Load analysis
    const savedAnalyses = JSON.parse(localStorage.getItem('cscore_analyses') || '[]')
    const foundAnalysis = savedAnalyses.find((a: any) => a.id === params.id)
    
    if (foundAnalysis) {
      setAnalysis(foundAnalysis)
      
      // Generate mock risk flags based on score
      const flags: RiskFlag[] = []
      
      if (foundAnalysis.score < 85) {
        flags.push({
          category: 'Baseline Methodology',
          severity: 'medium',
          description: 'Baseline scenario assumptions may require additional verification'
        })
      }
      
      if (foundAnalysis.score < 75) {
        flags.push({
          category: 'Additionality',
          severity: 'high',
          description: 'Additionality claims need stronger supporting evidence'
        })
      }
      
      if (foundAnalysis.score < 90) {
        flags.push({
          category: 'Monitoring Plan',
          severity: 'low',
          description: 'Minor gaps in monitoring frequency documentation'
        })
      }
      
      setRiskFlags(flags)
    }
  }, [router, params.id])

  if (!user || !analysis) {
    return null
  }

  const scoreColor = analysis.score >= 85 ? 'text-primary' : analysis.score >= 70 ? 'text-orange-500' : 'text-destructive'
  const scoreBgColor = analysis.score >= 85 ? 'bg-primary/10' : analysis.score >= 70 ? 'bg-orange-500/10' : 'bg-destructive/10'

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader user={user} />

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Back Button */}
          <Link 
            href="/dashboard" 
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>

          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold font-space-grotesk mb-2">
                Analysis Results
              </h1>
              <p className="text-muted-foreground">{analysis.fileName}</p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Download Report
              </Button>
            </div>
          </div>

          {/* Overall Score */}
          <Card className={`mb-8 border-2 ${scoreBgColor}`}>
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h2 className="text-lg font-semibold mb-2">Overall Quality Score</h2>
                  <div className={`text-6xl font-bold font-space-grotesk mb-4 ${scoreColor}`}>
                    {analysis.score}%
                  </div>
                  <p className="text-muted-foreground mb-4">
                    This carbon credit project shows{' '}
                    {analysis.score >= 85 ? 'strong' : analysis.score >= 70 ? 'moderate' : 'weak'}{' '}
                    quality indicators with{' '}
                    {analysis.riskLevel} risk level.
                  </p>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span className="text-muted-foreground">
                        Analyzed in {analysis.processingTime || '58s'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-muted-foreground" />
                      <span className="text-muted-foreground">{analysis.uploadDate}</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Additionality</span>
                      <span className="font-medium">{Math.min(analysis.score + 5, 100)}%</span>
                    </div>
                    <Progress value={Math.min(analysis.score + 5, 100)} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Baseline & Monitoring</span>
                      <span className="font-medium">{Math.max(analysis.score - 5, 0)}%</span>
                    </div>
                    <Progress value={Math.max(analysis.score - 5, 0)} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Permanence</span>
                      <span className="font-medium">{analysis.score}%</span>
                    </div>
                    <Progress value={analysis.score} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Leakage Assessment</span>
                      <span className="font-medium">{Math.min(analysis.score + 3, 100)}%</span>
                    </div>
                    <Progress value={Math.min(analysis.score + 3, 100)} className="h-2" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid lg:grid-cols-3 gap-6 mb-8">
            {/* Risk Flags */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  Risk Flags ({riskFlags.length})
                </CardTitle>
                <CardDescription>
                  Potential issues and areas requiring attention
                </CardDescription>
              </CardHeader>
              <CardContent>
                {riskFlags.length === 0 ? (
                  <div className="text-center py-8">
                    <CheckCircle className="w-12 h-12 text-primary mx-auto mb-3" />
                    <p className="text-muted-foreground">No significant risk flags detected</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {riskFlags.map((flag, index) => (
                      <div
                        key={index}
                        className={`p-4 rounded-lg border ${
                          flag.severity === 'high'
                            ? 'bg-destructive/5 border-destructive/30'
                            : flag.severity === 'medium'
                            ? 'bg-orange-500/5 border-orange-500/30'
                            : 'bg-primary/5 border-primary/30'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          {flag.severity === 'high' && (
                            <XCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                          )}
                          {flag.severity === 'medium' && (
                            <AlertTriangle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                          )}
                          {flag.severity === 'low' && (
                            <Activity className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          )}
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-semibold text-sm">{flag.category}</h4>
                              <span
                                className={`text-xs px-2 py-0.5 rounded-full ${
                                  flag.severity === 'high'
                                    ? 'bg-destructive/10 text-destructive'
                                    : flag.severity === 'medium'
                                    ? 'bg-orange-500/10 text-orange-500'
                                    : 'bg-primary/10 text-primary'
                                }`}
                              >
                                {flag.severity.toUpperCase()}
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground">{flag.description}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Key Metrics */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Document Info</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">File Size</span>
                    <span className="font-medium">
                      {((analysis.fileSize || 2500000) / 1024 / 1024).toFixed(2)} MB
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Upload Date</span>
                    <span className="font-medium">{analysis.uploadDate}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Processing Time</span>
                    <span className="font-medium">{analysis.processingTime || '58s'}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Status</span>
                    <span className="font-medium text-primary">Completed</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Risk Level</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className={`p-4 rounded-lg text-center ${
                    analysis.riskLevel === 'low' ? 'bg-primary/10' :
                    analysis.riskLevel === 'medium' ? 'bg-orange-500/10' :
                    'bg-destructive/10'
                  }`}>
                    <div className={`text-3xl font-bold font-space-grotesk mb-1 ${
                      analysis.riskLevel === 'low' ? 'text-primary' :
                      analysis.riskLevel === 'medium' ? 'text-orange-500' :
                      'text-destructive'
                    }`}>
                      {analysis.riskLevel.toUpperCase()}
                    </div>
                    <p className="text-sm text-muted-foreground">Overall Risk</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* AI Insights */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                AI Insights & Recommendations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    Strengths
                  </h4>
                  <ul className="space-y-1 text-sm text-muted-foreground ml-6">
                    <li>• Well-documented baseline methodology with clear assumptions</li>
                    <li>• Comprehensive monitoring plan with appropriate frequency</li>
                    <li>• Strong stakeholder consultation process documented</li>
                  </ul>
                </div>
                
                <div className="p-4 rounded-lg bg-orange-500/5 border border-orange-500/20">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-orange-500" />
                    Areas for Improvement
                  </h4>
                  <ul className="space-y-1 text-sm text-muted-foreground ml-6">
                    <li>• Consider providing additional evidence for additionality claims</li>
                    <li>• Leakage assessment could benefit from more detailed analysis</li>
                    <li>• Update monitoring equipment specifications for clarity</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
