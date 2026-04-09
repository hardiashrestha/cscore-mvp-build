'use client'

import { useState } from 'react'
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Play, Pause, Volume2, VolumeX, Maximize } from "lucide-react"

export default function DemoPage() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-space-grotesk mb-6">
              See CScore{" "}
              <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                in action
              </span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Watch how our AI analyzes carbon credit documents in real-time
            </p>
          </div>

          {/* Video Player */}
          <div className="max-w-5xl mx-auto mb-16">
            <Card className="overflow-hidden border-2">
              <CardContent className="p-0">
                <div className="relative aspect-video bg-muted flex items-center justify-center">
                  {/* Placeholder for video */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5" />
                  <div className="relative z-10 text-center">
                    <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 cursor-pointer hover:scale-110 transition-transform">
                      {isPlaying ? (
                        <Pause className="w-10 h-10 text-primary-foreground" />
                      ) : (
                        <Play className="w-10 h-10 text-primary-foreground ml-1" />
                      )}
                    </div>
                    <p className="text-muted-foreground">Demo video coming soon</p>
                  </div>
                  
                  {/* Video Controls */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Button 
                          size="sm" 
                          variant="ghost" 
                          className="text-white hover:bg-white/20"
                          onClick={() => setIsPlaying(!isPlaying)}
                        >
                          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                        </Button>
                        <Button 
                          size="sm" 
                          variant="ghost" 
                          className="text-white hover:bg-white/20"
                          onClick={() => setIsMuted(!isMuted)}
                        >
                          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                        </Button>
                        <span className="text-white text-sm">0:00 / 2:30</span>
                      </div>
                      <Button 
                        size="sm" 
                        variant="ghost" 
                        className="text-white hover:bg-white/20"
                      >
                        <Maximize className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Features Highlight */}
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold font-space-grotesk mb-8 text-center">
              What you will see in the demo
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-primary mb-2">01</div>
                  <h3 className="font-semibold mb-2">Document Upload</h3>
                  <p className="text-sm text-muted-foreground">
                    Simple drag-and-drop interface for uploading carbon credit PDD documents
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-primary mb-2">02</div>
                  <h3 className="font-semibold mb-2">AI Processing</h3>
                  <p className="text-sm text-muted-foreground">
                    Watch our IndicBERT model analyze the document structure and content
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-primary mb-2">03</div>
                  <h3 className="font-semibold mb-2">Quality Scoring</h3>
                  <p className="text-sm text-muted-foreground">
                    See how we generate comprehensive quality scores across multiple dimensions
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-primary mb-2">04</div>
                  <h3 className="font-semibold mb-2">Risk Detection</h3>
                  <p className="text-sm text-muted-foreground">
                    Automatic identification of potential issues and risk flags in the documentation
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* CTA */}
          <div className="max-w-4xl mx-auto mt-16 text-center">
            <h2 className="text-2xl font-bold font-space-grotesk mb-4">
              Ready to try it yourself?
            </h2>
            <p className="text-muted-foreground mb-8">
              Start analyzing your carbon credit documents today
            </p>
            <Button size="lg" asChild>
              <a href="/register">Get Started for Free</a>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
