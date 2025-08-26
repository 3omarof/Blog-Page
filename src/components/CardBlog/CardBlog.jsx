import React from "react";

export default function CardBlog({ infos }) {
  const { title, description, image, category, date } = infos;

  return (
    <div>
      <div className="card rounded-xl overflow-hidden bg-white shadow-md hover:shadow-lg transition-shadow duration-300">
        <img
          src={image}
          alt={title}
          className="w-full h-72 object-cover"
        />
        <div className="card-content p-3">
          <span className="text-xs text-indigo-500 uppercase tracking-wider">{category}</span>
          <h3 className="font-semibold text-2xl text-purple-500 mt-1">{title}</h3>
          <p className="text-gray-600 mt-2">
            {description}
          </p>
          <span className="text-sm text-gray-400 block mt-2">{date}</span>
        </div>
      </div>
    </div>
  );
}
