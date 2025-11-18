import { BrowserRouter, Route, Routes, Link } from "react-router-dom";
import PostPage from "../pages/PostPage";
import UserPage from "../pages/UserPage";

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <Link className="navbar-brand" to="/">
            React CRUD
          </Link>
          <div className="navbar-nav">
            <Link className="nav-link" to="/users">
              Users
            </Link>
            <Link className="nav-link" to="/posts">
              Posts
            </Link>
          </div>
        </div>
      </nav>
      <Routes>
        <Route
          path="/"
          element={
            <div className="container py-5 text-center">
              <h1>Selamat Datang di React CRUD</h1>
              <p className="lead">
                Atur data dengan mudah dan menarikkan aplikasi yang lebih baik
              </p>
            </div>
          }
        />
        <Route path="/users" element={<UserPage />} />
        <Route path="/posts" element={<PostPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
