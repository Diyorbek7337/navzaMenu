import React, { useState } from "react";
import "./categories.css";

import { categories, subCategories, products } from "../../components/Categories/categoriesData/CategoriesData";
import CategoryList from "../Categories/categoryList/CategoryList";
import SubCategoryList from "../Categories/subCategories/SubCategories";
import ProductSlider from "../Categories/productSlider/ProductSlider";

function Categories() {
  const [activeCategory, setActiveCategory] = useState("fastFood");
  const [activeCategoryItems, setActiveCategoryItems] = useState("burgers");


  return (
    <div className="categoriesBox container">
      <CategoryList
        categories={categories}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
      />

      <SubCategoryList
        subCategories={subCategories[activeCategory]}
        activeCategoryItems={activeCategoryItems}
        setActiveCategoryItems={setActiveCategoryItems}
      />

      <ProductSlider
        products={products(activeCategoryItems)}
      />
    </div>
  );
}

export default Categories;