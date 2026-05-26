export default function DetectionCard({ data }) {
  const color =
    data.confidence > 90 ? "bg-green-500"
    : data.confidence > 80 ? "bg-yellow-500"
    : "bg-red-500"

  return (
    <div className="min-w-[220px] bg-[#0b1220] p-4 rounded-xl
      border border-white/10">
      <div className="flex justify-between mb-2 text-sm">
        <span>{data.name}</span>
        <span className="text-gray-400">{data.confidence}%</span>
      </div>

      <div className="w-full h-2.5 bg-gray-700 rounded">
        <div
          className={`${color} h-2.5 rounded`}
          style={{ width: `${data.confidence}%` }}
        />
      </div>
    </div>
  )
}
