import React from "react";
import { useNavigate } from "react-router-dom";

const Otp: React.FC = () => {
  const logo = "https://cdn.pnj.io/images/logo/pnj.com.vn.png";
  const navigate = useNavigate();

  const handleNextClick = () => {
    navigate("/");
  };

  return (
    <div className="bg-[#eaebed] min-h-screen flex items-center justify-center">
      <div className="w-[448px] bg-white rounded-lg shadow-md">
        <div>
          <a href="/" className="flex justify-center pt-5">
            <img src={logo} alt="logo" className="h-auto w-14" />
          </a>
        </div>

        <div className="flex flex-col justify-center items-center p-5">
          <div className="text-center mb-4">
            <h2 className="text-2xl font-semibold text-gray-800">Xác thực</h2>
            <p className="text-gray-400 text-sm">
              Mã xác thực của bạn đã được gửi tới số điện thoại
            </p>
            <a
              className="text-blue-500"
              href="http://localhost:5173/login/login"
            >
              0856192874 <i className="fa-solid fa-pen text-[12px]"></i>
            </a>
          </div>

          <form
            action=""
            className="flex flex-col items-center w-full max-w-sm space-y-4"
          >
            <div className="flex items-center bg-[#eaebed] rounded px-3 py-2 w-full">
              <i className="fa-solid fa-envelope text-gray-500 mr-2"></i>
              <input
                type="text"
                placeholder="OTP bạn vừa nhận được"
                className="bg-transparent text-gray-600 placeholder-gray-400 focus:outline-none w-full"
              />
            </div>

            <div className="w-full">
              <div className="flex flex-col space-y-3">
                <button
                  type="button"
                  onClick={handleNextClick}
                  className="w-full bg-[#9495a1] hover:bg-blue-700 text-white font-semibold rounded-full py-2"
                >
                  Tiếp tục
                </button>

                <button
                  type="button"
                  className="w-full bg-[#9495a1] hover:bg-green-600 text-white font-semibold rounded-full py-2"
                >
                  Gửi lại sau
                </button>
              </div>
            </div>
          </form>

          <div className="mt-6 text-blue-600 w-full max-w-sm">
            <p className="font-medium mb-2 text-[12px]">
              Trong trường hợp không nhận được OTP trên zalo, hệ thống sẽ tự
              động gửi lại cho bạn OTP qua SMS.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Otp;
