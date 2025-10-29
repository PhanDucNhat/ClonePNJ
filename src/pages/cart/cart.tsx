import React, { useState } from "react";

const Cart: React.FC = () => {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Đồng hồ Disney & Marvel Nam M-9306B Dây Cao Su 43 mm",
      code: "ABDGJSHSF4412",
      price: 2550000,
      img: "https://cdn.pnj.io/images/detailed/211/on-wmdiqf00p43.0035-dong-ho-disney-marvel-nam-m-9306b-day-cao-su-43-mm-1.jpg",
    },
    {
      id: 2,
      name: "Nhẫn Bạc đính đá PNJSilver hình trái tim XM00W060033",
      code: "SNXM00W060033",
      price: 525000,
      img: "https://cdn.pnj.io/images/detailed/266/on-snxm00w060033-nhan-bac-dinh-da-pnjsilver-1.jpg",
    },
  ]);

  const [quantities, setQuantities] = useState(products.map(() => 1));
  const [checkedItems, setCheckedItems] = useState(products.map(() => false));
  const [checkAll, setCheckAll] = useState(false);

  const decrease = (index: number) => {
    setQuantities((prev) =>
      prev.map((q, i) => (i === index && q > 1 ? q - 1 : q))
    );
  };

  const increase = (index: number) => {
    setQuantities((prev) => prev.map((q, i) => (i === index ? q + 1 : q)));
  };

  const handleCheckItem = (index: number) => {
    const newChecked = checkedItems.map((c, i) => (i === index ? !c : c));
    setCheckedItems(newChecked);
    setCheckAll(newChecked.every((c) => c));
  };

  const handleCheckAll = () => {
    const newState = !checkAll;
    setCheckAll(newState);
    setCheckedItems(checkedItems.map(() => newState));
  };

  const handleDeleteProduct = (index: number) => {
    const newProducts = products.filter((_, i) => i !== index);
    const newQuantities = quantities.filter((_, i) => i !== index);
    const newCheckedItems = checkedItems.filter((_, i) => i !== index);

    setProducts(newProducts);
    setQuantities(newQuantities);
    setCheckedItems(newCheckedItems);
    setCheckAll(newCheckedItems.every((c) => c));
  };

  const handleDeleteSelected = () => {
    const newProducts = products.filter((_, i) => !checkedItems[i]);
    const newQuantities = quantities.filter((_, i) => !checkedItems[i]);
    const newCheckedItems = newProducts.map(() => false);

    setProducts(newProducts);
    setQuantities(newQuantities);
    setCheckedItems(newCheckedItems);
    setCheckAll(false);
  };

  const total = products.reduce(
    (sum, product, index) =>
      checkedItems[index] ? sum + product.price * quantities[index] : sum,
    0
  );

  return (
    <div className="bg-[#eaebed] min-h-screen flex justify-center py-14">
      <div className="w-[750px] bg-white rounded-lg shadow-md">
        <div
          onClick={() => window.history.back()}
          className="text-left p-3 w-full cursor-pointer flex items-center"
        >
          <i className="fa-solid fa-arrow-left"></i>
          <span className="text-slate-600 font-bold pl-2">Quay lại</span>
        </div>

        <div className="text-center mb-4">
          <h2 className="text-2xl font-semibold text-gray-800">Giỏ hàng</h2>
        </div>

        <div className="flex items-center justify-between py-2 px-4 border-b">
          <div className="flex items-center gap-2 text-gray-700">
            <input
              type="checkbox"
              checked={checkAll}
              onChange={handleCheckAll}
              className="w-4 h-4 accent-blue-500 cursor-pointer"
            />
            <label className="text-sm">
              Tất cả ({products.length} sản phẩm)
            </label>
          </div>
          <button
            onClick={handleDeleteSelected}
            className="text-gray-400 hover:text-red-500 transition"
          >
            <i className="fa-solid fa-trash text-lg"></i>
          </button>
        </div>

        {products.length === 0 ? (
          <div className="text-center text-gray-500 py-10 italic">
            Giỏ hàng trống.
          </div>
        ) : (
          products.map((product, index) => (
            <div
              key={product.id}
              className="flex items-center justify-between py-2 px-4 last:border-b-0"
            >
              <div className="flex items-center gap-2 text-gray-700">
                <input
                  type="checkbox"
                  checked={checkedItems[index]}
                  onChange={() => handleCheckItem(index)}
                  className="w-4 h-4 accent-blue-500 cursor-pointer"
                />
                <div className="flex">
                  <a
                    href="#"
                    className="relative flex justify-center items-center"
                  >
                    <img
                      src={product.img}
                      alt={product.name}
                      className="h-[90px] w-[90px] object-cover"
                    />
                  </a>
                  <div className="flex-1 pl-2">
                    <p className="text-[#003468] leading-[24.5px] font-medium">
                      {product.name}
                    </p>
                    <span className="text-[12px]">Mã: {product.code}</span>
                    <div className="flex items-center border rounded-xl overflow-hidden w-32 justify-between my-1">
                      <button
                        onClick={() => decrease(index)}
                        className="w-10 h-10 text-xl font-bold hover:bg-gray-100"
                      >
                        −
                      </button>
                      <span className="text-lg font-semibold">
                        {quantities[index]}
                      </span>
                      <button
                        onClick={() => increase(index)}
                        className="w-10 h-10 text-xl font-bold hover:bg-gray-100"
                      >
                        +
                      </button>
                    </div>
                    <span className="text-[#c58c46] text-[15px] font-medium">
                      {product.price.toLocaleString()} đ
                    </span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => handleDeleteProduct(index)}
                className="text-gray-400 hover:text-red-500 transition"
              >
                <i className="fa-solid fa-trash text-lg"></i>
              </button>
            </div>
          ))
        )}

        {products.length > 0 && (
          <div className="m-[15px]">
            <div className="flex justify-between">
              <span>Tạm tính</span>
              <span>{total.toLocaleString()} đ</span>
            </div>
            <div className="flex justify-between text-[#003468]">
              <span>Giảm giá</span>
              <span>- 0 đ</span>
            </div>
            <div className="flex justify-between text-[#003468] font-bold">
              <span>Tổng tiền</span>
              <span>{total.toLocaleString()} đ</span>
            </div>
            <div className="text-right italic text-[12px]">
              (Giá tham khảo đã bao gồm VAT)
            </div>
            <button className="w-full rounded-lg text-center py-[5px] font-bold bg-[#003468] text-white cursor-pointer mt-2">
              Tiếp tục
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
