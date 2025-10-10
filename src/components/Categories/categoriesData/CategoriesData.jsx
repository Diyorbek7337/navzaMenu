import { FaHamburger, FaHotdog, FaPizzaSlice } from "react-icons/fa";
import { GiDonerKebab, GiChickenLeg, GiCakeSlice } from "react-icons/gi";
import { LuSandwich } from "react-icons/lu";
import { IoFastFoodOutline } from "react-icons/io5";
import { FaBowlFood } from "react-icons/fa6";
import { RiDrinks2Line } from "react-icons/ri";
import { BsFillCake2Fill } from "react-icons/bs";
import { GiCupcake } from "react-icons/gi";
import { SiCakephp } from "react-icons/si";

// rasmlar
import Lavash from "../../../assets/image/shawarma_3296395.png"
import Pitta from "../../../assets/image/falafel_3296535.png"
import KFC from "../../../assets/image/kfc.png"
import Twister from "../../../assets/image/shawarma_3296395.png"
import Haggi from "../../../assets/image/haggi.png"
import Longer from "../../../assets/image/hot-dog_2448087.png"
import Fri from "../../../assets/image/fries_1037775.png"
import Gamburger from "../../../assets/image/burger.png"

import { useEffect, useState } from "react";







export const categories = [
  { id: "fastFood", name: "Fast Food", icon: <IoFastFoodOutline />, background: "/src/assets/image/fastfood.jpg" },
  { id: "pizza", name: "Pizza", icon: <FaPizzaSlice />, background: "/src/assets/image/pizza.jpg" },
  { id: "salat", name: "Salat", icon: <FaBowlFood />, background: "/src/assets/image/salat.jpg" },
  { id: "shirinlik", name: "Shirinliklar", icon: <GiCakeSlice />, background: "/src/assets/image/shirinlik.webp" },
  { id: "ichimlik", name: "Ichimliklar", icon: <RiDrinks2Line />, background: "/src/assets/image/moxito.webp" },
];

export const subCategories = {
  fastFood: [
    { id: "burgers", icon: <FaHamburger />, name: "Burger" },
    { id: "lavash", icon: <img src={Lavash} alt="lavash" />, name: "Lavash" },
    { id: "donar", icon: <GiDonerKebab />, name: "Donar" },
    { id: "hotdog", icon: <FaHotdog />, name: "Hot-Dog" },
    { id: "pitta", icon: <img src={Pitta} alt="pitta" />, name: "Pitta" },
    { id: "kfc", icon: <img src={KFC} alt="kfc" className='kfcImg' />, name: "KFC" },
    { id: "chicken", icon: <GiChickenLeg />, name: "Chicken" },
    { id: "twister", icon: <img src={Twister} alt="twister" />, name: "Twister" },
    { id: "haggi", icon: <img src={Haggi} alt="haggi" />, name: "Haggi" },
    { id: "longer", icon: <img src={Longer} alt="longer" />, name: "Longer" },
    { id: "klab", icon: <LuSandwich />, name: "Klab Sendvich" },
    { id: "garnir", icon: <img src={Fri} alt="fri" />, name: "Garnir" },
  ],
  pizza: [{ id: "pizza", icon: <FaPizzaSlice />, name: "Pizza" }],
  salat: [{ id: "salat", icon: <FaBowlFood />, name: "Salat" }],
  shirinlik: [
    { id: "tort", icon: <BsFillCake2Fill />, name: "Tort" },
    { id: "vafli", icon: <GiCupcake />, name: "Gongkong Vafli" },
    { id: "vanilla", icon: <SiCakephp />, name: "Vanilla" },
  ],
  ichimlik: [
    { id: "gazirovka", icon: <RiDrinks2Line />, name: "Gazirovka" },
    { id: "moxito", icon: <RiDrinks2Line />, name: "Moxito" },
    { id: "cola", icon: <RiDrinks2Line />, name: "Cola" },
    { id: "fanta", icon: <RiDrinks2Line />, name: "Fanta" },
    { id: "sprite", icon: <RiDrinks2Line />, name: "Sprite" },
    { id: "suv", icon: <RiDrinks2Line />, name: "Suv" },
  ]
};

// const products = {
//   burgers: [
//     { id: "burgers", picture: Gamburger, name: "Gamburger", price: 32000, deliveryTime: "20-30 min", rating: 4.5, description: "Delicious beef burger with fresh lettuce, tomato, and cheese." },
//     { id: "lavash", picture: Gamburger, name: "Chizburger", price: 35000, deliveryTime: "20-30 min", rating: 4.7, description: "Juicy chicken burger with crispy bacon, cheddar cheese, and special sauce." },
//     { id: "pitta", picture: Gamburger, name: "Big Gamburger", price: 43000, deliveryTime: "25-35 min", rating: 4.8, description: "Double beef patties with extra cheese, pickles, and our signature sauce." },
//     { id: "haggi", picture: Gamburger, name: "Big Chizburger", price: 48000, deliveryTime: "25-35 min", rating: 4.9, description: "Grilled chicken breast with Swiss cheese, avocado, and garlic aioli." },
//   ],
//   lavash: [
//     { id: "lavash", picture: Lavash, name: "Lavash mini", price: 30000, deliveryTime: "15-25 min", rating: 4.3, description: "Traditional Lavash with choice of beef or chicken, fresh veggies, and tangy sauce." },
//     { id: "lavashchiz", picture: Lavash, name: "Lavash mini pishloqli", price: 33000, deliveryTime: "15-25 min", rating: 4.3, description: "Traditional Lavash with choice of beef or chicken, fresh veggies, and tangy sauce." },
//     { id: "lavashnorm", picture: Lavash, name: "Lavash Obichniy", price: 34000, deliveryTime: "15-25 min", rating: 4.3, description: "Traditional Lavash with choice of beef or chicken, fresh veggies, and tangy sauce." },
//   ],
// };
const url = 'https://navza-back.vercel.app/products';
export const products = (source) => {
  const [allData, setAllData] = useState([]);
  useEffect(() => {
    async function getData() {
      const response = await fetch(url);
      const data = await response.json();
      setAllData(data);
    }
    getData();
  }, [url]);

  return allData.filter(item => item.source === source);
}