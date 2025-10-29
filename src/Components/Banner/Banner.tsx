import React, { useEffect, useState } from "react";
import { nextSlide, prevSlide, goToSlide } from "./Banner.ts";

interface Slide {
  id: number;
  url: string;
}

interface Service {
  id: number;
  img: string;
  title: string;
  subtitle: string;
  dropdown: string;
  description: string;
}

const Banner: React.FC = () => {
  const [slides, setSlides] = useState<Slide[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [current, setCurrent] = useState<number>(0);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const [slidesRes, servicesRes] = await Promise.all([
        fetch("http://localhost:4000/slides"),
        fetch("http://localhost:4000/services"),
      ]);

      const slidesData = await slidesRes.json();
      const servicesData = await servicesRes.json();

      setSlides(slidesData);
      setServices(servicesData);
    };
    fetchData();
  }, []);

  const handleNext = () => setCurrent(nextSlide(current, slides.length));
  const handlePrev = () => setCurrent(prevSlide(current, slides.length));
  const handleGoTo = (index: number) => setCurrent(goToSlide(index));

  return (
    <div className="w-full px-0 pb-0 z-0">
      <div className="relative">
        {slides.map((slide, index) => (
          <a
            key={index}
            href="#"
            style={{ display: current === index ? "block" : "none" }}
          >
            <img
              className="w-full rounded align-middle"
              src={slide.url}
              alt={`banner ${index + 1}`}
            />
          </a>
        ))}
        <button
          className="cursor-pointer absolute top-1/2 -translate-y-1/2 left-0 w-auto py-4 px-[10px] font-bold text-xl transition-colors duration-300 ease-in-out select-none z-10 border-none hover:bg-black/80 text-white rounded-tr-[10px] rounded-br-[10px]"
          onClick={handlePrev}
        >
          &#10094;
        </button>
        <button
          className="cursor-pointer absolute top-1/2 -translate-y-1/2 right-0 w-auto py-4 px-[10px] font-bold text-xl transition-colors duration-300 ease-in-out select-none z-10 border-none hover:bg-black/80 text-white rounded-tl-[10px] rounded-bl-[10px]"
          onClick={handleNext}
        >
          &#10095;
        </button>
        <div className="text-center absolute bottom-[15px] w-full opacity-50">
          {slides.map((_, index) => (
            <span
              key={index}
              className={`cursor-pointer h-[10px] w-[10px] my-0 mx-[2px] rounded-full inline-block transition-all duration-300 
                ${current === index ? "bg-white scale-125" : "bg-[#4c4c4c]"}`}
              onClick={() => handleGoTo(index)}
            ></span>
          ))}
        </div>
      </div>
      <div className="flex justify-between m-auto gap-1 max-w-[860px] py-[16px] px-[10px] relative">
        {services.map((service) => (
          <div
            key={service.id}
            onMouseEnter={() => setHoveredId(service.id)}
            onMouseLeave={() => setHoveredId(null)}
            className="relative flex flex-col items-center"
          >
            <div className="flex justify-center items-center w-[260px] h-[77px] rounded-lg cursor-pointer gap-1 bg-[#f2f2f2] hover:bg-[#e6e6e6] transition-all duration-200">
              <img
                className="w-[68px] h-[49px]"
                src={service.img}
                alt={service.title}
              />
              <div className="flex flex-col gap-1 pl-1">
                <h4 className="text-[#003468] font-bold text-[20px]">
                  {service.title}
                </h4>
                {service.subtitle && (
                  <span className="text-[#3f6790] text-[20px]">
                    {service.subtitle}
                  </span>
                )}
              </div>
            </div>
            {hoveredId === service.id &&
              (service.dropdown || service.description) && (
                <div className="absolute top-[85px] w-[300px] bg-white border border-gray-200 rounded-lg shadow-lg p-3 text-sm text-gray-700 animate-fadeIn z-20">
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[8px] border-r-[8px] border-b-[8px] border-l-transparent border-r-transparent border-b-white"></div>
                  {service.dropdown && (
                    <p className="font-semibold text-[#003468] mb-1 leading-snug">
                      {service.dropdown}
                    </p>
                  )}
                  {service.description && (
                    <p className="text-gray-600 text-[13px] leading-snug">
                      {service.description}
                    </p>
                  )}
                </div>
              )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Banner;
