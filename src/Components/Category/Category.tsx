import React, { useEffect, useState } from "react";

interface Category {
  id: number;
  img: string;
  categoryName: string;
  link: string;
}

const Category: React.FC = () => {
  const [category, setCategory] = useState<Category[]>([]);

  useEffect(() => {
    const fetchCategory = async () => {
      const res = await fetch("http://localhost:4000/category");
      const data = await res.json();
      setCategory(data);
    };

    fetchCategory();
  }, []);

  return (
    <div className="w-full py-10">
      <div className="w-[60%] m-auto justify-center items-center">
        <p className="text-center text-[#003468] font-bold text-[20px]">
          Bạn đang tìm gì hôm nay?
        </p>
        <div className="grid grid-cols-6 mx-auto my-3">
          {category.slice(0, 6).map((item) => (
            <div
              key={item.id}
              className="p-0 text-center justify-center m-auto"
            >
              <div className="p-1">
                <a href={item.link} className="justify-center">
                  <img
                    className="w-[142px] h-auto rounded-2xl"
                    src={item.img}
                    alt={item.categoryName}
                  />
                  <p className="text-center font-semibold py-2 text-[16px]">
                    {item.categoryName}
                  </p>
                </a>
              </div>
              <div className="p-1">
                {category[item.id + 5] && (
                  <a
                    href={category[item.id + 5].link}
                    className="justify-center"
                  >
                    <img
                      className="w-[142px] h-auto rounded-2xl"
                      src={category[item.id + 5].img}
                      alt={category[item.id + 5].categoryName}
                    />
                    <p className="text-center font-semibold py-2 text-[16px]">
                      {category[item.id + 5].categoryName}
                    </p>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Category;
