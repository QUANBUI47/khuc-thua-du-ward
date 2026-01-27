import { Button } from "@heroui/button";
import Image from "next/image";
import { CircleAlert } from "lucide-react";
import Link from "next/link";

export default function NewsPreview() {
  return (
    <div className="w-full py-[80px] bg-white flex items-center justify-center">
      <div className="w-full max-w-[1200px] px-[15px]">
        <div className="flex flex-col items-start gap-[10px] pb-[40px]">
          <div className="text-[28px] font-semibold text-[#0D47A1]">
            Tin tức nổi bật
          </div>
          <div className="h-0.75 w-15 bg-[#0D47A1] rounded-[10px]"></div>
        </div>
        <div className="flex flex-col gap-[20px]">
          {/* ĐÂY LÀ PHẦN TIN TỨC NỔI BẬT SAU DÙNG API */}
          <div className="flex items-start justify-start gap-[30px]">
            <Image
              src="/images/new.jpg"
              alt="news1"
              width={220}
              height={165}
              className="object-cover rounded-[10px]"
            />
            <div className="text-[17px] text-[#6C757D]">
              NÔNG DÂN XÃ KHÚC THỪA DỤ TÍCH CỰC BẢO VỆ MÔI TRƯỜNG, LẬP THÀNH
              TÍCH CHÀO MỪNG ĐẠI HỘI TOÀN QUỐC LẦN THỨ XIV CỦA ĐẢNG.
            </div>
          </div>
          <div className="flex items-start justify-start gap-[30px]">
            <Image
              src="/images/new2.jpg"
              alt="news1"
              width={220}
              height={165}
              className="object-cover rounded-[10px]"
            />
            <div className="text-[17px] text-[#6C757D]">
              ĐẢNG ỦY XÃ KHÚC THỪA DỤ TRAO HUY HIỆU ĐẢNG, TỔNG KẾT CÔNG TÁC NĂM
              2025, TRIỂN KHAI NHIỆM VỤ NĂM 2026.
            </div>
          </div>
          <div className="flex items-start justify-start gap-[30px]">
            <Image
              src="/images/new3.jpg"
              alt="news1"
              width={220}
              height={165}
              className="object-cover rounded-[10px]"
            />
            <div className="text-[17px] text-[#6C757D]">
              UBND XÃ KHÚC THỪA DỤ CÔNG BỐ QUYẾT DỊNH BỔ NHIỆM PHÓ HIỆU TRƯỞNG
              TRƯỜNG THCS HỒNG PHÚC.
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center pt-[40px]">
          <Button
            variant="solid"
            startContent={<CircleAlert size={18} />}
            className="bg-[#0D47A1] hover:bg-[#0D47A1]/80 text-white text-base font-medium flex items-center justify-center gap-2 rounded-full px-5 py-5"
            as={Link}
            href="/tin-tuc"
          >
            XEM THÊM
          </Button>
        </div>
      </div>
    </div>
  );
}
