"use client"

import { useState } from "react"
import { UploadBox } from "@/components/upload-box"
import { AIResult } from "@/components/ai-result"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { toast } from "@/hooks/use-toast"
import { Loader2 } from "lucide-react"

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<{ score: number; good: string[]; improve: string[] } | null>(null)

  const handleAnalyze = async () => {
    if (!file) return toast({ title: "No image selected", description: "Please upload an image first." })
    setLoading(true)
    // Simulate AI API call
    setTimeout(() => {
      const score = Math.floor(60 + Math.random() * 40)
      setResult({
        score,
        good: ["High-contrast subject", "Clear focal point", "On-brand colors"],
        improve: ["Crop excess background", "Add concise CTA"],
      })
      setLoading(false)
      toast({ title: "Analysis complete", description: "AI insights are ready." })
    }, 1000)
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <Card className="rounded-xl border bg-background/60 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <CardHeader>
          <CardTitle>Upload Image</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <UploadBox
            onFile={(f, url) => {
              setFile(f)
              setPreview(url)
              setResult(null)
            }}
          />
          <div className="flex items-center gap-3">
            <Button
              onClick={handleAnalyze}
              className="rounded-xl bg-gradient-to-r from-blue-600 to-teal-500 text-white"
              disabled={!file || loading}
            >
              {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              Analyze Post
            </Button>
            {preview ? (
              <span className="text-sm text-muted-foreground">Selected: {file?.name}</span>
            ) : (
              <span className="text-sm text-muted-foreground">Drag & drop or click to upload</span>
            )}
          </div>
        </CardContent>
      </Card>

      {preview ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Card className="rounded-xl">
            <CardHeader>
              <CardTitle>Preview</CardTitle>
            </CardHeader>
            <CardContent>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={preview || "/placeholder.svg?height=320&width=480&query=uploaded%20preview"}
                alt="Uploaded preview image"
                className="h-auto w-full rounded-lg border object-cover"
              />
            </CardContent>
          </Card>

          <AIResult
            score={result?.score ?? null}
            good={result?.good ?? []}
            improve={result?.improve ?? []}
            loading={loading}
          />
        </div>
      ) : null}
    </div>
  )
}
