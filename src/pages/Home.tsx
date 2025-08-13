import RecipeCarousel from "../components/RecipeCarousel";
import { useState, useEffect } from "react";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { useDebounce } from "../hooks/useDebounce";
import { searchRecipes, type Meal } from "../api/recipesApi";
import { FaRegHeart, FaHeart } from "react-icons/fa6";
import { useFavorites } from "../context/FavoritesContext";
import { Link } from "react-router-dom";
import { Skeleton } from "../components/ui/skeleton";

export default function Home() {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 400);
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  const [results, setResults] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [trendingRecipes, setTrendingRecipes] = useState<Meal[]>([]);

  useEffect(() => {
    // Initial load
    const loadDefaultRecipes = async () => {
      setLoading(true);
      const data = await searchRecipes("chicken");
      setResults(data);
      setLoading(false);
    };
    loadDefaultRecipes();
  }, []);

  useEffect(() => {
    if (!debouncedSearch) return;
    const fetchRecipes = async () => {
      setLoading(true);
      const data = await searchRecipes(debouncedSearch);
      setResults(data);
      setLoading(false);
    };
    fetchRecipes();
  }, [debouncedSearch]);

  useEffect(() => {
    const fetchTrendingRecipes = async () => {
      const data = await searchRecipes("chicken"); // Example query for trending recipes
      setTrendingRecipes(data?.slice(0, 5) || []); // Limit to 5 trending recipes
      setError(data ? "" : "Failed to fetch trending recipes");
    };
    fetchTrendingRecipes();
  }, []);

  const handleFavoriteToggle = (recipe: Meal) => {
    if (isFavorite(recipe.idMeal)) {
      removeFavorite(recipe.idMeal);
    } else {
      addFavorite(recipe);
    }
  };

  return (
    <div>
      <RecipeCarousel recipes={trendingRecipes} />
      <h2 className="text-2xl font-bold mb-6 text-center">Find a Recipe</h2>
      <div className="max-w-xl mx-auto mb-8">
        <Input
          type="text"
          placeholder="Search recipes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full"
        />
      </div>

      {loading && (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {[...Array(8)].map((_, index) => (
            <Skeleton key={index} className="h-40 w-full rounded-md" />
          ))}
        </div>
      )}
      {error && <div className="text-center text-red-500">{error}</div>}

      {/* Grid of Recipe Cards */}
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {results.length === 0 && !loading && !error ? (
          <div className="col-span-full text-center text-gray-500">
            No recipes found.
          </div>
        ) : (
          results.map((recipe) => (
            <div
              key={recipe?.idMeal}
              className="glass p-4 flex flex-col items-center"
            >
              <img
                src={recipe?.strMealThumb}
                alt={recipe?.strMeal}
                className="w-full h-40 object-cover rounded-md mb-4"
              />
              <h3 className="font-semibold text-lg mb-2 text-center">
                {recipe.strMeal}
              </h3>
              <Link
                to={`/recipe/${recipe.idMeal}`}
                // className="text-blue-500 underline"
              >
                <Button
                variant="outline"
                className="mt-auto cursor-pointer"
              >
                View Details
              </Button>
              </Link>
              <div
                className="absolute top-2 right-2 cursor-pointer"
                onClick={() => handleFavoriteToggle(recipe)}
              >
                {isFavorite(recipe.idMeal) ? <FaHeart /> : <FaRegHeart />}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}