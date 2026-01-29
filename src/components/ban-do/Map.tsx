"use client";

import { Button } from "@heroui/button";
import { MapPin, SquareArrowOutUpRight } from "lucide-react";
import dynamic from "next/dynamic";

const LeafletMap = dynamic(() => import("./LeafletMap"), { ssr: false });

export default function Map() {
  const historicalSites = [
    {
      id: 1,
      name: "Đền thờ Khúc Thừa Dụ",
      description:
        "Đền thờ Khúc Thừa Dụ là công trình tín ngưỡng tưởng niệm vị anh hùng dân tộc Khúc Thừa Dụ – người đặt nền móng cho nền tự chủ của dân tộc Việt Nam đầu thế kỷ X. Đền là nơi nhân dân địa phương thể hiện lòng tri ân, đồng thời giáo dục truyền thống lịch sử và tinh thần yêu nước cho các thế hệ.",
      location: "Xã Khúc Thừa Dụ, thành phố Hải Phòng",
      lat: 20.866,
      lng: 106.316,
      image: "/images/khuc-thua-du.jpg",
    },
    {
      id: 2,
      name: "Đình Cúc Bồ",
      description:
        "Đình Cúc Bồ là công trình kiến trúc truyền thống của làng Cúc Bồ, gắn liền với đời sống văn hóa – tinh thần của cộng đồng dân cư. Đình là nơi thờ thành hoàng làng, đồng thời là trung tâm sinh hoạt văn hóa, tổ chức các nghi lễ, lễ hội và hội họp của nhân dân địa phương.",
      location: "Thôn Cúc Bồ, xã Khúc Thừa Dụ, thành phố Hải Phòng",
      lat: 20.862,
      lng: 106.312,
      image: "/images/cucbo.jpg",
    },
  ];

  return (
    <div className="w-full bg-white flex flex-col items-center justify-center">
      <div className="w-full max-w-[1200px] flex flex-col gap-[40px] py-[80px]">
        <div className="flex flex-col gap-5 items-center justify-center text-center">
          <div className="text-[36px] font-bold text-[#6C757D]">
            Bản đồ địa giới hành chính
          </div>
          <div className="text-[18px] font-medium text-[#6C757D]">
            Xã Khúc Thừa Dụ là đơn vị hành chính cấp xã thuộc thành phố Hải
            Phòng, được thành lập trên cơ sở sắp xếp các đơn vị hành chính cũ.
            Xã có vị trí địa lý thuận lợi, nằm ở khu vực phía tây nam thành phố.
          </div>
        </div>
        <div className="w-full">
          <LeafletMap
            center={[20.864, 106.314]}
            sites={historicalSites.map(
              ({ id, name, location, lat, lng, image }) => ({
                id,
                name,
                location,
                lat,
                lng,
                image,
              }),
            )}
            zoom={13}
          />
        </div>
      </div>
      <div className="w-full max-w-[1200px] flex flex-col gap-[40px] py-[80px]">
        <div className="flex flex-col gap-5 text-start">
          <div className="flex flex-col items-start gap-[10px]">
            <div className="text-[28px] font-semibold text-[#0D47A1]">
              Tin tức nổi bật
            </div>
            <div className="h-0.75 w-15 bg-[#0D47A1] rounded-[10px]" />
          </div>
          <div className="text-[16px] font-medium text-[#6C757D]">
            Các di tích lịch sử - văn hóa quan trọng của Xã Khúc Thừa Dụ được
            đánh dấu trên bản đồ
          </div>
        </div>
        <div className="flex flex-wrap gap-[30px] items-stretch">
          {historicalSites.map((site) => (
            <div
              key={site.id}
              className="site-carousel-item flex flex-col rounded-[15px] project-card max-w-[374px]"
            >
              <div
                className="flex items-center justify-center w-full h-[200px] rounded-t-[15px] shrink-0"
                style={{
                  backgroundImage: `url(${site.image})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
              <div className="flex flex-col gap-[30px] items-center justify-center p-[30px] flex-1 min-h-0">
                <div className="flex flex-col gap-[20px] items-center justify-center">
                  <div className="text-[24px] font-semibold text-[#0D47A1] text-center">
                    {site.name}
                  </div>
                  <div className="text-[16px] font-medium text-[#495057] text-start">
                    {site.description}
                  </div>
                  <div className="w-full flex items-start">
                    <div className="text-[14px] font-medium text-[#495057] flex items-center justify-center gap-[10px]">
                      <MapPin size={14} />
                      {site.location}
                    </div>
                  </div>
                </div>
                <Button
                  className="bg-[#0D47A1] hover:bg-[#0D47A1]/80 text-white text-base font-medium flex items-center justify-center gap-2 rounded-full px-5 py-5"
                  variant="solid"
                >
                  XEM TRÊN BẢN ĐỒ <SquareArrowOutUpRight size={16} />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
