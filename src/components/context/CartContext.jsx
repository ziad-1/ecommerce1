import React, { createContext, useEffect, useState } from 'react';

export const CartContext = createContext();

export default function CartProvider({ children }) {

  //----------------------- favorites ------------------------------------
  const [favorites, setFavorites] = useState(()=>{
    const savedFav = localStorage.getItem('favoritesItems');
    return savedFav ? JSON.parse(savedFav) : [];
  });

  const addToFavorites = (item) =>{
    setFavorites((prev)=>{
      if(prev.some((i)=> i.id === item.id)) return prev;
      return [...prev,item];
    })
  }
  const removeFromFav = (id) => {
    setFavorites((prev) => prev.filter((i) => i.id !== id));
  }

  useEffect(()=>{
    localStorage.setItem('favoritesItems' , JSON.stringify(favorites));
  },[favorites])



  //------------------------- cart ----------------------------------------
  const [cartItems, setCartItems] = useState(()=>{
    const savedCart = localStorage.getItem('cartItems');
    return savedCart ? JSON.parse(savedCart) : [];
  });
  // increase quantity
  const increaseQty = (id) =>{
    setCartItems(prevItems=> prevItems.map(item => 
      item.id === id ? {...item , quantity : item.quantity + 1} : item
    ))
  }
  // decrease quantity
  const decreaseQty = (id) =>{
    setCartItems(prevItems=> prevItems.map(item => 
      item.id === id && item.quantity > 1 ? {...item , quantity : item.quantity - 1} : item
    ))
  }
  // add items to cart
  const addToCart = (item) => {
    setCartItems((prevItems) => [...prevItems, {...item , quantity : 1}]);
  };
  // remove item from cart
  const removeFromCart = (id) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id))
  }
  // save cart items in local storage
  useEffect(()=>{
    localStorage.setItem('cartItems' , JSON.stringify(cartItems))
  },[cartItems])
  
  return (
    <CartContext.Provider value={{ cartItems, addToCart , increaseQty , decreaseQty , removeFromCart , favorites , addToFavorites , removeFromFav}}>
      {children}
    </CartContext.Provider>
  );
}

