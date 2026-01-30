import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { listAllMeals, fetchRecipeDetailsById } from "../services/recipeApi";

const initialState = {
  meals: [],
  recipe: null, // Renamed from selectMeals
  favorites: [],
  loading: false,
  error: null,
  total: 0,
};

export const fetchMeals = createAsyncThunk(
  "meals/fetchMeals",
  async ({ page, limit }) => {
    return await listAllMeals(page, limit);
  }
);

export const fetchRecipeDetails = createAsyncThunk(
  "meals/fetchRecipeDetails",
  async (id) => {
    return await fetchRecipeDetailsById(id);
  }
);

const mealsSlice = createSlice({
  name: "meals",
  initialState,
  reducers: {
    addFavorite: (state, action) => {
      state.favorites.push(action.payload);
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchMeals.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMeals.fulfilled, (state, action) => {
        state.loading = false;
        state.meals = action.payload.data || action.payload;
        state.total = action.payload.totoal || state.meals.length;
      })
      .addCase(fetchMeals.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch meals api";
      })
      .addCase(fetchRecipeDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRecipeDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.recipe = action.payload;
      })
      .addCase(fetchRecipeDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch recipe details";
      });
  },
});

export const { addFavorite } = mealsSlice.actions;
export default mealsSlice.reducer;
