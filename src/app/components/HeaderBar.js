export default function Header() {
  return (
    <header className="
      fixed top-0 left-0 w-full z-50
      px-6 py-3
      backdrop-blur-md bg-white/5
      border-b border-white/10
      flex justify-between items-center
    ">
      <div>
        <h1 className="text-lg font-semibold">
          Surgical Instrument Detection
        </h1>
        <p className="text-sm text-gray-400">
          Real-Time YOLO Detection System
        </p>
      </div>

      <div className="flex items-center gap-2 text-green-400 text-sm">
        <span className="h-2 w-2 rounded-full bg-green-400"></span>
        LIVE
      </div>
    </header>
  )
}
