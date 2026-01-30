import { configureStore } from "@reduxjs/toolkit";
import categoryReducer from "./category";
import mealsReducer from "./meals";

export const store = configureStore({
  reducer: {
    category: categoryReducer,
    meals: mealsReducer,
  },
});
