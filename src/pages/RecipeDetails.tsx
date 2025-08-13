import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useFavorites } from "../context/FavoritesContext";
import { Button } from "../components/ui/button";

interface RecipeDetails {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strInstructions: string;
  strCategory: string;
  strArea: string;
  [key: string]: any; // To handle dynamic ingredient keys
}

export default function RecipeDetails() {
  const { id } = useParams<{ id: string }>();
  const [recipe, setRecipe] = useState<RecipeDetails | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  useEffect(() => {
    const fetchRecipeDetails = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await axios.get(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
        );
        const data = response.data.meals ? response.data.meals[0] : null;
        setRecipe(data);
      } catch (err) {
        setError("Failed to fetch recipe details. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchRecipeDetails();
  }, [id]);

  const handleFavoriteToggle = () => {
    if (recipe) {
      if (isFavorite(recipe.idMeal)) {
        removeFavorite(recipe.idMeal);
      } else {
        addFavorite(recipe);
      }
    }
  };

  if (loading) return <div className="text-center text-gray-500">Loading...</div>;
  if (error) return <div className="text-center text-red-500">{error}</div>;
  if (!recipe) return <div className="text-center text-gray-500">Recipe not found.</div>;

  // Extract ingredients and measurements
  const ingredients = Object.keys(recipe)
    .filter((key) => key.startsWith("strIngredient") && recipe[key])
    .map((key) => ({
      ingredient: recipe[key],
      measure: recipe[`strMeasure${key.slice(13)}`],
    }));

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">{recipe.strMeal}</h1>
      <img
        src={recipe.strMealThumb}
        alt={recipe.strMeal}
        className="w-full h-96 object-cover rounded-lg mb-4"
      />
      <div className="flex justify-between items-center mb-4">
        <p className="text-gray-600">
          <strong>Category:</strong> {recipe.strCategory}
        </p>
        <p className="text-gray-600">
          <strong>Area:</strong> {recipe.strArea}
        </p>
        <Button variant="outline" onClick={handleFavoriteToggle}>
          {isFavorite(recipe.idMeal) ? "Remove from Favorites" : "Add to Favorites"}
        </Button>
      </div>
      <h2 className="text-2xl font-semibold mb-2">Ingredients</h2>
      <ul className="list-disc list-inside mb-4">
        {ingredients.map((item, index) => (
          <li key={index}>
            {item.ingredient} - {item.measure}
          </li>
        ))}
      </ul>
      <h2 className="text-2xl font-semibold mb-2">Instructions</h2>
      <p className="text-gray-700">{recipe.strInstructions}</p>
    </div>
  );
}