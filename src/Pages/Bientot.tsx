

export default function Bientot({titre}: {titre: string}) {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <p className="text-lg font-bold text-slate-400">{titre} : bientôt</p>
    </div>
  )
}
