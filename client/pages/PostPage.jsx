import { useState } from "react";
import PostList from "../components/PostList";
import PostForm from "../components/PostForm";

const PostPage = () => {
  const [selected, setSelected] = useState(null);
  const [refresh, setRefresh] = useState(0);

  const handleSuccess = () => {
    setSelected(null);
    setRefresh((prev) => prev + 1);
  };

  return (
    <div className="container py-4">
      <h2 className="mb-4">Management Posts</h2>
      <PostForm post={selected} onSuccess={handleSuccess} />
      <PostList key={refresh} onEdit={setSelected} />
    </div>
  );
};

export default PostPage;
