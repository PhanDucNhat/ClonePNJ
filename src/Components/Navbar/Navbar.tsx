import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

interface MenuItem {
  id: number;
  img: string;
  menuName: string;
  link: string;
}

const Navbar: React.FC = () => {
  const [menuLeft, setMenuLeft] = useState<MenuItem[]>([]);
  const [menuRight, setMenuRight] = useState<MenuItem[]>([]);
  const logo = "https://cdn.pnj.io/images/logo/pnj.com.vn.png";

  useEffect(() => {
    const fetchMenu = async () => {
      const [leftRes, rightRes] = await Promise.all([
        fetch("http://localhost:4000/menuleft"),
        fetch("http://localhost:4000/menuright"),
      ]);

      const leftData = await leftRes.json();
      const rightData = await rightRes.json();

      setMenuLeft(leftData);
      setMenuRight(rightData);
    };

    fetchMenu();
  }, []);

  return (
    <nav className="w-full top-0 left-0 z-50">
      <div className="w-[60%] m-auto flex justify-between items-center text-sm text-[#4d4d4d] py-2">
        <ul className="flex gap-3 items-center">
          {menuLeft.map((item) => (
            <li key={item.id} className="hover:opacity-90">
              <Link className="flex items-center" to={item.link}>
                <img
                  className="w-5 h-auto"
                  src={item.img}
                  alt={item.menuName}
                />
                <p className="pl-1">{item.menuName}</p>
              </Link>
            </li>
          ))}
        </ul>

        <div>
          <Link to="/">
            <img
              className="w-[130px] h-[38.7px] cursor-pointer ml-[-50px]"
              src={logo}
              alt="logo"
            />
          </Link>
        </div>

        <ul className="flex gap-3 items-center">
          {menuRight.map((item) => (
            <li
              key={item.id}
              className={`relative hover:opacity-90 ${
                item.menuName === "Giỏ hàng" ? "" : ""
              }`}
            >
              <Link className="flex items-center" to={item.link}>
                <img
                  className={`${
                    item.menuName === "Tài khoản của tôi"
                      ? "w-4 h-4 opacity-50"
                      : "w-5 h-5"
                  }`}
                  src={item.img}
                  alt={item.menuName}
                />
                <p
                  className={`pl-1 ${
                    item.menuName === "1800 54 54 57"
                      ? "text-[#003468]"
                      : "text-[#4d4d4d]"
                  }`}
                >
                  {item.menuName}
                </p>

                {item.menuName === "Giỏ hàng" && (
                  <span className="absolute top-[10px] right-[55px] bg-red-600 text-white text-xs font-bold px-[6px] py-[2px] rounded-full shadow-md">
                    0
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <hr className="w-[70%] m-auto" />
    </nav>
  );
};

export default Navbar;
