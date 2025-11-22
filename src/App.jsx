import { BrowserRouter, Route, Routes } from "react-router-dom";
import BtmHeader from "./components/header/BtmHeader";
import TopHeader from "./components/header/TopHeader";
import Home from "./pages/home/Home";
import ProductDetails from "./pages/productDetails/ProductDetails";
import Cart from "./pages/cart/Cart";
import { Toaster } from "react-hot-toast";
import ScrollToTop from "./components/ScrollToTop";
import { AnimatePresence } from "framer-motion";
import CategoryPage from "./pages/categoryPage/CategoryPage";
import SearchResults from "./pages/searchResultsPage/SearchResults";
import Favorites from "./pages/favorites/Favorites";


export default function App() {
  return (
    <div>
      <header>
        <TopHeader/>
        <BtmHeader/>
      </header>
        <Toaster position="bottom-right" toastOptions={{
          style : {
            background : '#e9e9e9',
            borderRadius: '5px',
            padding : '14px'

          }
        }}/>
        <ScrollToTop/>
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/cart" element={<Cart/>}/>
            <Route path="/favorites" element={<Favorites/>}/>
            <Route path="/search" element={<SearchResults/>}/>
            <Route path="/products/:id" element={<ProductDetails/>}/>
            <Route path="/category/:category" element={<CategoryPage/>}/>
          </Routes>
        </AnimatePresence>
    </div>
  )
}
