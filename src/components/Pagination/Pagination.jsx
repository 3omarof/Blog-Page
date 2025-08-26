import { useState } from "react";
import CardBlog from "../CardBlog/CardBlog";

export default function Pagination({ posts }) {
  const [currentPage, setCurrentPage] = useState(1);
  const cardsPerPage = 6;
  const firstIndex = (currentPage - 1) * cardsPerPage;
  const lastIndex = cardsPerPage + firstIndex;
  const cardsAtPage = posts.slice(firstIndex, lastIndex);
  const totalPages = Math.ceil(posts.length / cardsPerPage);

  return (
    <div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
        {cardsAtPage.map((post) => (
          <CardBlog key={post.id} infos={post} />
        ))}
      </div>
      <div className=" text-center py-6">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            className={
              currentPage === i + 1
                ? "bg-purple-800 underline text-white mr-2 p-2 rounded"
                : "bg-purple-500 text-white mr-2 p-2 rounded"
            }
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}
