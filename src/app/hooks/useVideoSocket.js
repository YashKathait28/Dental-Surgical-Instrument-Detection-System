"use client";

import { useEffect, useRef } from "react";
import io from "socket.io-client";

export default function useVideoSocket(videoRef, enabled, onDetections) {
  const socketRef = useRef(null);
  const canvasRef = useRef(null);
 
  useEffect(() => {
    if (!enabled || !videoRef.current) return;

    // create hidden canvas
    canvasRef.current = document.createElement("canvas");

    // connect socket
    socketRef.current = io("http://localhost:5000");

    socketRef.current.on("connect", () => {
      console.log("Socket connected");
    });


    socketRef.current.on("detections", (data) => {
      onDetections(data.detections);
    });

    const interval = setInterval(captureFrame, 150);

    return () => {
      clearInterval(interval);
      socketRef.current.disconnect();
    };
  }, [enabled]);

  function captureFrame() {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0);

    canvas.toBlob(
      (blob) => {
        if (!blob || !socketRef.current) return;

        blob.arrayBuffer().then((buffer) => {
          socketRef.current.emit("frame", buffer);
        });
      },
      "image/jpeg",
      0.7
    );
  }
}
