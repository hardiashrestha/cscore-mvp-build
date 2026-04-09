'use client'

import { useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Upload, FileText, X, Loader2 } from 'lucide-react'

export function FileUploader() {
  const router = useRouter()
  const [file, setFile] = useState<File | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [isUploading, setIsUploading] = useState(false)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)

    const droppedFile = e.dataTransfer.files[0]
    if (droppedFile && droppedFile.type === 'application/pdf') {
      setFile(droppedFile)
    } else {
      alert('Please upload a PDF file')
    }
  }, [])

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile && selectedFile.type === 'application/pdf') {
      setFile(selectedFile)
    } else {
      alert('Please upload a PDF file')
    }
  }

  const handleRemoveFile = () => {
    setFile(null)
  }

  const handleUpload = async () => {
    if (!file) return

    setIsUploading(true)

    // Mock upload and analysis - in production, this would:
    // 1. Upload file to your backend (FastAPI)
    // 2. Trigger AI analysis with IndicBERT
    // 3. Get results and store them
    
    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Create mock analysis result
    const analysisId = Math.random().toString(36).substr(2, 9)
    const mockScore = Math.floor(Math.random() * 30) + 65 // 65-95 score
    const riskLevel = mockScore >= 85 ? 'low' : mockScore >= 70 ? 'medium' : 'high'

    const analysis = {
      id: analysisId,
      fileName: file.name,
      uploadDate: new Date().toLocaleDateString(),
      status: 'completed' as const,
      score: mockScore,
      riskLevel: riskLevel as 'low' | 'medium' | 'high',
      fileSize: file.size,
      processingTime: '58s',
      uploadTimestamp: Date.now()
    }

    // Save to localStorage
    const existingAnalyses = JSON.parse(localStorage.getItem('cscore_analyses') || '[]')
    existingAnalyses.unshift(analysis)
    localStorage.setItem('cscore_analyses', JSON.stringify(existingAnalyses))

    // Navigate to results page
    router.push(`/results/${analysisId}`)
  }

  return (
    <div>
      <Card
        className={`border-2 border-dashed transition-all ${
          isDragging
            ? 'border-primary bg-primary/5'
            : 'border-border hover:border-primary/50'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <CardContent className="p-8">
          {!file ? (
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Upload className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">
                Drag and drop your PDF here
              </h3>
              <p className="text-sm text-muted-foreground mb-6">
                or click to browse from your computer
              </p>
              <label htmlFor="file-upload">
                <Button asChild variant="outline">
                  <span className="cursor-pointer">Browse Files</span>
                </Button>
              </label>
              <input
                id="file-upload"
                type="file"
                accept=".pdf"
                onChange={handleFileSelect}
                className="hidden"
              />
            </div>
          ) : (
            <div className="space-y-4">
              {/* File Preview */}
              <div className="flex items-center gap-4 p-4 rounded-lg bg-muted">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium truncate">{file.name}</h4>
                  <p className="text-sm text-muted-foreground">
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleRemoveFile}
                  disabled={isUploading}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>

              {/* Upload Button */}
              <Button
                onClick={handleUpload}
                disabled={isUploading}
                className="w-full"
                size="lg"
              >
                {isUploading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Analyzing Document...
                  </>
                ) : (
                  <>
                    <Upload className="w-5 h-5 mr-2" />
                    Analyze Document
                  </>
                )}
              </Button>

              {isUploading && (
                <div className="text-center text-sm text-muted-foreground">
                  <p>AI analysis in progress...</p>
                  <p className="mt-1">This usually takes about 60 seconds</p>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
