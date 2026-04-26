import { useState } from "react"
import Head from "next/head"
import { Wand2 } from "lucide-react"
import { Sidebar } from "@/components/dentify/Sidebar"
import { ImageUpload } from "@/components/dentify/ImageUpload"
import { TreatmentToolbar, Treatment } from "@/components/dentify/TreatmentToolbar"
import { ProcessingState } from "@/components/dentify/ProcessingState"
import { BeforeAfterSlider } from "@/components/dentify/BeforeAfterSlider"

const TREATMENT_LABELS: Record<Treatment, string> = {
  blanchiment: "Blanchiment",
  alignement: "Alignement",
  facettes: "Facettes / Couronnes",
  implants: "Implants",
}

// Placeholder — replace with your AI backend call
async function generateSmileSimulation(
  _imageFile: File,
  _treatment: Treatment
): Promise<string> {
  // TODO: POST to /api/generate with imageFile and treatment, return result image URL
  // const form = new FormData()
  // form.append("image", _imageFile)
  // form.append("treatment", _treatment)
  // const res = await fetch("/api/generate", { method: "POST", body: form })
  // const data = await res.json()
  // return data.resultImageUrl
  await new Promise((resolve) => setTimeout(resolve, 2500))
  return "https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?w=800&q=80"
}

// Placeholder — replace with WhatsApp Business API
function shareViaWhatsApp(resultImageUrl: string, treatment: string) {
  // TODO: Integrate WhatsApp Business Cloud API for direct message sending
  const message = `Voici votre simulation Dentify pour le traitement "${treatment}" :\n${resultImageUrl}`
  const url = `https://wa.me/?text=${encodeURIComponent(message)}`
  window.open(url, "_blank", "noopener,noreferrer")
}

export default function DentifyPage() {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [uploadedPreview, setUploadedPreview] = useState<string | null>(null)
  const [selectedTreatment, setSelectedTreatment] = useState<Treatment | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [resultImage, setResultImage] = useState<string | null>(null)

  const handleUpload = (file: File, preview: string) => {
    setUploadedFile(file)
    setUploadedPreview(preview)
    setResultImage(null)
    setSelectedTreatment(null)
  }

  const handleGenerate = async () => {
    if (!uploadedFile || !selectedTreatment) return
    setIsProcessing(true)
    setResultImage(null)
    try {
      const result = await generateSmileSimulation(uploadedFile, selectedTreatment)
      setResultImage(result)
    } catch (err) {
      console.error("Échec de la génération :", err)
    } finally {
      setIsProcessing(false)
    }
  }

  const handleWhatsApp = () => {
    if (!resultImage || !selectedTreatment) return
    shareViaWhatsApp(resultImage, TREATMENT_LABELS[selectedTreatment])
  }

  const canGenerate = !!uploadedFile && !!selectedTreatment && !isProcessing

  return (
    <>
      <Head>
        <title>Dentify — Simulation Sourire IA</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="flex min-h-screen bg-gray-50">
        <Sidebar />

        <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
          <div className="max-w-5xl mx-auto">
            {/* Page header */}
            <div className="mb-7">
              <h1 className="text-2xl font-bold text-blue-900">Simulation Sourire IA</h1>
              <p className="text-sm text-gray-500 mt-1">
                Uploadez une photo du patient et sélectionnez un traitement pour générer
                une simulation avant/après.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
              {/* ── Left panel: Upload + Treatment ── */}
              <div className="lg:col-span-2 space-y-4">
                {/* Upload card */}
                <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                  <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
                    Photo du patient
                  </h2>
                  <ImageUpload
                    onUpload={handleUpload}
                    uploadedImage={uploadedPreview ?? undefined}
                  />
                </div>

                {/* Treatment + Generate — only visible after upload */}
                {uploadedPreview && (
                  <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm space-y-4">
                    <TreatmentToolbar
                      selected={selectedTreatment}
                      onSelect={setSelectedTreatment}
                    />

                    <button
                      onClick={handleGenerate}
                      disabled={!canGenerate}
                      className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all ${
                        canGenerate
                          ? "bg-teal-600 hover:bg-teal-700 active:bg-teal-800 text-white shadow-sm"
                          : "bg-gray-100 text-gray-400 cursor-not-allowed"
                      }`}
                    >
                      <Wand2 className="w-4 h-4" />
                      Générer la simulation
                    </button>
                  </div>
                )}
              </div>

              {/* ── Right panel: Results ── */}
              <div className="lg:col-span-3">
                <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm min-h-[420px] flex flex-col">
                  {isProcessing ? (
                    <ProcessingState />
                  ) : resultImage && uploadedPreview && selectedTreatment ? (
                    <BeforeAfterSlider
                      beforeImage={uploadedPreview}
                      afterImage={resultImage}
                      treatmentLabel={TREATMENT_LABELS[selectedTreatment]}
                      onShareWhatsApp={handleWhatsApp}
                    />
                  ) : (
                    <EmptyResultPlaceholder hasUpload={!!uploadedPreview} />
                  )}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  )
}

function EmptyResultPlaceholder({ hasUpload }: { hasUpload: boolean }) {
  return (
    <div className="flex flex-col items-center justify-center flex-1 py-16 text-center">
      <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4 border border-gray-100">
        <Wand2 className="w-7 h-7 text-gray-300" />
      </div>
      <p className="text-sm font-medium text-gray-400">
        {hasUpload
          ? "Sélectionnez un traitement, puis cliquez sur « Générer la simulation »"
          : "Uploadez une photo du patient pour commencer"}
      </p>
    </div>
  )
}
