import { FaStar, FaRegStarHalfStroke } from "react-icons/fa6";
import { FaCartArrowDown, FaRegHeart, FaShare } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { FaCheck } from "react-icons/fa";
import toast from "react-hot-toast";

export default function Product({ item }) {
  const {cartItems , addToCart , addToFavorites , favorites , removeFromFav} = useContext(CartContext);
  const navigate = useNavigate();

  // ------------------------ handle cart ------------------------------
  const isInCart = cartItems.some(i => i.id === item.id);
  const handleAddToCart = ()=>{
    addToCart(item);
    toast.success(
      <div className="toast_wrapper">
        <img src={item.images[0]} alt="" className="toast_img"/>
        <div className="toast_content">
          <strong>{item.title}</strong>
          added to cart 
          <div>
            <button className="btn" onClick={()=> navigate('/cart')}>view cart</button>
          </div>
        </div>
      </div>
      ,{duration : 3500}
    )
  }
  // ------------------------ handle fav ------------------------------
  const isInFav = favorites.some(i => i.id === item.id);
  const handleAddToFav = () =>{
    if(isInFav){
      removeFromFav(item.id);
      toast.error(`${item.title} deleted from favorites`);
    }else{
      addToFavorites(item);
      toast.success(`${item.title} added to favorites`);
    }
  }
  return (
    <div className={`product ${isInCart ? 'in_cart' : ''}`}>
      <Link to={`/products/${item.id}`}>
      <span className="status_cart"><FaCheck /> In Cart</span>
        <div className="img_product">
          <img src={item.images[0]} alt="" />
        </div>
        <p className="name_product">{item.title}</p>
        <div className="stars">
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
          <FaRegStarHalfStroke />
        </div>
        <p className="price">
          <span>$ {item.price}</span>
        </p>
      </Link>
      <div className="icons">
        <span className="btn_add_to_cart" onClick={()=> handleAddToCart() }>
          <FaCartArrowDown />
        </span>
        <span className={`${isInFav ? 'inFav' : ''}`} onClick={()=> handleAddToFav()}>
          <FaRegHeart />
        </span>
        <span>
          <FaShare />
        </span>
      </div>
    </div>
  );
}
