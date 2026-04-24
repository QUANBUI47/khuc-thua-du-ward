"use client";

import {
  AboutPreview,
  ContactPreview,
  NewsPreview,
  ProjectPreview,
} from "@/components/sections";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center overflow-hidden relative">
      <div
        className="min-h-screen bg-cover bg-center flex items-center justify-center relative overflow-hidden w-full max-w-[100vw]"
        style={{
          backgroundImage: "url('/images/banner1.jpg')",
          clipPath: "inset(0)",
        }}
      >
        <div id="awan1" style={{ backgroundImage: "url('/images/m1.png')" }} />
        <div id="awan2" style={{ backgroundImage: "url('/images/m2.png')" }} />
        <div id="awan3" style={{ backgroundImage: "url('/images/m3.png')" }} />
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 min-h-screen">
          <h1 className="text-[90px] font-bold mb-4 text-white drop-shadow-lg">
            XÃ KHÚC THỪA DỤ
          </h1>
          <p className="text-[50px] text-[#DAA520] drop-shadow-md">
            NÔNG THÔN MỚI - ĐÔ THỊ VĂN MINH
          </p>
        </div>
        <div className="absolute bottom-4 right-4 text-white">Tao conflict o feature A + B</div>
      </div>
      <AboutPreview />
      <NewsPreview />
      <ProjectPreview />
      <ContactPreview />
    </div>
  );
}
