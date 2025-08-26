import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";

function SubCategoryList({ subCategories, activeCategoryItems, setActiveCategoryItems }) {
  return (
    <Swiper
      slidesPerView={3}
      spaceBetween={15}
      pagination={{ clickable: true }}
      className="mySwiper categoriesList"
    >
      {subCategories.map((item) => (
        <SwiperSlide key={item.id} onClick={() => setActiveCategoryItems(item.id)}>
          <span
            className={activeCategoryItems === item.id ? "categoryBtnItemActive" : "categoryBtnItem"}
          >
            {item.icon}
            <span>{item.name}</span>
          </span>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default SubCategoryList;
