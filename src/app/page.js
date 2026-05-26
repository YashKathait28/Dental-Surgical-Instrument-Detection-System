import Header from "./components/HeaderBar"
import VideoFeed from "./components/VideoFeed"
import DetectionPanel from "./components/DetectionPanel"
import Footer from "./components/FooterBar"
import { detections } from "./data/Data" 
import ImageUpload from "./components/ImageUpload"

export default function Home() {
  return (
    <>
      <Header />

      <main
        className="
          pt-20 pb-12 px-4
          max-w-350 mx-auto
          grid grid-cols-1 gap-6
          lg:grid-cols-12
        "
      >
        <div className="lg:col-span-8">
          <VideoFeed />
          <ImageUpload />

        </div>

        <div className="lg:col-span-4">
          <DetectionPanel detections={detections} />
        </div>
      </main>

      <Footer
        resolution="1280×720"
        avg={87}
        time="15:04:50"
        status="Active"
      />
    </>
  )
}
