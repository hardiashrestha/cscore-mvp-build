'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Brain, Shield, Zap, FileCheck, TrendingUp, Globe } from 'lucide-react'

const features = [
  {
    icon: Brain,
    title: 'AI-Powered Analysis',
    description: 'Advanced IndicBERT and transformer models analyze every detail of your carbon credit documents with unprecedented accuracy.',
  },
  {
    icon: Zap,
    title: '60-Second Results',
    description: 'Get comprehensive quality scores and risk assessments in just one minute, accelerating your verification process.',
  },
  {
    icon: Shield,
    title: 'Risk Flag Detection',
    description: 'Automatically identify potential issues, inconsistencies, and red flags in carbon credit documentation.',
  },
  {
    icon: FileCheck,
    title: 'PDD Verification',
    description: 'Thorough analysis of Project Design Documents ensuring compliance with international standards.',
  },
  {
    icon: TrendingUp,
    title: 'Quality Scoring',
    description: 'Comprehensive scoring system that evaluates additionality, permanence, leakage, and measurement accuracy.',
  },
  {
    icon: Globe,
    title: 'Global Standards',
    description: 'Compatible with Verra, Gold Standard, and other major carbon credit certification bodies.',
  },
]

export function Features() {
  return (
    <section id="features" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-space-grotesk mb-4">
            Everything you need to verify{' '}
            <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              carbon credits
            </span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Powerful AI features designed for carbon market professionals, investors, and verifiers.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card
                key={index}
                className="border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 group"
              >
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold font-space-grotesk mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
