import React from 'react';

const DishCard = ({ dish }) => {
  return (
    <div className="dish-card">
      <div className="dish-image-container">
        {/* You can use a default image if dish.image is null */}
        <img
          src={dish.image || dish.category.image}
          alt={dish.name}
          className="dish-image"
        />
      </div>
      <div className="dish-details">
        <h3 className="dish-name">{dish.name}</h3>
        <p className="dish-category">
          <span className="label">Category:</span> {dish.category.name}
        </p>
        <p className="dish-type">
          <span className="label">Type:</span> {dish.type}
        </p>
        <p className="dish-description">{dish.description}</p>
      </div>
    </div>
  );
};

export default DishCard;