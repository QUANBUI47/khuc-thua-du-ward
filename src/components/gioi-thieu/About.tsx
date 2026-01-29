"use client";
import Image from "next/image";

export default function About() {
  const khucThuaDuData = [
    {
      id: 1,
      title: "Tổng quan",
      description:
        "Xã Khúc Thừa Dụ là một đơn vị hành chính cấp xã thuộc thành phố Hải Phòng, được thành lập theo chủ trương sắp xếp đơn vị hành chính năm 2025. Xã được đặt tên nhằm tôn vinh danh nhân lịch sử Khúc Thừa Dụ, thể hiện truyền thống “uống nước nhớ nguồn” của địa phương.",
    },
    {
      id: 2,
      title: "Vị trí địa lý",
      description:
        "Xã Khúc Thừa Dụ nằm ở khu vực phía nam thành phố Hải Phòng, tiếp giáp với các đơn vị hành chính lân cận trong và ngoài địa bàn thành phố. Vị trí địa lý thuận lợi tạo điều kiện cho giao lưu kinh tế, văn hóa và phát triển xã hội.",
    },
    {
      id: 3,
      title: "Dân số & Diện tích",
      description:
        "Xã Khúc Thừa Dụ có diện tích tự nhiên khoảng 28,79 km² và quy mô dân số hơn 33.000 người. Quy mô diện tích và dân số đáp ứng tiêu chuẩn sắp xếp đơn vị hành chính, là nền tảng cho sự phát triển ổn định và bền vững.",
    },
    {
      id: 4,
      title: "Truyền thống văn hóa",
      description:
        "Đời sống văn hóa của nhân dân xã Khúc Thừa Dụ gắn liền với phong tục, tập quán và sinh hoạt cộng đồng của cư dân đồng bằng Bắc Bộ. Các giá trị văn hóa truyền thống được gìn giữ và phát huy qua nhiều thế hệ.",
    },
    {
      id: 5,
      title: "Di tích & tín ngưỡng",
      description:
        "Trên địa bàn xã hiện còn các công trình tín ngưỡng và sinh hoạt văn hóa cộng đồng như đình, chùa, miếu làng, gắn bó mật thiết với đời sống tinh thần của nhân dân và góp phần bảo tồn bản sắc văn hóa địa phương.",
    },
    {
      id: 6,
      title: "Cảnh quan & môi trường",
      description:
        "Cảnh quan môi trường của xã ngày càng được quan tâm đầu tư với hệ thống giao thông nông thôn được chỉnh trang, cây xanh được trồng và chăm sóc, góp phần xây dựng diện mạo nông thôn khang trang, sạch đẹp.",
    },
    {
      id: 7,
      title: "Phát triển kinh tế – xã hội",
      description:
        "Sau khi được thành lập, xã Khúc Thừa Dụ tập trung ổn định tổ chức, từng bước đầu tư hạ tầng, phát triển kinh tế – xã hội và nâng cao đời sống vật chất, tinh thần cho nhân dân.",
    },
  ];

  return (
    <div className="w-full flex flex-col items-center justify-center">
      <div className="w-full max-w-[1200px] flex flex-col gap-[30px] pt-[80px] pb-[95px] items-center justify-center">
        <div className="w-full flex gap-[30px] items-center justify-center">
          <Image
            alt="logo"
            className="object-cover rounded-[10px]"
            height={376.88}
            src="/images/khuc-thua-du.jpg"
            width={670}
          />
          <div className="flex flex-col text-start justify-center">
            <div className="flex flex-col items-start gap-[10px] pb-[20px]">
              <div className="text-[28px] font-semibold text-[#0D47A1]">
                Giới thiệu tổng quan
              </div>
              <div className="h-0.75 w-15 bg-[#0D47A1] rounded-[10px]" />
            </div>
            <div className="text-[36px] font-bold text-[#0D47A1] pt-[20px] pb-[25px]">
              XÃ KHÚC THỪA DỤ
            </div>
            <div className="text-[17px] text-[#6C757D] flex flex-col gap-5">
              <p>
                Khúc Thừa Dụ là một xã thuộc thành phố Hải Phòng, Việt Nam, được
                thành lập theo chủ trương sắp xếp đơn vị hành chính cấp xã năm
                2025. Xã được đặt tên nhằm tôn vinh danh nhân lịch sử Khúc Thừa
                Dụ – người có công lớn trong tiến trình giành quyền tự chủ của
                dân tộc.
              </p>
            </div>
          </div>
        </div>
        <div className="w-full grid grid-cols-2 gap-[30px]">
          <div className="flex flex-col text-start justify-center">
            <div className="flex flex-col items-start gap-[10px] pb-[20px]">
              <div className="text-[28px] font-semibold text-[#0D47A1]">
                Vị trí địa lý
              </div>
              <div className="h-0.75 w-15 bg-[#0D47A1] rounded-[10px]" />
            </div>
            <div className="text-[17px] text-[#6C757D] flex flex-col gap-5">
              <p>
                Xã Khúc Thừa Dụ nằm ở khu vực phía nam thành phố Hải Phòng, có
                vị trí địa lý thuận lợi, tiếp giáp với các đơn vị hành chính lân
                cận trong và ngoài địa bàn thành phố, tạo điều kiện thuận lợi
                cho giao lưu kinh tế, văn hóa và phát triển xã hội.
              </p>
            </div>
          </div>
          <div className="flex flex-col text-start justify-center">
            <div className="flex flex-col items-start gap-[10px] pb-[20px]">
              <div className="text-[28px] font-semibold text-[#0D47A1]">
                Dân số & Diện tích
              </div>
              <div className="h-0.75 w-15 bg-[#0D47A1] rounded-[10px]" />
            </div>
            <div className="text-[17px] text-[#6C757D] flex flex-col gap-5">
              <p>
                Xã Khúc Thừa Dụ có diện tích tự nhiên khoảng 28,79 km² và quy mô
                dân số hơn 33.000 người. Quy mô diện tích và dân số đáp ứng yêu
                cầu theo tiêu chuẩn sắp xếp đơn vị hành chính, tạo nền tảng cho
                việc phát triển kinh tế – xã hội ổn định và bền vững.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div
        className="w-full relative"
        style={{
          backgroundImage: "url('/images/anh3.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div
          className="absolute inset-0 z-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(15, 23, 42, 0.7), rgba(30, 41, 59, 0.65))",
          }}
        />
        <div className="w-full max-w-[1200px] mx-auto flex flex-col gap-[80px] pt-[80px] pb-[95px] items-center justify-center relative z-[1]">
          <div className="w-full flex flex-col gap-[10px] items-center justify-center">
            <div className="text-[28px] font-bold text-white">
              Đặc điểm nổi bật
            </div>
            <div className="text-[42px] font-bold text-white">
              XÃ KHÚC THỪA DỤ
            </div>
          </div>
          <div className="w-full flex flex-wrap gap-[30px] items-stretch">
            {khucThuaDuData.map((item) => (
              <div
                key={item.id}
                className="site-carousel-item rounded-[15px] p-[30px] flex flex-col text-start justify-center gap-5 border max-w-[374px]"
                style={{
                  borderColor: "rgba(255, 255, 255, 0.2)",
                  backgroundColor: "rgba(255, 255, 255, 0.1)",
                }}
              >
                <div className="text-[20px] font-bold text-white shrink-0">
                  {item.title}
                </div>
                <div className="text-[16px] text-white flex-1 min-h-0">
                  {item.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
