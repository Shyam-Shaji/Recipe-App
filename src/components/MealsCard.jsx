import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { fetchMeals } from "../store/meals";

const MealsCard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { meals, loading, error, total } = useSelector((state) => state.meals);

  const [page, setPage] = useState(1);
  const limit = 6;

  useEffect(() => {
    dispatch(fetchMeals({ page, limit }));
  }, [dispatch, page, limit]);

  // const totalPages = Math.ceil(total / limit);

  // const handlePrev = () => {
  //   if (page > 1) setPage(page - 1);
  // };

  // const handleNext = () => {
  //   if (page < totalPages) setPage(page + 1);
  // };

  return (
    <div className="mt-6">
      {/* Meals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading && <p>Loading meals...</p>}
        {error && <p className="text-red-500">{error}</p>}
        {meals.map((meal, index) => (
          <div
            key={meal.idMeal}
            className="card text-black w-96 shadow-sm mx-auto"
            data-aos="fade-up"
            data-aos-delay={index * 100}
            data-aos-anchor-placement="top-bottom"
          >
            <figure className="px-10 pt-10">
              <img
                src={meal.strMealThumb}
                alt={meal.strMeal}
                className="rounded-xl"
              />
            </figure>
            <div className="card-body items-center text-center">
              <h2 className="card-title">{meal.strMeal}</h2>
              <p>
                A card component has a figure, a body part, and inside body
                there are title and actions parts
              </p>
              <div className="card-actions">
                <button
                  className="btn btn-primary"
                  onClick={() => navigate(`/recipie/${meal.idMeal}`)}
                >
                  View Recipe
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MealsCard;
