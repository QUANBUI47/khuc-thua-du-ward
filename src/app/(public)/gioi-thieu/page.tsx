import { About } from "@/components/gioi-thieu";

export default function AboutPage() {
  return (
    <div className="flex flex-col items-center justify-center overflow-hidden relative">
      <div
        className="min-h-[500px] bg-cover bg-center flex items-center justify-center relative overflow-hidden w-full max-w-[100vw]"
        style={{
          backgroundImage: "url('/images/banner1.jpg')",
          clipPath: "inset(0)",
        }}
      >
        <div
          className="absolute inset-0 z-0"
          style={{
            background: "rgba(0, 0, 0, 0.4)",
          }}
        />
        <div className="relative z-10 flex flex-col items-center justify-center text-center pt-[120px] pb-[80px] min-h-[500px]">
          <h1 className="text-5xl font-bold mb-4 text-white drop-shadow-lg">
            Giới thiệu Xã Khúc Thừa Dụ
          </h1>
          <p className="text-2xl text-[#DAA520] drop-shadow-md">
            Nông thôn mới - Đô thị văn minh
          </p>
        </div>
      </div>
      <About />
    </div>
  );
}
