import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import "./PostDetail.css";
import { toast } from "react-toastify";

function PostDetail({ posts, cartItems, setCartItems }) {
  const { postId } = useParams();
  const [searchParams] = useSearchParams();
  const searchWord = searchParams.get("q") || "";
  const [post, setPost] = useState(null);
  const [image, setImage] = useState(null);
  const [addQuantity, setAddQuantity] = useState(1);

  useEffect(() => {
    fetch(`https://huku82.net/portfolio/wp-json/wp/v2/toy/${postId}?_embed`)
      .then((response) => response.json())
      .then((data) => {
        setPost(data);
        setAddQuantity(1);
      });
  }, [postId]);

  useEffect(() => {
    if (!post?.acf?.pic1) return;

    fetch(`https://huku82.net/portfolio/wp-json/wp/v2/media/${post.acf.pic1}`)
      .then((response) => response.json())
      .then((data) => {
        setImage(data);
      });
  }, [post]);

  if (!post) {
    return <p>読み込み中です。</p>;
  }

  const acf = post.acf || {};

  const sidePosts = posts.filter((item) => {
    const title = item.title.rendered.toLowerCase();

    const matchesSearch = title.includes(searchWord.toLowerCase());
    // const isNotCurrentPost = item.id !== Number(postId);

    return matchesSearch;
    // && isNotCurrentPost;
  });

  const handleIncrease = () => setAddQuantity((prev) => prev + 1);

  const handleDecrease = () => {
    if (addQuantity > 1) {
      setAddQuantity((prev) => prev - 1);
    }
  };

  // カートに追加する
  const handleAddToCart = () => {
    // すでにカートにあるアイテムと今入れるアイテムが同じならexistingItemとする
    const existingItem = cartItems.find((cartItem) => {
      return cartItem.id === post.id;
    });

    if (existingItem) {
      // すでにカートにある商品なら、個数だけ増やす
      setCartItems(
        cartItems.map((cartItem) => {
          if (cartItem.id === post.id) {
            return {
              ...cartItem,
              quantity: cartItem.quantity + addQuantity,
            };
          }

          return cartItem;
        }),
      );
    } else {
      // 初めて追加する商品なら、商品情報ごと追加する
      setCartItems([
        ...cartItems,
        {
          id: post.id,
          title: post.title.rendered,
          price: Number(acf.price),
          image: image?.source_url,
          quantity: addQuantity,
        },
      ]);
    }
    toast.success(
      <>
        <i className="fa-solid fa-cart-shopping toast-cart-icon"></i>
        {post.title.rendered}をカートに{addQuantity}個追加しました
      </>,
      {
        icon: false,
      },
    );
    // setAddQuantity(1);
  };

  return (
    <div className="post-detail-layout">
      <article className="post-detail">
        <Link
          className="back-to-list"
          to={`/wordpress?q=${encodeURIComponent(searchWord)}`}
        >
          ← 一覧へ戻る
        </Link>

        {/* カートエリア */}
        <div className="cart-area">
          <div className="quantity-control">
            <button onClick={handleDecrease}>-</button>
            <p>{addQuantity}</p>
            <button onClick={handleIncrease}>+</button>
          </div>

          <button className="add-cart-button" onClick={handleAddToCart}>
            <i className="fa-solid fa-cart-arrow-down cart-icon"></i>
            カートに追加
          </button>

          <Link to="/wordpress/cart" className="cart-page-link">
            カートを見る
          </Link>
        </div>

        <h1 className="post-title">{post.title.rendered}</h1>
        <div className="top-area">
          {image && (
            <img
              className="toy-main-image"
              src={image.source_url}
              alt={image.alt_text || post.title.rendered}
            />
          )}

          <dl className="toy-info">
            <div>
              <dt>価格</dt>
              <dd>{acf.price}円</dd>
            </div>

            <div>
              <dt>発売日</dt>
              <dd>{acf["release-date"]}</dd>
            </div>

            <div>
              <dt>対象年齢</dt>
              <dd>{acf["target-age"]}</dd>
            </div>
          </dl>
        </div>

        {acf.description && (
          <section className="toy-description">
            <h2>商品説明</h2>
            <p>{acf.description}</p>
          </section>
        )}
      </article>

      {/* サイドバー */}
      <aside className="post-sidebar">
        <p className="post-sidebar-title">
          {searchWord ? `「${searchWord}」の検索結果` : "商品一覧"}
        </p>

        <div className="post-sidebar-list">
          {sidePosts.map((item) => (
            <Link
              className="post-sidebar-link"
              to={`/wordpress/${item.id}?q=${encodeURIComponent(searchWord)}`}
              key={item.id}
            >
              {item.title.rendered}
            </Link>
          ))}
        </div>
      </aside>
    </div>
  );
}

export default PostDetail;
