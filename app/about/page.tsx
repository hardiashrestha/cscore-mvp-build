import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Target, Users, Award, Globe } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <div className="max-w-4xl mx-auto text-center mb-20">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-space-grotesk mb-6">
              Building trust in{" "}
              <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                carbon markets
              </span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              CScore is on a mission to bring transparency and reliability to carbon credit verification using cutting-edge AI technology. We help organizations make confident decisions in the fight against climate change.
            </p>
          </div>

          {/* Values */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Mission-Driven</h3>
                <p className="text-sm text-muted-foreground">
                  Accelerating climate action through trusted carbon credit verification
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">User-Focused</h3>
                <p className="text-sm text-muted-foreground">
                  Building tools that carbon market professionals actually need
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Excellence</h3>
                <p className="text-sm text-muted-foreground">
                  Maintaining the highest standards in AI accuracy and reliability
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Global Impact</h3>
                <p className="text-sm text-muted-foreground">
                  Supporting carbon markets worldwide with localized AI models
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Story Section */}
          <div className="max-w-4xl mx-auto mb-20">
            <h2 className="text-3xl font-bold font-space-grotesk mb-8 text-center">Our Story</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-muted-foreground mb-4 leading-relaxed">
                CScore was founded by a team of climate scientists, AI researchers, and carbon market experts who saw a critical need for faster, more reliable carbon credit verification.
              </p>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Traditional verification processes can take weeks or months, creating bottlenecks in carbon markets and slowing the transition to a low-carbon economy. We knew there had to be a better way.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Using advanced AI models including IndicBERT and state-of-the-art natural language processing, we built a platform that can analyze carbon credit documentation in seconds while maintaining the rigor and accuracy required for this critical work.
              </p>
            </div>
          </div>

          {/* Technology */}
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold font-space-grotesk mb-8 text-center">Our Technology</h2>
            <Card className="border-primary/20 bg-primary/5">
              <CardContent className="p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="font-semibold mb-3">AI Models</h3>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>IndicBERT for multilingual document analysis</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>Custom transformers for carbon credit verification</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>Continuous learning from expert feedback</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-3">Infrastructure</h3>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>Scalable cloud infrastructure on AWS</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>Enterprise-grade security and compliance</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>Real-time processing with 99.9% uptime</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
