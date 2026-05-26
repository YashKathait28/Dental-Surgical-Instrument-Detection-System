import DetectionCard from "./DetectionCard"

export default function DetectionPanel({ detections = [] }) {
  return (
    <aside
      className="
        bg-white/5 backdrop-blur-md
        border border-white/10 rounded-2xl
        p-4 space-y-4
        max-h-[450px] md:h-[450px]
        overflow-y-auto no-scrollbar
        scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent mt-3
      "
    >
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="font-semibold">Detected Instruments</h2>
        <span className="text-xs bg-blue-600 px-2 py-1 rounded">
          {detections.length} Found
        </span>
      </div>

      {/* Stats */}
      <div className="flex gap-4 text-xs text-gray-400">
        <span>Avg: 87%</span>
        <span>6 General</span>
        <span className="text-blue-400">4 Lap</span>
      </div>

      {/* Scrollable list */}
      <div className="space-y-4">
        {detections.length === 0 ? (
          <p className="text-sm text-gray-400">
            Waiting for detections…
          </p>
        ) : (
          detections.map((item, index) => (
            <DetectionCard key={index} data={item} />
          ))
        )}
      </div>
    </aside>
  )
}
