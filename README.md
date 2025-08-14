
# 🍽️ Recipe Finder App

  

A modern, responsive recipe browsing application built with **React**, **TypeScript**, **Tailwind CSS**, **shadcn/ui**, and **Swiper.js**.

This app allows users to search recipes by keyword, filter by ingredients, browse trending recipes, and save their favorites — all with a clean, mobile-friendly UI.

  

---

  

## 📌 Project Overview

  

The **Recipe Finder App** helps food lovers discover recipes quickly and interactively.

It integrates with an external recipes API to fetch real-time recipe data, lets users filter by ingredients, and provides an engaging browsing experience with carousels, favorites management, and detailed recipe views.

  

---

  

## 🛠 Tech Stack

  

-  **React + Vite** – Fast and modern React development setup

-  **TypeScript** – Static typing for better maintainability

-  **Tailwind CSS** – Utility-first styling

-  **shadcn/ui** – Accessible, reusable UI components

-  **Swiper.js** – Responsive, touch-enabled carousels

-  **Axios** – Promise-based HTTP requests

-  **React Icons** – Icon library

-  **LocalStorage** – Persist user favorites

  

---

  

## 🚀 Features

  

### Core Features

1.  **Responsive Layout**

- Sidebar + header navigation

- Collapsible mobile sidebar

2.  **Home Page Search**

- Search recipes by keyword with debounce for performance

- Results displayed in a responsive grid

3.  **Trending Recipes Carousel**

- Swiper.js horizontal scrolling

- Works seamlessly on mobile & desktop

4.  **Favorites Management**

- Save/remove recipes to favorites

- Favorites stored in `localStorage`

5.  **Recipe Details Page**

- Full details: ingredients, instructions, image

- "Favorite" toggle button

  

### Additional Features

6.  **Loading Skeletons**

- Smooth loading states using shadcn/ui

7.  **Ingredient Filter**

- Multi-select dropdown for filtering recipes by ingredients

8.  **API Integration**

- Fetch recipes from external API

- Ingredient-based and keyword-based search

  

---

  

## 🔌 API Usage

  

This app integrates with **TheMealDB API** (or your chosen recipe API).

Example endpoints:

- **Search by keyword**
 [https://www.themealdb.com/api/json/v1/1/search.php?s={keyword}](http%20%20%20https://www.themealdb.com/api/json/v1/1/search.php?s=%7Bkeyword%7D)
 - **Filter by ingredient**
 [https://www.themealdb.com/api/json/v1/1/filter.php?i={ingredient}
](https://www.themealdb.com/api/json/v1/1/filter.php?i=%7Bingredient%7D)
- **Recipe details by ID**
[https://www.themealdb.com/api/json/v1/1/lookup.php?i={id}
](https://www.themealdb.com/api/json/v1/1/lookup.php?i=%7Bid%7D)

---

## ⚙️ Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/recipe-finder-app.git
   cd recipe-finder-app
2. **Install dependencies**
	```bash
	npm install
3. **Run the development server**
	```bash
	npm run dev
4. **Build for production**
	```bash
	npm run build

## 📜 Prompt Documentation

This project was built using **GitHub Copilot** and prompt-driven development.  

### Prompts Used

1. **Scaffold Project**  
   Scaffold a new React + TypeScript + Tailwind CSS project using Vite.  
   Install and configure `shadcn/ui`, `Swiper.js`, and `react-icons`.  
   Ensure Tailwind is fully set up and shadcn components are working.

2. **Layout Component**  
   Create a Layout component with a responsive sidebar and header using `shadcn/ui` and Tailwind.  
   Sidebar should have navigation links for **Home**, **Favorites**, and **About**.  
   For mobile, make the sidebar collapsible. Use `react-icons` for icons next to the nav links.

3. **Home Page with Search**  
   Create a Home page with a search input to find recipes by keyword.  
   Use a shadcn `Input` component with a debounce hook for better performance.  
   Display results in a responsive grid with recipe cards.  
   Each card should show recipe image, name, and a **“View Details”** button.

4. **API Integration**  
   Connect API data into the Home component.

5. **Trending Recipes Carousel**  
   Create a horizontal recipe carousel using `Swiper.js` to display trending recipes.  
   Use `shadcn/ui` Card components inside Swiper slides.  
   Make it responsive for mobile and desktop.

6. **Favorites Context**  
   Create a `FavoritesContext` to store and manage favorite recipes in `localStorage`.  
   Provide functions:
   - `addFavorite(recipe)`
   - `removeFavorite(id)`
   - `isFavorite(id)`  
   Wrap the app in this context provider.

7. **Recipe Details Page**  
   Create a recipe details page that displays full recipe info including ingredients, instructions, and image.  
   Use Axios to fetch recipe details by ID.  
   Add a **Favorite** toggle button that uses the `FavoritesContext`.

8. **Loading Skeletons**  
   Add loading skeletons using `shadcn/ui` for recipes while fetching.

9. **Ingredient Search Filter**  
   Add an ingredient search filter to the Home page.  
   Create a multi-select dropdown using `shadcn/ui` that lets the user choose ingredients.  
   Fetch recipes that contain all selected ingredients and update the results grid.


