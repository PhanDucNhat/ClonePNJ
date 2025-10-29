import React from "react";
import { useNavigate } from "react-router-dom";

const Login: React.FC = () => {
  const logo = "https://cdn.pnj.io/images/logo/pnj.com.vn.png";
  const navigate = useNavigate();

  const handleZaloClick = () => {
    navigate("/login/otp");
  };

  return (
    <div className="bg-[#eaebed] min-h-screen flex items-center justify-center">
      <div className="w-[448px] bg-white rounded-lg shadow-md">
        <div
          onClick={() => window.history.back()}
          className="text-left p-3 w-full cursor-pointer flex items-center"
        >
          <i className="fa-solid fa-arrow-left"></i>
          <span className="text-slate-600 font-bold pl-2">Quay lại</span>
        </div>

        <div>
          <a href="/" className="flex justify-center">
            <img src={logo} alt="logo" className="h-auto w-14" />
          </a>
        </div>

        <div className="flex flex-col justify-center items-center p-5">
          <div className="text-center mb-4">
            <h2 className="text-2xl font-semibold text-gray-800">
              Chào mừng trở lại
            </h2>
            <p className="text-gray-400">Vui lòng đăng nhập để tiếp tục</p>
          </div>

          <form
            action=""
            className="flex flex-col items-center w-full max-w-sm space-y-4"
          >
            <div className="flex items-center bg-[#eaebed] rounded-full px-3 py-2 w-full">
              <i className="fa-solid fa-phone text-gray-500 mr-2"></i>
              <input
                type="text"
                placeholder="Số điện thoại của bạn"
                className="bg-transparent text-gray-600 placeholder-gray-400 focus:outline-none w-full"
              />
            </div>

            <div className="w-full">
              <p className="text-gray-600 mb-2">Bạn muốn nhận OTP qua:</p>

              <div className="flex flex-col space-y-3">
                <button
                  type="button"
                  onClick={handleZaloClick}
                  className="w-full bg-[#2d46f6] hover:bg-blue-700 text-white font-semibold rounded-full py-2"
                >
                  Zalo <span className="font-normal italic">(Nhanh hơn)</span>
                </button>

                <button
                  type="button"
                  className="w-full bg-[#00b207] hover:bg-green-600 text-white font-semibold rounded-full py-2"
                >
                  SMS
                </button>
              </div>
            </div>
          </form>

          <div className="mt-6 text-gray-600 w-full max-w-sm">
            <p className="font-medium mb-2">
              Lợi ích khi đăng nhập/đăng kí MyPNJ
            </p>
            <ul className="space-y-1 text-sm">
              <li className="flex items-center">
                <i className="fa-solid fa-circle-check text-blue-500 mr-2"></i>
                Dễ dàng tra cứu hạng thẻ thành viên
              </li>
              <li className="flex items-center">
                <i className="fa-solid fa-circle-check text-blue-500 mr-2"></i>
                Xem lịch sử giao dịch và hóa đơn điện tử
              </li>
              <li className="flex items-center">
                <i className="fa-solid fa-circle-check text-blue-500 mr-2"></i>
                Xem được ưu đãi dành riêng cho quý khách
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
