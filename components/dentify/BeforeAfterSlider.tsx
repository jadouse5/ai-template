import { useState, useRef, useCallback } from "react"
import { MessageCircle, ArrowLeftRight } from "lucide-react"

interface BeforeAfterSliderProps {
  beforeImage: string
  afterImage: string
  treatmentLabel: string
  onShareWhatsApp: () => void
}

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  treatmentLabel,
  onShareWhatsApp,
}: BeforeAfterSliderProps) {
  const [sliderPos, setSliderPos] = useState(50)
  const containerRef = useRef<HTMLDivElement>(null)
  const isDragging = useRef(false)

  const updateSlider = useCallback((clientX: number) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const pos = Math.max(2, Math.min(98, ((clientX - rect.left) / rect.width) * 100))
    setSliderPos(pos)
  }, [])

  const handleMouseDown = () => {
    isDragging.current = true
  }
  const handleMouseUp = () => {
    isDragging.current = false
  }
  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging.current) updateSlider(e.clientX)
  }
  const handleTouchMove = (e: React.TouchEvent) => {
    updateSlider(e.touches[0].clientX)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
          Résultat de simulation
        </h3>
        <span className="text-xs bg-teal-100 text-teal-700 px-2.5 py-1 rounded-full font-semibold">
          {treatmentLabel}
        </span>
      </div>

      {/* Comparison slider */}
      <div
        ref={containerRef}
        className="relative rounded-2xl overflow-hidden select-none border border-gray-100 shadow-sm cursor-col-resize"
        style={{ height: 320 }}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
        onTouchStart={() => { isDragging.current = true }}
        onTouchEnd={() => { isDragging.current = false }}
      >
        {/* After image — full base layer */}
        <img
          src={afterImage}
          alt="Après traitement"
          className="absolute inset-0 w-full h-full object-cover"
          draggable={false}
        />

        {/* Before image — clipped to left of slider */}
        <img
          src={beforeImage}
          alt="Avant traitement"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
          draggable={false}
        />

        {/* Divider line */}
        <div
          className="absolute top-0 bottom-0 w-px bg-white/90 shadow-[0_0_8px_rgba(0,0,0,0.3)]"
          style={{ left: `${sliderPos}%` }}
        >
          {/* Handle */}
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white border-2 border-teal-500 shadow-lg flex items-center justify-center">
            <ArrowLeftRight className="w-4 h-4 text-teal-600" />
          </div>
        </div>

        {/* Labels */}
        <div className="absolute bottom-3 left-3 bg-black/50 text-white text-xs px-2 py-1 rounded-md backdrop-blur-sm font-semibold pointer-events-none">
          Avant
        </div>
        <div className="absolute bottom-3 right-3 bg-teal-600/80 text-white text-xs px-2 py-1 rounded-md backdrop-blur-sm font-semibold pointer-events-none">
          Après
        </div>
      </div>

      {/* Range input for fine control */}
      <input
        type="range"
        min={2}
        max={98}
        value={sliderPos}
        onChange={(e) => setSliderPos(Number(e.target.value))}
        className="w-full accent-teal-600 cursor-pointer"
        aria-label="Déplacer le curseur de comparaison"
      />

      {/* WhatsApp Share */}
      <button
        onClick={onShareWhatsApp}
        className="w-full flex items-center justify-center gap-2.5 bg-green-500 hover:bg-green-600 active:bg-green-700 text-white font-semibold py-3.5 rounded-xl transition-colors shadow-sm text-sm"
      >
        <MessageCircle className="w-5 h-5" />
        Partager via WhatsApp
      </button>
    </div>
  )
}
