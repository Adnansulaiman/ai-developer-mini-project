import axios from "axios";

// Base URL for TheMealDB API
const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

// Define TypeScript interfaces for API responses
export interface Meal {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory?: string;
  strArea?: string;
  strInstructions?: string;
  [key: string]: any; // Optional to handle any additional properties
}

export interface SearchRecipesResponse {
  meals: Meal[] | null;
}

export interface GetRecipeByIdResponse {
  meals: Meal[] | null;
}

// Function to search recipes by query
export async function searchRecipes(query: string): Promise<Meal[]> {
  try {
    const response = await axios.get<SearchRecipesResponse>(
      `${BASE_URL}/search.php?s=${query}`
    );

    if (!response.data.meals) {
      return [];
    }

    return response.data.meals;
  } catch (error) {
    console.error("Error fetching recipes:", error);
    return [];
  }
}

// Function to get recipe details by ID
export async function getRecipeById(id: string): Promise<Meal | null> {
  try {
    const response = await axios.get<GetRecipeByIdResponse>(
      `${BASE_URL}/lookup.php?i=${id}`
    );

    if (!response.data.meals || response.data.meals.length === 0) {
      return null;
    }

    return response.data.meals[0];
  } catch (error) {
    console.error("Error fetching recipe by ID:", error);
    return null;
  }
}