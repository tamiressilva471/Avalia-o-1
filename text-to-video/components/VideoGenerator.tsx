"use client";

import { useState, useRef, useEffect } from "react";

interface DrawingShape {
  type: "circle" | "square" | "triangle" | "star" | "heart";
  x: number;
  y: number;
  size: number;
  color: string;
  rotation: number;
  velocity: { x: number; y: number };
}

export default function VideoGenerator() {
  const [text, setText] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const animationFrameRef = useRef<number | undefined>(undefined);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const colors = [
    "#FF6B6B", "#4ECDC4", "#45B7D1", "#FFA07A", "#98D8C8",
    "#F7DC6F", "#BB8FCE", "#85C1E2", "#F8B739", "#52B788"
  ];

  const drawShape = (
    ctx: CanvasRenderingContext2D,
    shape: DrawingShape
  ) => {
    ctx.save();
    ctx.translate(shape.x, shape.y);
    ctx.rotate(shape.rotation);
    ctx.fillStyle = shape.color;
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 3;

    switch (shape.type) {
      case "circle":
        ctx.beginPath();
        ctx.arc(0, 0, shape.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        break;

      case "square":
        ctx.fillRect(-shape.size, -shape.size, shape.size * 2, shape.size * 2);
        ctx.strokeRect(-shape.size, -shape.size, shape.size * 2, shape.size * 2);
        break;

      case "triangle":
        ctx.beginPath();
        ctx.moveTo(0, -shape.size);
        ctx.lineTo(shape.size, shape.size);
        ctx.lineTo(-shape.size, shape.size);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        break;

      case "star":
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
          const angle = (Math.PI * 2 * i) / 5 - Math.PI / 2;
          const x = Math.cos(angle) * shape.size;
          const y = Math.sin(angle) * shape.size;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
          
          const innerAngle = angle + Math.PI / 5;
          const innerX = Math.cos(innerAngle) * (shape.size * 0.5);
          const innerY = Math.sin(innerAngle) * (shape.size * 0.5);
          ctx.lineTo(innerX, innerY);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        break;

      case "heart":
        ctx.beginPath();
        const topCurveHeight = shape.size * 0.3;
        ctx.moveTo(0, topCurveHeight);
        ctx.bezierCurveTo(
          0, 0,
          -shape.size / 2, 0,
          -shape.size / 2, topCurveHeight
        );
        ctx.bezierCurveTo(
          -shape.size / 2, (topCurveHeight + shape.size) / 2,
          0, (topCurveHeight + shape.size) / 1.5,
          0, shape.size
        );
        ctx.bezierCurveTo(
          0, (topCurveHeight + shape.size) / 1.5,
          shape.size / 2, (topCurveHeight + shape.size) / 2,
          shape.size / 2, topCurveHeight
        );
        ctx.bezierCurveTo(
          shape.size / 2, 0,
          0, 0,
          0, topCurveHeight
        );
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        break;
    }

    ctx.restore();
  };

  const generateVideo = async () => {
    if (!text.trim() || !canvasRef.current) return;

    setIsGenerating(true);
    setVideoUrl(null);
    chunksRef.current = [];

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = 1280;
    canvas.height = 720;

    const words = text.trim().split(/\s+/);
    const shapes: DrawingShape[] = [];
    const shapeTypes: DrawingShape["type"][] = ["circle", "square", "triangle", "star", "heart"];

    words.forEach((word, index) => {
      const numShapes = Math.min(word.length, 5);
      for (let i = 0; i < numShapes; i++) {
        shapes.push({
          type: shapeTypes[Math.floor(Math.random() * shapeTypes.length)],
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: 20 + Math.random() * 40,
          color: colors[Math.floor(Math.random() * colors.length)],
          rotation: Math.random() * Math.PI * 2,
          velocity: {
            x: (Math.random() - 0.5) * 3,
            y: (Math.random() - 0.5) * 3,
          },
        });
      }
    });

    const stream = canvas.captureStream(30);
    const mediaRecorder = new MediaRecorder(stream, {
      mimeType: "video/webm;codecs=vp9",
      videoBitsPerSecond: 2500000,
    });

    mediaRecorderRef.current = mediaRecorder;

    mediaRecorder.ondataavailable = (event) => {
      if (event.data.size > 0) {
        chunksRef.current.push(event.data);
      }
    };

    mediaRecorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: "video/webm" });
      const url = URL.createObjectURL(blob);
      setVideoUrl(url);
      setIsGenerating(false);
      setIsPlaying(false);
    };

    mediaRecorder.start();

    let frame = 0;
    const totalFrames = 180;
    let currentWordIndex = 0;
    const framesPerWord = Math.floor(totalFrames / words.length);

    const animate = () => {
      ctx.fillStyle = "#1a1a2e";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      shapes.forEach((shape) => {
        shape.x += shape.velocity.x;
        shape.y += shape.velocity.y;
        shape.rotation += 0.02;

        if (shape.x < 0 || shape.x > canvas.width) shape.velocity.x *= -1;
        if (shape.y < 0 || shape.y > canvas.height) shape.velocity.y *= -1;

        shape.x = Math.max(0, Math.min(canvas.width, shape.x));
        shape.y = Math.max(0, Math.min(canvas.height, shape.y));

        drawShape(ctx, shape);
      });

      currentWordIndex = Math.floor(frame / framesPerWord);
      if (currentWordIndex < words.length) {
        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 72px Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.shadowColor = "rgba(0, 0, 0, 0.5)";
        ctx.shadowBlur = 10;
        ctx.fillText(words[currentWordIndex], canvas.width / 2, canvas.height / 2);
        ctx.shadowBlur = 0;
      }

      frame++;

      if (frame < totalFrames) {
        animationFrameRef.current = requestAnimationFrame(animate);
      } else {
        mediaRecorder.stop();
      }
    };

    animate();
  };

  const downloadVideo = () => {
    if (!videoUrl) return;

    const a = document.createElement("a");
    a.href = videoUrl;
    a.download = "texto-para-video.webm";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  useEffect(() => {
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      if (videoUrl) {
        URL.revokeObjectURL(videoUrl);
      }
    };
  }, [videoUrl]);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
        <div className="mb-6">
          <label htmlFor="text-input" className="block text-lg font-semibold text-gray-700 mb-3">
            Digite seu texto
          </label>
          <textarea
            id="text-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Digite o texto que você quer transformar em vídeo..."
            className="w-full h-32 px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 text-gray-800 resize-none"
            disabled={isGenerating}
          />
        </div>

        <button
          onClick={generateVideo}
          disabled={!text.trim() || isGenerating}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-4 px-6 rounded-lg hover:from-purple-700 hover:to-pink-700 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
        >
          {isGenerating ? "Gerando Vídeo..." : "Gerar Vídeo"}
        </button>
      </div>

      <canvas
        ref={canvasRef}
        className="hidden"
      />

      {videoUrl && (
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Seu Vídeo</h2>
          <video
            ref={videoRef}
            src={videoUrl}
            controls
            className="w-full rounded-lg mb-4"
          />
          <button
            onClick={downloadVideo}
            className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold py-4 px-6 rounded-lg hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 transform hover:scale-105"
          >
            Baixar Vídeo
          </button>
        </div>
      )}
    </div>
  );
}
