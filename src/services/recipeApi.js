import axios from "axios";

const API_BASE = "https://www.themealdb.com/api/json/v1/1";

export const listAllMealsCategories = async (page, limit) => {
  try {
    const response = await axios.get(`${API_BASE}/categories.php`);
    // console.log("Response Data: ", response.data);
    const categories = response.data.categories || [];
    const start = (page - 1) * limit;
    const end = start + limit;
    return categories.slice(start, end);
  } catch (error) {
    console.error("API Error list all meals categories", error);
    return [];
  }
};

export const listAllMeals = async (page, limit) => {
  try {
    const response = await axios.get(`${API_BASE}/search.php?s=chicken`);
    console.log("Response list all meals:", response.data.meals);
    const meals = response.data.meals || [];
    const start = (page - 1) * limit;
    const end = start + limit;
    return meals.slice(start, end);
  } catch (error) {
    console.error("APi Error listing all meals", error);
    return [];
  }
};

export const fetchRecipeDetailsById = async (id) => {
  try {
    const response = await axios.get(`${API_BASE}/lookup.php?i=${id}`);
    console.log("Response recipe details:", response.data.meals);
    return response.data.meals ? response.data.meals[0] : null;
  } catch (error) {
    console.error("API Error fetching recipe details by id", error);
    throw error;
  }
};
