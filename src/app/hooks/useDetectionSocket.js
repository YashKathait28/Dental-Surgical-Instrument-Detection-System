"use client"

import { useEffect, useState } from "react"

export default function useDetectionSocket() {
  const [data, setData] = useState({
    detections: [],
    avgConfidence: 0,
    resolution: "1280×720",
    status: "Idle",
    timestamp: "--:--:--",
  })

  useEffect(() => {
    // backend WebSocket URL 
    const socket = new WebSocket("ws://localhost:8080")

    socket.onopen = () => {
      console.log("WebSocket connected")
    } 

    socket.onmessage = (event) => {
      const payload = JSON.parse(event.data)
      setData(payload)
    }

    socket.onerror = (err) => {
      console.error("WebSocket error", err)
    }

    socket.onclose = () => {
      console.log("WebSocket disconnected")
    }

    return () => socket.close()
  }, [])

  return data
}
