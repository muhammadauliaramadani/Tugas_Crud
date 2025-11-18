import { useState, useEffect } from "react";
import { createPost, updatePost, getUsers } from "../service/api";

const PostForm = ({ post, onSuccess }) => {
  const [form, setFormData] = useState({
    title: "",
    content: "",
    userId: "",
  });
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchUsers();
    if (post) {
      setFormData({
        title: post.title,
        content: post.content,
        userId: post.userId,
      });
    }
  }, [post]);

  const fetchUsers = async () => {
    try {
      const response = await getUsers();
      setUsers(response.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      title: form.title,
      content: form.content,
      userId: parseInt(form.userId),
    };

    try {
      if (post) {
        await updatePost(post.id, data);
      } else {
        await createPost(data);
      }
      setFormData({
        title: "",
        content: "",
        userId: "",
      });

      onSuccess();
    } catch (error) {
      alert("Gagal menyimpan data");
    }
  };

  return (
    <div className="card mb-4">
      <div className="card-body">
        <h5 className="card-title">{post ? "Edit" : "Tambah"} Post</h5>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Title</label>
            <input
              type="text"
              name="title"
              className="form-control"
              value={form.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Content</label>
            <textarea
              name="content"
              className="form-control"
              value={form.content}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">User</label>
            <select
              name="userId"
              className="form-control"
              value={form.userId}
              onChange={handleChange}
              required
            >
              <option value="">Select User</option>
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name} ({user.email})
                </option>
              ))}
            </select>
          </div>

          <button type="submit" className="btn btn-primary">
            Simpan
          </button>

          {post && (
            <button
              type="button"
              className="btn btn-secondary ms-2"
              onClick={() => {
                setFormData({
                  title: "",
                  content: "",
                  userId: "",
                });
                onSuccess();
              }}
            >
              Batal
            </button>
          )}
        </form>
      </div>
    </div>
  );
};

export default PostForm;
