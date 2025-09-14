import React from 'react';
import DishCard from './DishCard'; // Assuming DishCard.js is in the same directory

const DishList = ({ dishes }) => {
  return (
    <div className="dish-list-container">
      {dishes.map((dish) => (
        <DishCard key={dish.id} dish={dish} />
      ))}
    </div>
  );
};

export default DishList;