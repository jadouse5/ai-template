import { Sun, AlignCenter, Crown, Plus } from "lucide-react"

export type Treatment = "blanchiment" | "alignement" | "facettes" | "implants"

interface TreatmentOption {
  id: Treatment
  label: string
  sublabel: string
  Icon: React.ComponentType<{ className?: string }>
}

const TREATMENTS: TreatmentOption[] = [
  {
    id: "blanchiment",
    label: "Blanchiment",
    sublabel: "Éclaircissement",
    Icon: Sun,
  },
  {
    id: "alignement",
    label: "Alignement",
    sublabel: "Invisalign / Bagues",
    Icon: AlignCenter,
  },
  {
    id: "facettes",
    label: "Facettes",
    sublabel: "Couronnes",
    Icon: Crown,
  },
  {
    id: "implants",
    label: "Implants",
    sublabel: "Remplacement",
    Icon: Plus,
  },
]

interface TreatmentToolbarProps {
  selected: Treatment | null
  onSelect: (treatment: Treatment) => void
}

export function TreatmentToolbar({ selected, onSelect }: TreatmentToolbarProps) {
  return (
    <div>
      <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
        Type de traitement
      </h3>
      <div className="grid grid-cols-2 gap-2.5">
        {TREATMENTS.map(({ id, label, sublabel, Icon }) => {
          const isSelected = selected === id
          return (
            <button
              key={id}
              onClick={() => onSelect(id)}
              className={`flex items-center gap-3 p-3 rounded-xl border-2 transition-all text-left ${
                isSelected
                  ? "border-teal-500 bg-teal-50 shadow-sm"
                  : "border-gray-100 bg-white hover:border-teal-200 hover:bg-teal-50/20"
              }`}
            >
              <div
                className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${
                  isSelected ? "bg-teal-600" : "bg-gray-100"
                }`}
              >
                <Icon
                  className={`w-4 h-4 transition-colors ${
                    isSelected ? "text-white" : "text-gray-500"
                  }`}
                />
              </div>
              <div className="min-w-0">
                <p
                  className={`text-sm font-semibold truncate ${
                    isSelected ? "text-teal-700" : "text-gray-800"
                  }`}
                >
                  {label}
                </p>
                <p className="text-xs text-gray-400 truncate">{sublabel}</p>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
