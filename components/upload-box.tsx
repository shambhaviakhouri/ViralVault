"use client"

import { useCallback, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { ImageUp, Loader2 } from "lucide-react"
import { toast } from "@/hooks/use-toast"

export function UploadBox({ onFile }: { onFile: (file: File, previewUrl: string) => void }) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragOver, setDragOver] = useState(false)
  const [uploading, setUploading] = useState(false)

  const handleFiles = useCallback(
    async (files: FileList | null) => {
      if (!files || files.length === 0) return
      const file = files[0]
      const url = URL.createObjectURL(file)
      // Integrate Cloudinary/Firebase upload here if needed.
      setUploading(true)
      setTimeout(() => {
        onFile(file, url)
        setUploading(false)
        toast({ title: "Upload complete", description: file.name })
      }, 600)
    },
    [onFile],
  )

  return (
    <div
      className={[
        "flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-8 text-center transition-colors",
        dragOver ? "border-blue-500 bg-blue-50/50 dark:bg-blue-950/20" : "border-muted-foreground/30",
      ].join(" ")}
      onDragOver={(e) => {
        e.preventDefault()
        setDragOver(true)
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={(e) => {
        e.preventDefault()
        setDragOver(false)
        handleFiles(e.dataTransfer.files)
      }}
      role="region"
      aria-label="Image upload dropzone"
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFiles(e.currentTarget.files)}
      />
      <ImageUp className="mb-2 h-8 w-8 text-blue-600" />
      <p className="text-sm text-muted-foreground">Drag & drop image here, or</p>
      <Button className="mt-3 rounded-xl" onClick={() => inputRef.current?.click()} disabled={uploading}>
        {uploading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
        Browse Files
      </Button>
    </div>
  )
}
