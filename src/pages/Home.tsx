import { useState, useEffect } from "react";
import { useDebounce } from "../hooks/useDebounce";
import { searchRecipes, type Meal } from "../api/recipesApi";
import { Skeleton } from "../components/ui/skeleton";
import { Button } from "../components/ui/button";
import RecipeCarousel from "../components/RecipeCarousel";
import { useFavorites } from "../context/FavoritesContext";
import { MultiSelect } from "../components/ui/multi-select";

const INGREDIENTS = [
  "Chicken",
  "Beef",
  "Pork",
  "Fish",
  "Egg",
  "Cheese",
  "Tomato",
  "Onion",
  "Garlic",
  "Potato",
];

export default function Home() {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 400);
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  const [results, setResults] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [trendingRecipes, setTrendingRecipes] = useState<Meal[]>([]);
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);

  const fetchRecipes = async () => {
    setLoading(true);
    setError("");
    try {
      const query = [
        debouncedSearch, // Include the debounced search term
        ...selectedIngredients,
      ]
        .filter(Boolean) // Remove empty values
        .join(",");
      const data = await searchRecipes(query || "chicken"); // Default to "chicken" if no query
      setResults(data);
    } catch (err) {
      setError("Failed to fetch recipes. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Fetch trending recipes on mount
  useEffect(() => {
    const fetchTrendingRecipes = async () => {
      try {
        const data = await searchRecipes("chicken"); // Replace "trending" with the appropriate query
        setTrendingRecipes(data?.slice(0, 5) || []); // Limit to 10 trending recipes
      } catch (err) {
        console.error("Failed to fetch trending recipes:", err);
      }
    };

    fetchTrendingRecipes();
  }, []);

  // Fetch recipes when selected ingredients or debounced search term changes
  useEffect(() => {
    fetchRecipes();
  }, [debouncedSearch, selectedIngredients]);

  const handleRetry = () => {
    fetchRecipes();
  };

  return (
    <div>
      <RecipeCarousel recipes={trendingRecipes} />

      <h2 className="text-2xl font-bold mb-6 text-center">Find a Recipe</h2>
      <div className="max-w-xl mx-auto mb-8">
        <input
          type="text"
          placeholder="Search recipes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-2 border rounded-md mb-4"
        />
        <MultiSelect
          options={INGREDIENTS}
          selected={selectedIngredients}
          onChange={setSelectedIngredients}
          placeholder="Select ingredients..."
        />
      </div>

      {loading && (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {[...Array(8)].map((_, index) => (
            <Skeleton key={index} className="h-40 w-full rounded-md" />
          ))}
        </div>
      )}

      {error && (
        <div className="text-center text-red-500">
          <p>{error}</p>
          <Button onClick={handleRetry} className="mt-4">
            Retry
          </Button>
        </div>
      )}

      {!loading && !error && results.length > 0 && (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {results.map((recipe) => (
            <div
              key={recipe.idMeal}
              className="glass p-4 flex flex-col items-center"
            >
              <img
                src={recipe.strMealThumb}
                alt={recipe.strMeal}
                className="w-full h-40 object-cover rounded-md mb-4"
              />
              <h3 className="font-semibold text-lg mb-2 text-center">
                {recipe.strMeal}
              </h3>
              <Button
                variant="outline"
                className="mt-auto"
                onClick={() =>
                  isFavorite(recipe.idMeal)
                    ? removeFavorite(recipe.idMeal)
                    : addFavorite(recipe)
                }
              >
                {isFavorite(recipe.idMeal)
                  ? "Remove from Favorites"
                  : "Add to Favorites"}
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}