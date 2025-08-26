import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Pagination } from "swiper/modules";
import { Card } from "../../Cards/Card";
import "swiper/css";

function ProductSlider({ products }) {
  if (!products) return null; // Agar mahsulot bo‘lmasa, hech narsa chiqarmaydi

  return (
    <Swiper
      modules={[EffectCoverflow, Pagination]}
      effect="coverflow"
      grabCursor={true}
      centeredSlides={true}
      slidesPerView="auto"
      coverflowEffect={{
        rotate: 0,
        stretch: -34,
        depth: 307,
        scale: 0.65,
        modifier: 0.5,
        slideShadows: true,
      }}
      speed={800}
      pagination={{ clickable: true }}
      className="mySwiper FoodItemSwiper"
    >
      {products.map((item) => (
        <SwiperSlide key={item.id}>
          <Card
            image={item.picture}
            title={item.name}
            price={item.price.toLocaleString("uz-UZ", {
              style: "currency",
              currency: "UZS",
              minimumFractionDigits: 0,
              maximumFractionDigits: 0,
            })}
            description={item.description}
            rating={item.rating}
            deliveryTime={item.deliveryTime}
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default ProductSlider;
