import React from "react";

const About: React.FC = () => {
  const banner: string =
    "https://cdn.pnj.io/images/2025/08/cau-chuyen-pnj/banner-vie.jpg";
  const divider: string =
    "https://cdn.pnj.io/images/2025/02/cau-chuyen-pnj/Polygon1.png";

  return (
    <div className="w-full font-mono">
      <div className="w-[60%] m-auto items-center">
        <img src={banner} alt="bannerabout" />
        <div className="pt-4 text-center text-[#003468]">
          <h1 className="font-bold text-2xl my-2">GIỚI THIỆU VỀ CÔNG TY</h1>
          <p className="w-[920px] m-auto pb-4">
            Thành lập từ năm 1988, từ Cửa hàng kinh doanh Vàng bạc Đá quý Phú
            Nhuận phát triển thành Công ty cổ phần Vàng bạc Đá quý Phú Nhuận
            (Tên tiếng anh là “Phu Nhuan Jewelry Joint Stock Company”), đến năm
            2025, thương hiệu PNJ đã có 37 năm hình thành và phát triển.
          </p>
        </div>
        <div className="w-[1000px] h-[114px] bg-[#FFF4E7] m-auto rounded px-4">
          <ul className="flex flex-row justify-center items-center text-center gap-3 rounded py-7 text-[#003468] text-xl font-medium">
            <li>CHÍNH TRỰC ĐỂ TRƯỜNG TỒN</li>
            <li>
              <img src={divider} alt="divider" />
            </li>
            <li>KIÊN ĐỊNH BÁM MỤC TIÊU</li>
            <li>
              <img src={divider} alt="divider" />
            </li>
            <li>TIÊN PHONG TẠO KHÁC BIỆT</li>
            <li>
              <img src={divider} alt="divider" />
            </li>
            <li>QUAN TÂM CÙNG PHÁT TRIỂN</li>
            <li>
              <img src={divider} alt="divider" />
            </li>
            <li>TẬN TÂM VÌ KHÁCH HÀNG</li>
          </ul>
        </div>

        <div className="pt-4 text-[#003468]">
          <h1 className="font-bold text-2xl my-2 text-center">
            GIÁ TRỊ DOANH NGHIỆP
          </h1>
          <div className="w-[800px] m-auto">
            <ul>
              <li className="pb-3">
                <h3 className="flex font-semibold text-xl text-[#C7A469]">
                  <img
                    className="p-[6px]"
                    src="https://cdn.pnj.io/images/2025/02/cau-chuyen-pnj/Polygon5.png"
                    alt="polygon"
                  />
                  TẦM NHÌN
                </h3>
                <p className="pl-7 py-1">
                  Trở thành công ty hàng đầu châu Á về chế tác trang sức và bán
                  lẻ sản phẩm tôn vinh vẻ đẹp, vươn tầm thế giới.
                </p>
              </li>

              <li className="pb-3">
                <h3 className="flex font-semibold text-xl text-[#C7A469]">
                  <img
                    className="p-[6px]"
                    src="https://cdn.pnj.io/images/2025/02/cau-chuyen-pnj/Polygon5.png"
                    alt="polygon"
                  />
                  SỨ MỆNH
                </h3>
                <p className="pl-7 py-1">
                  Không ngừng sáng tạo để mang lại những sản phẩm tinh tế với
                  giá trị thật, tôn vinh vẻ đẹp con người và cuộc sống.
                </p>
              </li>

              <li className="pb-3">
                <h3 className="flex font-semibold text-xl text-[#C7A469]">
                  <img
                    className="p-[6px]"
                    src="https://cdn.pnj.io/images/2025/02/cau-chuyen-pnj/Polygon5.png"
                    alt="polygon"
                  />
                  TRIẾT LÝ PHÁT TRIỂN BỀN VỮNG
                </h3>
                <p className="pl-7 py-1">
                  Đặt lợi ích khách hàng và lợi ích xã hội vào trọng tâm phát
                  triển doanh nghiệp.
                </p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
