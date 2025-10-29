import React, { useEffect, useState } from "react";

interface Store {
  id: number;
  name: string;
  location: string;
  item: string;
  phone: number;
  work: string;
  map: string;
}

const Store: React.FC = () => {
  const time: string =
    "https://cdn.pnj.io/images/image-update/2023/hotline/htch-btn1-v2.svg";
  const hotline: string =
    "https://cdn.pnj.io/images/image-update/2023/hotline/htch-btn2.svg";

  const [store, setStore] = useState<Store[]>([]);
  const [openId, setOpenId] = useState<number | null>(null); // Thêm trạng thái dropdown

  useEffect(() => {
    const fetchStore = async () => {
      const res = await fetch("http://localhost:4000/store");
      const data = await res.json();
      setStore(data);
    };

    fetchStore();
  }, []);

  const toggleDropdown = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="w-full">
      <div className="w-[60%] m-auto justify-center pt-4 flex">
        <div className="w-[400px] h-[112px] bg-[#FBF9F1] rounded-2xl text-center px-[15px] py-[10px] drop-shadow-[0px_4px_4px_rgba(0,0,0,0.25)] mr-11 flex flex-col justify-center">
          <h2 className="text-[#003468] font-bold text-[17px]">
            Tư vấn online, nhận ngay ưu đãi
          </h2>
          <p className="font-[300] py-[6px] text-sm">
            Chỉ cần một cuộc gọi miễn phí,
            <br /> ưu đãi độc quyền online này dành riêng cho bạn
          </p>
        </div>
        <div className="w-[410px] h-[112px] bg-[#FBF9F1] rounded-2xl text-center px-[15px] py-[10px] drop-shadow-[0px_4px_4px_rgba(0,0,0,0.25)] flex flex-col justify-center">
          <div className="flex justify-center">
            <a className="flex" href="#">
              <img src={time} alt="time" />
              <img src={hotline} alt="hotline" />
            </a>
          </div>
          <p className="py-[6px] text-sm italic">
            (Vui lòng nhấn phím 1 để chọn ngôn ngữ tiếng Việt,
            <br /> tiếp tục nhấn phím 1 để gặp ngay nhân viên tư vấn)
          </p>
        </div>
      </div>
      <div className="w-[60%] m-auto pt-10">
        <h1 className="font-medium text-2xl my-2 text-[#003468]">
          HỆ THỐNG CỬA HÀNG
        </h1>
        <div className="flex">
          <div className="flex items-center gap-3 text-[15px]">
            <label className="text-[#4d4d4d]">
              Tỉnh/Thành phố:<span className="text-red-500 ml-1">*</span>
            </label>
            <select className="w-[230px] h-[40px] border border-gray-300 rounded-lg px-3 text-gray-700 outline-none focus:ring-2 focus:ring-blue-400 appearance-none bg-white mr-[100px]">
              <option value="">- Chọn Tỉnh/TP -</option>
              <option value="hcm">TP Hồ Chí Minh</option>
              <option value="hn">Hà Nội</option>
              <option value="na">Nghệ An</option>
              <option value="ht">Hà Tĩnh</option>
            </select>
          </div>
          <div className="flex items-center gap-3 text-[15px]">
            <label className="text-[#4d4d4d]">Quận/Huyện:</label>
            <select className="w-[545px] h-[40px] border border-gray-300 rounded-lg px-3 text-gray-700 outline-none focus:ring-2 focus:ring-blue-400 appearance-none bg-white">
              <option value="">- Chọn Quận/Huyện -</option>
              <option value="hcm">Thủ Dầu 1</option>
              <option value="hn">Hoàng Mai</option>
              <option value="na">Vinh</option>
              <option value="ht">Hương Sơn</option>
            </select>
          </div>
        </div>
      </div>
      <div className="w-[60%] m-auto pt-4 pb-10">
        <h1 className="font-medium text-xl my-2 text-[#003468]">
          Danh sách các cửa hàng
        </h1>
        <div className="grid grid-cols-3 gap-6">
          {store.map((item) => (
            <div key={item.id} className="relative">
              <div
                className="flex items-center rounded-xl px-4 py-3 shadow-md cursor-pointer bg-white hover:bg-[#f9f9f9] transition"
                onClick={() => toggleDropdown(item.id)}
              >
                <i className="fa-solid fa-location-dot text-[22px] text-[#003468]"></i>
                <span className="pl-3 text-[#333] text-[15px] font-medium">
                  {item.name}
                </span>
                <i
                  className={`fa-solid fa-caret-down absolute right-4 text-gray-600 transition-transform duration-300 ${
                    openId === item.id ? "rotate-180" : ""
                  }`}
                ></i>
              </div>
              {openId === item.id && (
                <div className="absolute top-full left-0 mt-2 w-[360px] bg-white border border-gray-200 rounded-xl shadow-lg p-4 text-[14px] text-[#333] z-10">
                  <h3 className="font-semibold text-[15px] text-[#003468]">
                    {item.name}
                  </h3>
                  <p className="text-gray-600">{item.location}</p>
                  <div className="mt-2 space-y-1">
                    <p>
                      <i className="fa-solid fa-cart-shopping text-yellow-600 mr-2"></i>
                      {item.item}
                    </p>
                    <p>
                      <i className="fa-solid fa-phone text-yellow-600 mr-2"></i>
                      {item.phone}
                    </p>
                    <p>
                      <i className="fa-regular fa-clock text-yellow-600 mr-2"></i>
                      {item.work}
                    </p>
                    <a
                      href={item.map}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block mt-2 text-blue-600 hover:underline"
                    >
                      <i className="fa-solid fa-location-arrow mr-2"></i>
                      Xem đường đến cửa hàng
                    </a>
                  </div>
                  <button
                    onClick={() => setOpenId(null)}
                    className="absolute top-2 right-2 text-gray-500 hover:text-red-500"
                  >
                    <i className="fa-solid fa-xmark"></i>
                  </button>
                  <div className="absolute -top-2 left-6 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-b-[8px] border-b-gray-200"></div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Store;
