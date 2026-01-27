"use client";

import { Button } from "@heroui/button";
import { Input, Textarea } from "@heroui/input";

export default function ContactPreview() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement form submission
    console.log("Form submitted");
    alert("Cảm ơn bạn đã đăng ký! Chúng tôi sẽ liên hệ với bạn sớm nhất.");
  };

  return (
    <div
      className="w-full py-[80px] flex items-center justify-center relative"
      style={{
        backgroundImage: "url('/images/banner2.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        clipPath: "inset(0)",
      }}
    >
      {/* Overlay gradient - tương tự ::before với opacity để background image vẫn hiển thị */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background: "linear-gradient(135deg, rgba(15, 23, 42, 0.7), rgba(30, 41, 59, 0.65))",
        }}
      />
      {/* Container với z-index để hiển thị trên overlay */}
      <div className="w-full max-w-[1200px] px-[15px] relative z-[1]">
        <div className="flex flex-col items-center justify-center gap-[10px] pb-[20px]">
          <div className="text-[36px] font-bold text-white">
            ĐĂNG KÝ NHẬN THÔNG TIN
          </div>
        </div>
        <div className="flex flex-col text-[16px] text-white text-center pb-[40px]">
          Nếu quan tâm hay cần tư vấn thông tin liên quan, Quý khách vui lòng
          điền nội dung theo
          <br />
          form trên chúng tôi sẽ trả lời trong thời gian sớm nhất.
        </div>
        <form className="form-lien-he" onSubmit={handleSubmit}>
          <div className="grid grid-cols-2 gap-5 w-full">
            <Input
              type="text"
              placeholder="Họ và tên..."
              classNames={{
                base: "register-input-base",
                inputWrapper: "register-input-wrapper",
                input: "register-input-input",
              }}
            />
            <Input
              type="tel"
              placeholder="Số điện thoại..."
              classNames={{
                base: "register-input-base",
                inputWrapper: "register-input-wrapper",
                input: "register-input-input",
              }}
            />
          </div>
          <Input
            type="email"
            placeholder="Địa chỉ email..."
            classNames={{
              base: "register-input-base",
              inputWrapper: "register-input-wrapper",
              input: "register-input-input",
            }}
          />
          <Textarea
            placeholder="Nội dung liên hệ..."
            classNames={{
              base: "register-textarea-base",
              inputWrapper: "register-textarea-wrapper",
              input: "register-textarea-input",
            }}
          />
          <div className="flex justify-center w-full mt-5">
            <Button
              type="submit"
              variant="solid"
              className="bg-[#0D47A1] hover:bg-[#0D47A1]/80 text-white text-base font-medium flex items-center justify-center gap-2 rounded-[30px] py-3 px-10 min-h-[50px] min-w-[200px]"
            >
              ĐĂNG KÝ
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
