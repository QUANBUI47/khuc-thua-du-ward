import { Button } from "@heroui/button";
import { ArrowRight, CircleAlert } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function ProjectPreview() {
  return (
    <div className="w-full py-[80px] bg-white flex items-center justify-center">
      <div className="w-full max-w-[1200px] px-[15px]">
        <div className="flex flex-col items-center justify-center gap-[10px] pb-[40px]">
          <div className="text-[28px] font-semibold text-[#0D47A1]">
            Dự án & Công trình
          </div>
          <div className="h-0.75 w-15 bg-[#0D47A1] rounded-[10px]"></div>
          <div className="text-[17px] text-[#6C757D] text-center pt-[10px]">
            Những dự án đang triển khai tại xã Khúc Thừa Dụ
          </div>
        </div>
        <div className="grid grid-cols-3 gap-[20px]">
          {/* ĐÂY LÀ PHẦN DỰ ÁN & CÔNG TRÌNH SAU DÙNG API */}
          <div className="project-card flex flex-col gap-[40px] items-center justify-center">
            <div className="bg-[#0D47A1] rounded-full flex items-center justify-center w-[80px] h-[80px] text-white">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 12h18M3 6h18M3 18h18" />
              </svg>
            </div>
            <div className="flex flex-col gap-[15px] items-center justify-center text-center">
              <div className="text-[24px] font-semibold text-[#0D47A1]">
                Tuyến đường trục xã
              </div>
              <div className="text-[16px] text-[#6C757D]">
                Khởi công tháng 8/2025, dài 606,98m, kết nối khu trung tâm hành
                chính – giáo dục – dân cư với khu công nghiệp, tạo điều kiện
                thuận lợi cho giao thông và phát triển kinh tế.
              </div>
            </div>
          </div>
          <div className="project-card flex flex-col gap-[40px] items-center justify-center">
            <div className="bg-[#0D47A1] rounded-full flex items-center justify-center w-[80px] h-[80px] text-white">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 12h18M3 6h18M3 18h18" />
              </svg>
            </div>
            <div className="flex flex-col gap-[15px] items-center justify-center text-center">
              <div className="text-[24px] font-semibold text-[#0D47A1]">
                Tuyến đường trục xã
              </div>
              <div className="text-[16px] text-[#6C757D]">
                Khởi công tháng 8/2025, dài 606,98m, kết nối khu trung tâm hành
                chính – giáo dục – dân cư với khu công nghiệp, tạo điều kiện
                thuận lợi cho giao thông và phát triển kinh tế.
              </div>
            </div>
          </div>
          <div className="project-card flex flex-col gap-[40px] items-center justify-center">
            <div className="bg-[#0D47A1] rounded-full flex items-center justify-center w-[80px] h-[80px] text-white">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 12h18M3 6h18M3 18h18" />
              </svg>
            </div>
            <div className="flex flex-col gap-[15px] items-center justify-center text-center">
              <div className="text-[24px] font-semibold text-[#0D47A1]">
                Tuyến đường trục xã
              </div>
              <div className="text-[16px] text-[#6C757D]">
                Khởi công tháng 8/2025, dài 606,98m, kết nối khu trung tâm hành
                chính – giáo dục – dân cư với khu công nghiệp, tạo điều kiện
                thuận lợi cho giao thông và phát triển kinh tế.
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center pt-[40px]">
          <Button
            variant="solid"
            startContent={<ArrowRight size={18} />}
            className="bg-[#0D47A1] hover:bg-[#0D47A1]/80 text-white text-base font-medium flex items-center justify-center gap-2 rounded-full px-5 py-5"
            as={Link}
            href="/du-an"
          >
            XEM TẤT CẢ DỰ ÁN
          </Button>
        </div>
      </div>
    </div>
  );
}
