"use client";

import { useState } from "react";
import VideoGenerator from "@/components/VideoGenerator";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <main className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Texto para Vídeo Desenho
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Transforme seu texto em um vídeo animado com desenhos coloridos e dinâmicos
          </p>
        </div>
        
        <VideoGenerator />
      </main>
      
      <footer className="text-center py-8 text-gray-500">
        <p>Criado com Next.js, React e Canvas API</p>
      </footer>
    </div>
  );
}
