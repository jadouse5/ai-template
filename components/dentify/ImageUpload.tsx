import { useCallback } from "react"
import { useDropzone } from "react-dropzone"
import { Upload, ImagePlus } from "lucide-react"

interface ImageUploadProps {
  onUpload: (file: File, preview: string) => void
  uploadedImage?: string
}

export function ImageUpload({ onUpload, uploadedImage }: ImageUploadProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const file = acceptedFiles[0]
      if (!file) return
      const preview = URL.createObjectURL(file)
      onUpload(file, preview)
    },
    [onUpload]
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/jpeg": [".jpeg", ".jpg"],
      "image/png": [".png"],
      "image/webp": [".webp"],
    },
    maxFiles: 1,
  })

  if (uploadedImage) {
    return (
      <div
        {...getRootProps()}
        className="relative rounded-xl overflow-hidden border-2 border-teal-200 bg-gray-50 cursor-pointer group"
      >
        <input {...getInputProps()} />
        <img
          src={uploadedImage}
          alt="Photo du patient"
          className="w-full h-72 object-cover"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
          <div className="hidden group-hover:flex flex-col items-center gap-2 text-white">
            <ImagePlus className="w-7 h-7" />
            <span className="text-sm font-semibold">Changer la photo</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      {...getRootProps()}
      className={`border-2 border-dashed rounded-xl p-10 flex flex-col items-center justify-center gap-4 cursor-pointer transition-all min-h-72 ${
        isDragActive
          ? "border-teal-500 bg-teal-50"
          : "border-gray-200 bg-gray-50 hover:border-teal-400 hover:bg-teal-50/40"
      }`}
    >
      <input {...getInputProps()} />
      <div
        className={`w-16 h-16 rounded-full flex items-center justify-center transition-colors ${
          isDragActive ? "bg-teal-100" : "bg-white border border-gray-200"
        }`}
      >
        <Upload
          className={`w-7 h-7 transition-colors ${
            isDragActive ? "text-teal-600" : "text-gray-400"
          }`}
        />
      </div>
      <div className="text-center">
        <p className="text-base font-semibold text-blue-900">
          Uploadez la photo du sourire
        </p>
        <p className="text-sm text-gray-500 mt-1">
          {isDragActive
            ? "Déposez la photo ici..."
            : "Glissez-déposez ou cliquez pour sélectionner"}
        </p>
        <p className="text-xs text-gray-400 mt-2">JPG, PNG ou WEBP · Max 10 Mo</p>
      </div>
    </div>
  )
}
