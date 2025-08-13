import React, { useState } from "react";

const Card = (props) => {
  const [quantity, setQuantity] = useState(props.quantity);
  const [cost, setcost] = useState(0);

  return (
    <div className="w-72 border-4 rounded-lg overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300">
      <img
        className="w-full h-48 object-cover"
        src={props.image}
        alt={props.name}
      />
      <div className="p-4 flex justify-center flex-col items-center">
        <h3 className="text-lg font-bold">Item: {props.name}</h3>
        <h3 className="text-gray-700">Price: {props.price}</h3>
        <h3 className="text-gray-700">Quantity: {quantity}</h3> 

        <button
          className="border rounded p-1 mt-2 hover:bg-[#A71D31] hover:text-white transition-colors"
          onClick={() => quantity>0?setQuantity(quantity - 1):alert("Out of stock")} 
        >
          Buy now
        </button>
      </div>
    </div>
  );
};

export default Card;
