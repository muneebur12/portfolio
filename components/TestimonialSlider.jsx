import Image from "next/image";
import { FaQuoteLeft } from "react-icons/fa";
import { Navigation, Pagination } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const testimonialData = [
  {
    image: "/t-avt-1.png",
    name: "tommyakaservus",
    position: "Germany",
    message:
      "This was my second order from this man and for the second time he did an amazing job. Not only took he care of excellent communication, he also did some small changes after the order was already placed and also the code is very clean and fully working. He made it again and took a good piece of workload off me. Thanks again, im looking forward to work with you again!",
  },
  {
    image: "/t-avt-2.png",
    name: "honorofdecode",
    position: "Ukraine",
    message:
      "This guy do awesome work. Gave him very complex and difficult project to make, it took much longer than was described on purchase, but definitely much less that this project really had to consume time. This guy work hard like working for Google, seems like he never sleeps, each time I opened Figma at any time I saw him working. On beginning I was sure he'll not do that complex page and after first result too, but I gave him list of fixes and was so surprised. I definitely recommend to hire this man, give him full information and he'll do the best project for you. Friendly 10/10, Patient 10/10, Work 10/10",
  },
  {
    image: "/t-avt-3.png",
    name: "josephphaecker",
    position: " United States",
    message:
      "Outstanding experience! Delivered high-quality work on time with great attention to detail. Very professional, responsive, and easy to work with. Highly recommended for any future projects!",
  },
  
];

const TestimonialSlider = () => {
  return (
    <Swiper
      navigation
      pagination={{
        clickable: true,
      }}
      modules={[Navigation, Pagination]}
      className="h-[400px]"
    >
      {testimonialData.map((person, i) => (
        <SwiperSlide key={i}>
          <div className="flex flex-col items-center md:flex-row gap-x-8 h-full px-16">
            {/* avatar, name, position */}
            <div className="w-full max-w-[250px] flex flex-col xl:justify-center items-center relative mx-auto xl:mx-0">
              <div className="flex flex-col justify-center text-center">
                {/* avatar */}
                <div className="mb-2 mx-auto">
                  <Image
                    src={person.image}
                    width={100}
                    height={100}
                    alt={person.name}
                  />
                </div>

                {/* name */}
                <div className="text-lg">{person.name}</div>

                {/* position */}
                <div className="text-[12px] uppercase font-extralight tracking-widest">
                  {person.position}
                </div>
              </div>
            </div>

            {/* quote & message */}
            <div className="flex-1 flex flex-col justify-center before:w-[1px] xl:before:bg-white/20 xl:before:absolute xl:before:left-0 xl:before:h-[200px] relative xl:pl-20">
              {/* quote icon */}
              <div className="mb-4">
                <FaQuoteLeft
                  className="text-4xl xl:text-5xl text-white/20 mx-auto md:mx-0"
                  aria-aria-hidden
                />
              </div>

              {/* message */}
              <div className="xl:text-lg text-center md:text-left">
                {person.message}
              </div>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default TestimonialSlider;
