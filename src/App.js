import React, { useRef, useEffect } from "react";

function App() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "/jsmpeg.min.js";
    script.onload = () => {
      console.log("JSMpeg loaded!");
      if (canvasRef.current) {
        new window.JSMpeg.Player("ws://192.168.100.9:9999", {
          canvas: canvasRef.current,
          autoplay: true,
          audio: false,
        });

      }
    };
    document.body.appendChild(script);
  }, []);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        backgroundColor: "#121212",
        color: "#00ff88",
        fontFamily: "Consolas, monospace",
      }}
    >
      <h1>ESP32 RTSP Camera Feed (720p)</h1>
      <canvas
        ref={canvasRef}
        style={{
          border: "2px solid #00ff88",
          borderRadius: "10px",
          width: "1280px",
          height: "720px",
          marginTop: "20px",
        }}
      />
      <p>Streaming via RTSP → WebSocket → JSMpeg</p>
    </div>
  );
}

export default App;
