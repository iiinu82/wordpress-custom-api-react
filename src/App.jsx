import { useEffect, useState } from "react";
import "./App.css";
import Header from "./assets/template/Header";
import PostDetail from "./assets/template/PostDetail";
import WordPressArea from "./assets/template/WordPressArea";
import { Routes, Route } from "react-router-dom";
import Cart from "./assets/template/Cart";
// トースト（自動で消えるアラート窓）
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const [posts, setPosts] = useState([]);
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    fetch("https://huku82.net/portfolio/wp-json/wp/v2/toy?_embed&per_page=100")
      .then((response) => response.json())
      .then((data) => {
        setPosts(data);
      });
  }, []);

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<WordPressArea posts={posts} />} />
        <Route path="/wordpress" element={<WordPressArea posts={posts} />} />
        <Route
          path="/wordpress/:postId"
          element={
            <PostDetail
              posts={posts}
              cartItems={cartItems}
              setCartItems={setCartItems}
            />
          }
        />
        <Route
          path="/wordpress/cart"
          element={<Cart cartItems={cartItems} setCartItems={setCartItems} />}
        />
      </Routes>
      <ToastContainer
        position="bottom-right"
        autoClose={2300}
        hideProgressBar
        newestOnTop
        // closeOnClick
        pauseOnHover
        theme="light"
      />
    </>
  );
}

export default App;
