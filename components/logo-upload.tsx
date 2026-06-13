'use client'

import { useState } from 'react'
import { Upload, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'

interface LogoUploadProps {
  currentLogoUrl?: string
  onLogoUpdated?: (url: string) => void
}

export function LogoUpload({ currentLogoUrl, onLogoUpdated }: LogoUploadProps) {
  const [uploading, setUploading] = useState(false)
  const [logoUrl, setLogoUrl] = useState(currentLogoUrl)

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    try {
      const formData = new FormData()
      formData.append('file', file)

      const response = await fetch('/api/upload-logo', {
        method: 'POST',
        body: formData,
      })

      if (response.ok) {
        const data = await response.json()
        setLogoUrl(data.url)
        onLogoUpdated?.(data.url)
      }
    } catch (error) {
      console.error('Erro ao fazer upload:', error)
    } finally {
      setUploading(false)
    }
  }

  const handleDelete = async () => {
    try {
      const response = await fetch('/api/delete-logo', { method: 'DELETE' })
      if (response.ok) {
        setLogoUrl(undefined)
        onLogoUpdated?.('')
      }
    } catch (error) {
      console.error('Erro ao deletar logo:', error)
    }
  }

  return (
    <div className="flex flex-col gap-4">
      {logoUrl ? (
        <div className="flex items-start gap-4">
          <div className="relative w-24 h-24">
            <Image
              src={logoUrl}
              alt="Logo da clínica"
              width={96}
              height={96}
              className="rounded-lg object-contain"
            />
          </div>
          <div className="flex flex-col gap-2">
            <p className="text-sm text-muted-foreground">Logo atual</p>
            <Button
              variant="outline"
              size="sm"
              onClick={handleDelete}
              disabled={uploading}
              className="w-fit gap-2"
            >
              <X className="size-4" />
              Remover
            </Button>
          </div>
        </div>
      ) : (
        <div className="border-2 border-dashed border-primary/30 rounded-lg p-8 text-center hover:border-primary/50 transition-colors">
          <Upload className="size-8 text-muted-foreground mx-auto mb-2" />
          <p className="text-sm font-medium text-foreground mb-1">
            Arraste a logo aqui ou clique para selecionar
          </p>
          <p className="text-xs text-muted-foreground">
            Formatos: JPEG, PNG, WebP, SVG (máx. 5MB)
          </p>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/svg+xml"
            onChange={handleFileChange}
            disabled={uploading}
            className="hidden"
            id="logo-upload"
          />
          <label htmlFor="logo-upload" className="cursor-pointer">
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/svg+xml"
              onChange={handleFileChange}
              disabled={uploading}
              className="hidden"
            />
          </label>
        </div>
      )}
    </div>
  )
}
