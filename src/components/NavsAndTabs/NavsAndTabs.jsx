export default function NavsAndTabs({ activeCategory, setActiveCategory }) {
  return (
    <div className="mt-32 text-center">
      
      <button
        onClick={() => setActiveCategory("all")}
        className={`mr-3 px-4 py-2 rounded-lg font-semibold transition-colors duration-300 
          ${activeCategory === "all" ? "bg-indigo-600 text-white" : "bg-gray-200 text-gray-800"}
        `}
      >
        All
      </button>

      <button
        onClick={() => setActiveCategory("tech")}
        className={`mr-3 px-4 py-2 rounded-lg font-semibold transition-colors duration-300 
          ${activeCategory === "tech" ? "bg-indigo-600 text-white" : "bg-gray-200 text-gray-800"}
        `}
      >
        Tech
      </button>

      <button
        onClick={() => setActiveCategory("travel")}
        className={`mr-3 px-4 py-2 rounded-lg font-semibold transition-colors duration-300 
          ${activeCategory === "travel" ? "bg-indigo-600 text-white" : "bg-gray-200 text-gray-800"}
        `}
      >
        Travel
      </button>

      <button
        onClick={() => setActiveCategory("food")}
        className={`mr-3 px-4 py-2 rounded-lg font-semibold transition-colors duration-300 
          ${activeCategory === "food" ? "bg-indigo-600 text-white" : "bg-gray-200 text-gray-800"}
        `}
      >
        Food
      </button>
    </div>
  );
}
