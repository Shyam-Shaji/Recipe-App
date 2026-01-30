import React from "react";

const CardsItems = ({ category }) => {
  const truncateText = (text, length) => {
    return text.length > length ? text.substring(0, length) + "..." : text;
  };
  return (
    <>
      <div className="card text-black w-96 shadow-sm">
        <figure className="px-10 pt-10">
          <img src={category.strCategoryThumb} alt="" className="rounded-xl" />
        </figure>
        <div className="card-body items-center text-center">
          <h2 className="card-title">{category.strCategory}</h2>
          <p>{truncateText(category.strCategoryDescription, 100)}</p>
          {/* <div className="card-actions">
            <button className="btn btn-primary">Buy Now</button>
          </div> */}
        </div>
      </div>
    </>
  );
};

export default CardsItems;

// bg-base-100
