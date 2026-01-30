import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { fetchRecipeDetails } from "../store/meals";

const RecipeDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { recipe, loading, error } = useSelector((state) => state.meals);

  useEffect(() => {
    dispatch(fetchRecipeDetails(id));
  }, [dispatch, id]);

  if (loading)
    return <p className="text-center text-gray-600">Loading recipe...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;
  if (!recipe)
    return <p className="text-center text-gray-600">No recipe found.</p>;

  const ingredients = Array.from({ length: 20 }, (_, i) => {
    const ingredient = recipe[`strIngredient${i + 1}`];
    const measure = recipe[`strMeasure${i + 1}`];
    return ingredient && measure ? `${measure} ${ingredient}`.trim() : null;
  }).filter(Boolean);

  const instructions = recipe.strInstructions
    ? recipe.strInstructions.split("\r\n").filter((step) => step.trim())
    : [];

  return (
    <div
      className="min-h-screen bg-white py-8 px-4 sm:px-6 lg:px-8"
      data-aos="fade-up"
    >
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="bg-white shadow-md rounded-lg overflow-hidden">
          <img
            src={recipe.strMealThumb}
            alt={recipe.strMeal}
            className="w-full h-64 object-cover sm:h-80 lg:h-96"
          />
          <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {recipe.strMeal}
            </h1>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div>
                <p className="text-sm text-gray-600">Prep Time</p>
                <p className="text-lg font-semibold text-gray-900">
                  15 mins (estimated)
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Cook Time</p>
                <p className="text-lg font-semibold text-gray-900">
                  30 mins (estimated)
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Servings</p>
                <p className="text-lg font-semibold text-gray-900">
                  4 (estimated)
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Ingredients Section */}
        <div className="mt-8 bg-white shadow-md rounded-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Ingredients</h2>
          <ul className="list-disc pl-6 space-y-2">
            {ingredients.map((ingredient, index) => (
              <li key={index} className="text-gray-700 text-base">
                {ingredient}
              </li>
            ))}
          </ul>
        </div>

        {/* Instructions Section */}
        <div className="mt-8 bg-white shadow-md rounded-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Instructions
          </h2>
          <ol className="list-decimal pl-6 space-y-3">
            {instructions.map((step, index) => (
              <li key={index} className="text-gray-700 text-base">
                {step}
              </li>
            ))}
          </ol>
        </div>

        {/* Notes Section */}
        {(recipe.strSource || recipe.strYoutube) && (
          <div className="mt-8 bg-white shadow-md rounded-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Notes</h2>
            <p className="text-gray-700 text-base">
              {recipe.strSource && (
                <>
                  For more details, visit the{" "}
                  <a
                    href={recipe.strSource}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 underline"
                  >
                    source
                  </a>
                </>
              )}
              {recipe.strSource && recipe.strYoutube && " or "}
              {recipe.strYoutube && (
                <>
                  watch the{" "}
                  <a
                    href={recipe.strYoutube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 underline"
                  >
                    YouTube tutorial
                  </a>
                </>
              )}
              .
            </p>
          </div>
        )}

        {/* Action Button */}
        <div className="mt-8 text-center">
          <button
            className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors"
            onClick={() => navigate("/")}
          >
            Back to Meals
          </button>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetails;
