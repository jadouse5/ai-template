export function ProcessingState() {
  return (
    <div className="flex flex-col items-center justify-center py-12 gap-6">
      <div className="relative w-14 h-14">
        <div className="absolute inset-0 rounded-full border-4 border-teal-100" />
        <div className="absolute inset-0 rounded-full border-4 border-teal-600 border-t-transparent animate-spin" />
      </div>

      <div className="text-center">
        <p className="text-base font-semibold text-blue-900">
          Génération du nouveau sourire par l&apos;IA...
        </p>
        <p className="text-sm text-gray-400 mt-1">Cela peut prendre quelques secondes</p>
      </div>

      <div className="w-full grid grid-cols-2 gap-4 mt-2">
        {["Avant", "Après"].map((label) => (
          <div key={label} className="space-y-2">
            <div className="h-52 bg-gray-100 rounded-xl animate-pulse" />
            <div className="h-3 bg-gray-100 rounded-full animate-pulse w-10 mx-auto" />
            <p className="text-center text-xs text-gray-300 font-medium">{label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
