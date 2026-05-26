export default function FooterBar({
  resolution = "1280×720",
  avg = 87,
  time = "15:04:50",
  status = "Active",
}) {
  return (
    <footer
      className="
        bottom-0 left-0 w-full z-50
        h-12
        px-10
        backdrop-blur-md bg-white/5
        border-t border-white/10
        flex items-center
        text-xs text-gray-400 mt-13
      "
    >
      <div className="w-full flex items-center justify-between">
        <span>{resolution} • {status}</span>

        <span className="text-gray-300">
          YOLO v8 • Avg {avg}%
        </span>

        <span className="text-gray-300">{time}</span>
      </div>
    </footer>
  )
}
