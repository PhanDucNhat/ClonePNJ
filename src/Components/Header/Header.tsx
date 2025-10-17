import React, { useState } from "react";

const Header: React.FC = () => {
  const [isHovering, setIsHovering] = useState(false);
  const [activeItem, setActiveItem] = useState<string | null>(null);
  const imageNotification =
    "https://down-vn.img.susercontent.com/file/vn-11134207-7qukw-liy168tjbx765a_tn";
  const imgBrand = "https://cdn.pnj.io/images/2025/megamenu/thuonghieu.svg";
  const imgNew = "https://cdn.pnj.io/images/2025/megamenu/hangmoi.svg";
  const imgJewelry = "https://cdn.pnj.io/images/2025/megamenu/trangsuc.svg";

  const categories = [
    { id: "1", img: imgBrand, name: "Thương hiệu" },
    { id: "2", img: imgNew, name: "Hàng mới" },
    { id: "3", img: imgJewelry, name: "Trang sức" },
  ];

  const categoryContent: Record<string, string> = {
    1: "Khuyến mãi đặc biệt cho Áo thun – giảm giá 50% toàn bộ mẫu mới!",
    2: "Áo khoác nữ thu đông 2025 – nhiều kiểu dáng mới, cực thời trang.",
    3: "Quần jean nữ form đẹp, co giãn, nhiều size, giá chỉ từ 199k.",
  };

  const handleMouseEnter = () => {
    setIsHovering(true);
    setActiveItem("1");
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    setActiveItem(null);
  };

  return (
    <header>
      <div className="w-full py-1 left-0 top-[55px] z-40 shadow-md">
        <div className="w-[60%] m-auto flex justify-between items-center">
          <div className="flex gap-6 text-sm font-medium relative">
            <div
              className="relative flex items-center"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <a
                className={`px-4 py-2 transition-colors duration-300 ${
                  isHovering
                    ? "text-[#d1ac31] underline"
                    : "hover:text-[#d1ac31] hover:underline"
                }`}
                href="#"
              >
                Nữ
              </a>

              {isHovering && (
                <div className="absolute top-full mt-0 bg-white p-[5px] rounded shadow-md z-10 w-[1115.39px] flex h-[500px]">
                  <ul className="w-1/4 border-r border-[#eee] pr-1">
                    {categories.map((cat) => (
                      <li
                        key={cat.id}
                        onMouseEnter={() => setActiveItem(cat.id)}
                        className={`p-3 cursor-pointer hover:bg-[#f5f5f5] flex items-center gap-2 hover:text-blue-800 ${
                          activeItem === cat.id
                            ? "bg-[#f5f5f5] font-semibold"
                            : ""
                        }`}
                      >
                        <img
                          src={cat.img}
                          alt={cat.name}
                          className="w-5 h-5 object-contain"
                        />
                        <span>{cat.name}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex-1 p-3">
                    {activeItem ? (
                      <div className="flex items-center gap-4 animate-fadeIn">
                        <img
                          className="h-16 w-16 flex-shrink-0"
                          src={imageNotification}
                          alt=""
                        />
                        <div>
                          <h6 className="text-red-600 mb-1 text-sm">
                            {categoryContent[activeItem]}
                          </h6>
                          <p className="text-[#867d7c] text-xs">
                            Ưu đãi chỉ áp dụng trong 24 giờ!
                          </p>
                        </div>
                      </div>
                    ) : null}
                  </div>
                </div>
              )}
            </div>

            <a
              className="px-4 py-2 hover:underline hover:text-[#d1ac31]"
              href="#"
            >
              Nam
            </a>

            <a
              className="px-4 py-2 hover:underline hover:text-[#d1ac31]"
              href="#"
            >
              Trẻ em
            </a>
          </div>

          <div className="flex">
            <form action="" className="relative w-72">
              <input
                className="w-full py-[5px] pr-[40px] pl-[12px] border-0 rounded-full outline-none bg-[#ededed]"
                type="text"
                placeholder="Tìm kiếm nhanh"
              />
              <button
                className="absolute top-1/2 right-[5px] -translate-y-1/2 border-none text-[#6f6f6f] py-2 px-3 rounded cursor-pointer hover:opacity-80"
                type="submit"
              >
                <i className="fa-solid fa-magnifying-glass" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
