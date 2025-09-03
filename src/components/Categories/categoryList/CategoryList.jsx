import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";

function CategoryList({ categories, activeCategory, setActiveCategory }) {
  return (
    <Swiper slidesPerView={2} spaceBetween={15} pagination={{ clickable: true }} className="mySwiper categoriesItem">
      {categories.map((category) => (
        <SwiperSlide key={category.id}>
          <button
            onClick={() => setActiveCategory(category.id)}
            className={activeCategory === category.id ? "categoryBtnActive" : "categoryBtn"}
            style={{
              backgroundImage: `url(${category.background})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              border: "none",
              borderRadius: "12px",
              color: "white",
              fontWeight: "bold",
              cursor: "pointer",
              height: "150px",
              width: "150px",
            }}
          >
            <span className='categoryText'>
              {category.icon}
              <span>{category.name}</span>
            </span>
          </button>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default CategoryList;
