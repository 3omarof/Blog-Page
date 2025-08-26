import React, { useState } from "react";
import CardBlog from "../CardBlog/CardBlog";
import NavsAndTabs from "../NavsAndTabs/NavsAndTabs";
import Pagination from "../Pagination/Pagination";
import  posts  from "../../posts";
export default function Blogs() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPosts = posts
    .filter((post) =>
      activeCategory === "all" ? true : post.category === activeCategory
    )
    .filter((post) =>
      post.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

  return (
    <div className="container py-5">
      <NavsAndTabs
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
      />

      <div className=" text-center py-5">
        <input
          type="search"
          placeholder="Search By Title..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="md:w-1/2 w-full py-2 pl-10 pr-3 rounded-full border border-gray-300 focus:border-purple-700 focus:ring focus:ring-purple-200 outline-none shadow-sm transition"
        />
      </div>

      <Pagination posts={filteredPosts} />
    </div>
  );
}
