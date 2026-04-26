import Link from "next/link"
import { useRouter } from "next/router"
import { Users, Clock, Settings, Smile } from "lucide-react"

const NAV_ITEMS = [
  { icon: Users, label: "Nouveau Patient", href: "/dentify" },
  { icon: Clock, label: "Historique", href: "/dentify/historique" },
  { icon: Settings, label: "Paramètres", href: "/dentify/parametres" },
]

export function Sidebar() {
  const router = useRouter()

  return (
    <aside className="w-60 bg-white border-r border-gray-100 flex flex-col min-h-screen flex-shrink-0">
      <div className="px-6 py-6 border-b border-gray-100">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-teal-600 rounded-xl flex items-center justify-center shadow-sm">
            <Smile className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-blue-900 tracking-tight">Dentify</span>
        </div>
        <p className="text-xs text-gray-400 mt-1.5 ml-11">Simulation IA dentaire</p>
      </div>

      <nav className="flex-1 px-3 py-5 space-y-1">
        {NAV_ITEMS.map(({ icon: Icon, label, href }) => {
          const isActive = router.pathname === href
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-teal-50 text-teal-700 border border-teal-100"
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-800"
              }`}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              {label}
            </Link>
          )
        })}
      </nav>

      <div className="px-6 py-4 border-t border-gray-100">
        <p className="text-xs text-gray-400">Version MVP 1.0</p>
      </div>
    </aside>
  )
}
