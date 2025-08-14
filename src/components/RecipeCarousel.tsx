import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "../components/ui/card";
import { Button } from "../components/ui/button";
import {type Meal } from "../api/recipesApi";

interface RecipeCarouselProps {
  recipes: Meal[];
}

const RecipeCarousel = ({ recipes }: RecipeCarouselProps) => {
  if (recipes.length === 0) {
    return <div>No trending recipes available.</div>;
  }

  return (
    <div className="my-8">
      <h2 className="text-2xl font-bold mb-4 text-center">Trending Recipes</h2>
      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={16}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        breakpoints={{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
        {recipes.map((recipe) => (
          <SwiperSlide key={recipe.idMeal}>
            <Card className="glass">
              <CardHeader>
                <img
                  src={recipe.strMealThumb}
                  alt={recipe.strMeal}
                  className="w-full h-40 object-cover rounded-t-md"
                />
              </CardHeader>
              <CardContent>
                <CardTitle className="text-lg font-semibold">{recipe.strMeal}</CardTitle>
              </CardContent>
              <CardFooter>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => alert(`View details for ${recipe.strMeal}`)}
                >
                  View Details
                </Button>
              </CardFooter>
            </Card>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default RecipeCarousel;