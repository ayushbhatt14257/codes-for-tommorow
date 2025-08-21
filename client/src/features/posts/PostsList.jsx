import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchPosts, removePost, changePage } from "./PostSlice";
import Card from "../../components/Cards";
import Pagination from "../../components/Pagintaion";

const PostsList = () => {
  const dispatch = useDispatch();
  const { allPosts, currentPage, postsPerPage, loading, error } = useSelector(
    (state) => state.posts
  );

  const [startupLoading, setStartupLoading] = useState(true);

  useEffect(() => {
    dispatch(fetchPosts());
    const timer = setTimeout(() => setStartupLoading(false), 5000);
    return () => clearTimeout(timer);
  }, [dispatch]);

  if (startupLoading) return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
  if (loading) return <h2 style={{ textAlign: "center" }}>Fetching Data...</h2>;
  if (error) return <h2 style={{ textAlign: "center" }}>Error: {error}</h2>;

  const indexOfLast = currentPage * postsPerPage;
  const indexOfFirst = indexOfLast - postsPerPage;
  const currentPosts = allPosts.slice(indexOfFirst, indexOfLast);

  const handleRemove = (id) => {
    dispatch(removePost(id));
    if (currentPosts.length === 1 && currentPage > 1) {
      dispatch(changePage(currentPage - 1));
    }
  };

  return (
    <div>
      <div className="grid-container">
        {currentPosts.map((post) => (
          <Card key={post.id} post={post} onRemove={handleRemove} />
        ))}
      </div>
      <Pagination
        totalPosts={allPosts.length}
        postsPerPage={postsPerPage}
        currentPage={currentPage}
        onPageChange={(page) => dispatch(changePage(page))}
      />
    </div>
  );
};

export default PostsList;
