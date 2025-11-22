import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Product from "../../components/slideProducts/Product";
import "./categoryPage.css";
import SlideProductsLoader from "../../components/slideProducts/SlideProductsLoader";
import PageTransition from "../../components/PageTransition";

export default function CategoryPage() {
  const { category } = useParams();
  const [categoryProducts, setCategoryProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    axios
      .get(`https://dummyjson.com/products/category/${category}`)
      .then((res) => {
        setCategoryProducts(res.data);
      })
      .catch((err) => {
        console.log(err);
      })
      .finally(() => setLoading(false));
  }, [category]);
  return (
    <PageTransition key={category}>
      <div className="category_products">
        {loading ? (
          <SlideProductsLoader key={category} />
        ) : (
          <div className="container">
            <div className="top_slide">
              <h2>
                {category} : {categoryProducts.limit}
              </h2>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Nostrum, magnam?
              </p>
            </div>
            <div className="products">
              {categoryProducts.products.map((item, index) => (
                <Product item={item} key={index} />
              ))}
            </div>
          </div>
        )}
      </div>
    </PageTransition>
  );
}
