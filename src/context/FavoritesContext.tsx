import { createContext, useContext, useState, useEffect } from "react";
import { type Meal } from "../api/recipesApi";

interface FavoritesContextType {
  favorites: Meal[];
  addFavorite: (recipe: Meal) => void;
  removeFavorite: (idMeal: string) => void;
  isFavorite: (idMeal: string) => boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export const FavoritesProvider = ({ children }: { children: React.ReactNode }) => {
  const [favorites, setFavorites] = useState<Meal[]>([]);

  // Load favorites from localStorage on initial render
  useEffect(() => {
    try {
      const storedFavorites = localStorage.getItem("favorites");
      if (storedFavorites) {
        setFavorites(JSON.parse(storedFavorites));
      }
    } catch (error) {
      console.error("Failed to load favorites from localStorage:", error);
    }
  }, []);

  // Save favorites to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem("favorites", JSON.stringify(favorites));
    } catch (error) {
      console.error("Failed to save favorites to localStorage:", error);
    }
  }, [favorites]);

  const addFavorite = (recipe: Meal) => {
    setFavorites((prev) => [...prev, recipe]);
  };

  const removeFavorite = (idMeal: string) => {
    setFavorites((prev) => prev.filter((recipe) => recipe.idMeal !== idMeal));
  };

  const isFavorite = (idMeal: string) => {
    return favorites.some((recipe) => recipe.idMeal === idMeal);
  };

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider> 
  );
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites must be used within a FavoritesProvider");
  }
  return context;
};