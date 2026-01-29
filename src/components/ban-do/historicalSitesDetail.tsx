"use client";

import Link from "next/link";
import { MapPin } from "lucide-react";
import { Divider } from "@heroui/divider";
import { Button } from "@heroui/button";

export type HistoricalSiteDetail = {
  id: number;
  name: string;
  description: string;
  location: string;
  lat: number;
  lng: number;
  image: string;
};

type HistoricalSitesDetailProps = {
  site: HistoricalSiteDetail;
};

export default function HistoricalSitesDetail({
  site,
}: HistoricalSitesDetailProps) {
  return (
    <div className="flex flex-col items-center justify-center overflow-hidden relative">
      {/* Hero giống trang /ban-do nhưng dùng ảnh di tích */}
      <div
        className="min-h-[500px] bg-cover bg-center flex items-center justify-center relative overflow-hidden w-full max-w-[100vw]"
        style={{
          backgroundImage: `url('${site.image}')`,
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
            {site.name}
          </h1>
          <p className="text-2xl text-[#DAA520] drop-shadow-md flex items-center gap-2">
            <span>{site.location}</span>
          </p>
        </div>
      </div>

      {/* Nội dung chi tiết bên dưới hero */}
      <div className="w-full bg-white grid grid-cols-3 gap-[40px] items-center justify-center max-w-[1200px] py-[80px]">
        <div className="col-span-2 p-[30px] flex flex-col gap-[20px] rounded-[15px] bg-white shadow-lg">
          <div
            className="flex items-center justify-center w-full h-[500px] rounded-[15px] shrink-0"
            style={{
              backgroundImage: `url(${site.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          <div className="text-[28px] font-bold text-[#0D47A1]">
            {site.name}
          </div>
          <div className="flex items-center gap-[10px]">
            <MapPin className="shrink-0 text-[#495057]" size={16} />
            <span className="text-[17px] font-medium text-[#777777]">
              {site.location}
            </span>
          </div>
          <Divider className="w-full" />
          <div className="text-[16px] font-normal text-[#495057]">
            {site.description}
          </div>
        </div>
        <div className="col-span-1 flex flex-col gap-[15px] bg-white">
          <div className="p-[30px] rounded-[15px] bg-white shadow-lg flex flex-col text-start gap-5">
            <div className="text-[20px] font-bold text-[#0D47A1]">
              Thông tin di tích
            </div>
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-[17px] font-medium text-[#333333] shrink-0 whitespace-nowrap">
                Địa điểm:
              </span>
              <span className="text-[17px] font-medium text-[#777777] truncate">
                {site.location}
              </span>
            </div>
            <Divider className="w-full" />
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-[17px] font-medium text-[#333333] shrink-0 whitespace-nowrap">
                Loại di tích:
              </span>
              <span className="text-[17px] font-medium text-[#777777] truncate">
                Di tích lịch sử-Văn hóa
              </span>
            </div>
          </div>
          <div className="p-[30px] rounded-[15px] bg-white shadow-lg flex flex-col text-start gap-5">
            <div className="text-[20px] font-bold text-[#0D47A1]">
              Xem trên bản đồ
            </div>
            <Link
              className="w-full"
              href={`/ban-do/full?lat=${site.lat}&lng=${site.lng}&zoom=18`}
            >
              <Button
                className="text-[14px] bg-[#337AB7] text-white px-3 py-[6px] rounded-[10px]"
                color="primary"
                variant="solid"
              >
                Xem vị trí trên bản đồ
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
