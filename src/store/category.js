import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { listAllMealsCategories } from "../services/recipeApi";

const initialState = {
  categories: [],
  selectedCategory: null,
  favorites: [],
  loading: false,
  error: null,
  total: 0,
};

export const fetchCategory = createAsyncThunk(
  "categories/fetchCategory",
  async ({ page, limit }) => {
    return await listAllMealsCategories(page, limit);
  }
);

const categorySlice = createSlice({
  name: "category",
  initialState,
  reducers: {
    addFavorites: (state, action) => {
      state.favorites.push(action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCategory.fulfilled, (state, action) => {
        state.loading = false;

        // Assume API returns { data, total }
        state.categories = action.payload.data || action.payload;
        state.total = action.payload.total || state.categories.length;
      })
      .addCase(fetchCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch api";
      });
  },
});

export const { addFavorites } = categorySlice.actions;
export default categorySlice.reducer;
