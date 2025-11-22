import { useContext } from "react";
import { FaRegHeart, FaRegStarHalfStroke, FaShare, FaStar } from "react-icons/fa6";
import { TiShoppingCart } from "react-icons/ti";
import { CartContext } from "../../components/context/CartContext";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function ProductInfo({product}) {
    const {cartItems , addToCart , addToFavorites , favorites , removeFromFav } = useContext(CartContext);
    const isInCart = cartItems.some(i => i.id === product.id);
    const navigate = useNavigate();
    const handleAddToCart = ()=>{
    addToCart(product);
    toast.success(
      <div className="toast_wrapper">
        <img src={product.images[0]} alt="" className="toast_img"/>
        <div className="toast_content">
          <strong>{product.title}</strong>
          added to cart 
          <div>
            <button className="btn" onClick={()=> navigate('/cart')}>view cart</button>
          </div>
        </div>
      </div>
      ,{duration : 3500}
    )
  }
  const isInFav = favorites.some(i => i.id === product.id);
  const handleAddToFav = () =>{
    if(isInFav){
      removeFromFav(product.id);
      toast.error(`${product.title} deleted from favorites`);
    }else{
      addToFavorites(product);
      toast.success(`${product.title} added to favorites`);
    }
  }
  return (
    <div className="details">
      <h1 className="name">{product.title}</h1>
      <div className="stars">
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaRegStarHalfStroke />
      </div>
      <p className="price">$ {product.price}</p>
      <h5>
        Availability : <span>{product.availabilityStatus}</span>
      </h5>
      <h5>
        Brand : <span>{product.brand}</span>
      </h5>
      <p className="desc">{product.description}</p>
      <h5 className="stock">
        <span>Hurry Up !! Only {product.stock} Products left on stock</span>
      </h5>
      <button className={`btn ${isInCart ? 'in_cart' : ''}`} onClick={()=>handleAddToCart()}>
       {isInCart ? 'Item in cart' : ' Add to cart'} <TiShoppingCart />
      </button>
      <div className="icons">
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
