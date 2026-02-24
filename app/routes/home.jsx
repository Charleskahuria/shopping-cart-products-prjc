import { Welcome } from "../welcome/welcome";
import { useState } from "react";

export function meta() {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  const [cart, setCart] = useState([]);

  const cards = [
    {
      image: "/images/image-waffle-desktop.jpg",
      name: "Waffle",
      description: "Waffle with berries",
      price: "$6.50",
    },
    {
      image: "/images/image-creme-brulee-desktop.jpg",
      name: "Creme Brulee",
      description: "Vanila creme brulee",
      price: "$7.00",
    },
    {
      image: "/images/image-macaron-desktop.jpg",
      name: "Macarons",
      description: "Macaron Mix of 5",
      price: "$8.00",
    },
    {
      image: "/images/image-tiramisu-desktop.jpg",
      name: "Tiramisu",
      description: "Classic tiramisu",
      price: "$5.50",
    },
    {
      image: "/images/image-baklava-desktop.jpg",
      name: "Baklava",
      description: "Pastatio backlava",
      price: "$4.00",
    },
    {
      image: "/images/image-meringue-desktop.jpg",
      name: "Pie",
      description: "Lemmon Meringue Pie",
      price: "$5.00",
    },
    {
      image: "/images/image-cake-desktop.jpg",
      name: "Cake",
      description: "Red Velvet Cake",
      price: "$4.50",
    },
    {
      image: "/images/image-brownie-desktop.jpg",
      name: "Brownie",
      description: "Salted Caramel Brownie",
      price: "$5.50",
    },
    {
      image: "/images/image-panna-cotta-desktop.jpg",
      name: "Panna Cotta",
      description: "Vanilla Panna Cotta",
      price: "$6.50",
    },
  ];

  return (
    <main className="bg-pink-50 p-9 flex gap-5">
      <div className="flex-1">
        <h1 className="text-2xl text-black font-bold">Desserts</h1>
        <div className="grid grid-cols-3 gap-4 mt-3">
          {cards.map((card, index) => (
            <Card key={index} {...card} onAdd={handleAddToCart} />
          ))}
        </div>
      </div>
      <div className="bg-white p-5 rounded-lg h-full">
        <h2 className="text-orange-400 font-bold">
          Your cart (
          <span className="border-b-amber-200 p-3">{cart.length}</span>)
        </h2>
        <div className="flex flex-col items-center justify-center mt-4">
          <img src="/images/illustration-empty-cart.svg" alt="an empty cart" />
          <p className="text-gray-500 text-sm">Your added items appear here</p>
        </div>
      </div>
    </main>
  );
  function Button({ text, onClick }) {
    return (
      <button
        className="bg-white px-3 py-2 text-black text-sm font-bold rounded-3xl flex items-center absolute -bottom-3 left-1/2 transform -translate-x-1/2"
        onClick={onClick}
      >
        <img src="/images/icon-add-to-cart.svg" alt="Add to cart icon" />
        {text}
      </button>
    );
  }
  function Card({ image, name, description, price, onAdd }) {
    return (
      <div className="w-full">
        <div
          style={{ backgroundImage: `url(${image})` }}
          className="bg-cover bg-center w-full h-64 relative rounded-lg h"
        >
          <Button
            text="Add to Cart"
            onClick={() => onAdd({ image, name, description, price })}
          />
        </div>
        <div className="pt-9">
          <span className="text-sm text-gray-700">{name}</span>
          <p className="text-gray-800 font-bold">{description}</p>
          <h4 className="text-orange-400 font-bold">{price}</h4>
        </div>
      </div>
    );
  }
  function handleAddToCart(item) {
    setCart([...cart, item]);
  }
}
