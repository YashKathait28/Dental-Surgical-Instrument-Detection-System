"use client";

import useVideoSocket from "../hooks/useVideoSocket";
import { useRef, useState, useEffect } from "react";

export default function VideoFeed() {
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const [cameraOn, setCameraOn] = useState(false);
  const [facingMode, setFacingMode] = useState("user"); // user | environment

  const overlayRef = useRef(null);

  // Detect mobile device
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(/Android|iPhone/i.test(navigator.userAgent));
  }, []);

  async function startCamera(mode = facingMode) {
    stopCamera();

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: mode },
        audio: false,
      });

      streamRef.current = stream;
      videoRef.current.srcObject = stream;
      setCameraOn(true);
    } catch (err) {
      console.error("Camera error:", err);
    }
  }

  function drawDetections(detections) {
  const canvas = overlayRef.current;
  const video = videoRef.current;
  if (!canvas || !video) return;

  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;

  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  detections.forEach((det) => {
    const { x, y, w, h } = det.box;

    // Red box
    ctx.strokeStyle = "red";
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, w, h);

    // Label
    ctx.fillStyle = "red";
    ctx.font = "14px Arial";
    ctx.fillText(
      `${det.name} ${det.confidence}%`,
      x,
      y > 15 ? y - 5 : y + 15
    );
  });
}


  function stopCamera() {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }

    setCameraOn(false);
  }

  useVideoSocket(videoRef, cameraOn, drawDetections);

  function switchCamera() {
    if (!isMobile) return; // Prevent switching on laptop

    const newMode = facingMode === "user" ? "environment" : "user";
    setFacingMode(newMode);
    startCamera(newMode);
  }

  return (
    <div
      className="
        relative h-[450px]
        rounded-2xl overflow-hidden
        bg-black border border-white/10
        shadow-[0_0_40px_rgba(0,0,0,0.6)] mt-3
      "
    >
      {/* VIDEO */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className={`w-full h-full object-cover ${
          cameraOn ? "block" : "hidden"
        }`}
      />

      <canvas
        ref={overlayRef}
        className="absolute top-0 left-0 w-full h-full pointer-events-none"
      />

      {/* PLACEHOLDER */}
      {!cameraOn && (
        <div className="absolute font-medium inset-0 flex items-center justify-center text-gray-400">
          Camera is off
        </div>
      )}

      {/* CONTROLS */}
      <div
        className="
          absolute bottom-4 left-1/2 -translate-x-1/2
          flex items-center gap-3
          bg-black/60 backdrop-blur-md
          px-4 py-2 rounded-lg
          text-sm
        "
      >
        {!cameraOn ? (
          <button
            onClick={() => startCamera()}
            className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 rounded transition"
          >
            Start
          </button>
        ) : (
          <>
            <button
              onClick={stopCamera}
              className="px-4 py-1.5 bg-gray-700 hover:bg-gray-600 rounded transition"
            >
              Stop
            </button>

            {/* Show Switch Camera ONLY on mobile */}
            {isMobile && (
              <button
                onClick={switchCamera}
                className="px-4 py-1.5 bg-gray-700 hover:bg-gray-600 rounded transition"
              >
                Switch Camera
              </button>
            )}
          </>
        )}
      </div>

      {/* STATUS */}
      {cameraOn && (
        <div className="absolute top-3 left-3 text-xs text-green-500">
          ● Live
          {isMobile && (
            <span className="text-green-700">
              {" "}
              ({facingMode === "user" ? "Front" : "Rear"})
            </span>
          )}
        </div>
      )}

      {/* Bottom info */}
      {cameraOn && (
        <div className="absolute bottom-3 left-3 z-20 text-xs text-gray-800">
          1280×720 • Live
        </div>
      )}
    </div>
  );
}
