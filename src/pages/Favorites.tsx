import { useFavorites } from "../context/FavoritesContext";
import { Button } from "../components/ui/button";
import { Link } from "react-router-dom";

export default function Favorites() {
  const { favorites, removeFavorite } = useFavorites();

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-center">Your Favorites</h2>
      {favorites.length === 0 ? (
        <div className="text-center text-gray-500">No favorite recipes yet.</div>
      ) : (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {favorites.map((recipe) => (
            <div
              key={recipe.idMeal}
              className="glass p-4 flex flex-col items-center relative"
            >
              <img
                src={recipe.strMealThumb}
                alt={recipe.strMeal}
                className="w-full h-40 object-cover rounded-md mb-4"
              />
              <h3 className="font-semibold text-lg mb-2 text-center">
                {recipe.strMeal}
              </h3>
              <Link
                to={`/recipe/${recipe.idMeal}`}
                className="text-blue-500 underline mb-4"
              >
                View Details
              </Link>
              <Button
                variant="outline"
                className="mt-auto"
                onClick={() => removeFavorite(recipe.idMeal)}
              >
                Remove from Favorites
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}