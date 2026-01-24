import { configureStore } from "@reduxjs/toolkit";
import menuReducer from "../feature/menuSlice";

export const store = configureStore({
  reducer: {
    menu: menuReducer,
     // bizning slice shu yerda
  },
});
