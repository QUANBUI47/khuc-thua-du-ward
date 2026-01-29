import { Button } from "@heroui/button";
import { CircleAlert, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function AboutPreview() {
  return (
    <div className="w-full py-[80px] bg-white flex flex-col gap-[80px] items-center justify-center">
      <div className="w-full max-w-[1200px] flex items-center justify-center gap-[30px] px-[15px]">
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
              Khúc Thừa Dụ là một xã thuộc thành phố Hải Phòng, Việt Nam. Xã
              được đặt tên theo vị anh hùng dân tộc Khúc Thừa Dụ.
            </p>
            <p>
              Địa bàn xã Khúc Thừa Dụ trước đây thuộc huyện Ninh Giang, tỉnh Hải
              Dương. Ngày 12 tháng 6 năm 2025, Quốc hội ban hành Nghị quyết số
              202/2025/QH15 về việc sắp xếp đơn vị hành chính cấp tỉnh (nghị
              quyết có hiệu lực từ ngày 12 tháng 6 năm 2025). Theo đó, sáp nhập
              tỉnh Hải Dương vào thành phố Hải Phòng. Khu vực thành lập xã Khúc
              Thừa Dụ thuộc thành phố Hải Phòng.
            </p>
            <p>
              Ngày 16 tháng 6 năm 2025, Ủy ban Thường vụ Quốc hội bàn hành Nghị
              quyết sắp xếp các đơn vị hành chính cấp xã thuộc thành phố Hải
              Phòng năm 2025. Theo đó, sắp xếp toàn bộ diện tích tự nhiên, quy
              mô dân số của xã Bình Xuyên, xã Hồng Phong và xã Kiến Phúc thành
              xã mới có tên gọi là xã Khúc Thừa Dụ.
            </p>
          </div>
          <div className="flex items-center justify-center pt-[40px]">
            <Button
              as={Link}
              className="bg-[#0D47A1] hover:bg-[#0D47A1]/80 text-white text-base font-medium flex items-center justify-center gap-2 rounded-full px-5 py-5"
              href="/gioi-thieu"
              startContent={<CircleAlert size={18} />}
              variant="solid"
            >
              XEM THÊM
            </Button>
          </div>
        </div>
      </div>
      <div className="w-full max-w-[1200px] flex items-center justify-center gap-[30px] px-[15px]">
        <div className="flex flex-col text-start justify-center">
          <div className="flex flex-col items-start gap-[10px] pb-[20px]">
            <div className="text-[28px] font-semibold text-[#0D47A1]">
              Cảnh quan
            </div>
            <div className="h-0.75 w-15 bg-[#0D47A1] rounded-[10px]" />
          </div>
          <div className="text-[17px] text-[#6C757D] flex flex-col gap-5">
            <p>
              Xã Khúc Thừa Dụ mang đặc trưng của khu vực nông thôn đồng bằng Bắc
              Bộ đang trong quá trình chuyển mình theo hướng xây dựng nông thôn
              mới gắn với phát triển đô thị. Trên địa bàn xã, hệ thống giao
              thông nông thôn và liên thôn từng bước được đầu tư nâng cấp, nhiều
              tuyến đường được mở rộng, bê tông hóa, tạo điều kiện thuận lợi cho
              sinh hoạt, sản xuất và giao thương của người dân.
            </p>
            <p>
              Cảnh quan môi trường của xã ngày càng được chú trọng với việc
              trồng, chăm sóc cây xanh dọc các tuyến đường, khu dân cư và khu
              vực công cộng. Các công trình hạ tầng xã hội như trường học, trạm
              y tế, nhà văn hóa được quan tâm đầu tư, góp phần từng bước hoàn
              thiện diện mạo nông thôn theo hướng khang trang, sạch đẹp và văn
              minh.
            </p>
            <p>
              Bên cạnh sự phát triển về hạ tầng, xã Khúc Thừa Dụ vẫn gìn giữ
              được nét yên bình của làng quê truyền thống với không gian sinh
              hoạt cộng đồng, các công trình tín ngưỡng, di tích lịch sử – văn
              hóa gắn liền với đời sống tinh thần của nhân dân. Sự hài hòa giữa
              yếu tố truyền thống và hiện đại đã tạo nên một môi trường sống ổn
              định, bền vững và giàu bản sắc địa phương.
            </p>
          </div>
          <div className="flex items-center justify-center pt-[40px]">
            <Button
              className="bg-[#0D47A1] hover:bg-[#0D47A1]/80 text-white text-base font-medium flex items-center justify-center gap-2 rounded-full px-5 py-5"
              startContent={<MapPin size={18} />}
              variant="solid"
            >
              XEM BẢN ĐỒ
            </Button>
          </div>
        </div>
        <Image
          alt="logo"
          className="object-cover rounded-[10px]"
          height={376.88}
          src="/images/anh2.jpg"
          width={670}
        />
      </div>
    </div>
  );
}
