'use client'

import { Upload, Cpu, BarChart3, CheckCircle } from 'lucide-react'

const steps = [
  {
    icon: Upload,
    title: 'Upload Document',
    description: 'Drag and drop your carbon credit PDD document in PDF format. We support documents from all major certification bodies.',
    step: '01',
  },
  {
    icon: Cpu,
    title: 'AI Analysis',
    description: 'Our advanced AI models powered by IndicBERT analyze the document structure, methodology, and claimed benefits.',
    step: '02',
  },
  {
    icon: BarChart3,
    title: 'Risk Assessment',
    description: 'Receive detailed quality scores across multiple dimensions and identification of potential risk factors.',
    step: '03',
  },
  {
    icon: CheckCircle,
    title: 'Get Results',
    description: 'Download comprehensive reports with actionable insights and share with your team or stakeholders.',
    step: '04',
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-space-grotesk mb-4">
            How CScore Works
          </h2>
          <p className="text-lg text-muted-foreground">
            Get from upload to insights in four simple steps
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {steps.map((item, index) => {
            const Icon = item.icon
            return (
              <div key={index} className="relative">
                {/* Connector Line - Desktop */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-16 left-[60%] w-full h-0.5 bg-gradient-to-r from-primary/30 to-transparent" />
                )}

                <div className="relative bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
                  {/* Step Number */}
                  <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold font-space-grotesk text-lg shadow-lg">
                    {item.step}
                  </div>

                  {/* Icon */}
                  <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold font-space-grotesk mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
