import { useEffect, useState } from "react";
import axios from "axios";
import HeroSlider from "../../components/HeroSlider";
import SlideProducts from "../../components/slideProducts/SlideProducts";
import "./home.css";
import SlideProductsLoader from "../../components/slideProducts/SlideProductsLoader";
import PageTransition from "../../components/PageTransition";
const categories = [
  "smartphones",
  "mobile-accessories",
  "laptops",
  "mens-watches",
  "tablets",
  "sports-accessories",
];
export default function Home() {
  const [products, setProducts] = useState({});
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const results = await Promise.all(
          categories.map(async (category) => {
            const res = await axios.get(
              `https://dummyjson.com/products/category/${category}`
            );
            const data = res.data;
            return { [category]: data.products };
          })
        );
        const productsData = Object.assign({}, ...results);
        setProducts(productsData);
      } catch (err) {
        console.error(" Error fetching products: ", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);
  return (
    <PageTransition>
      <div>
        <HeroSlider />
        {loading
          ? categories.map((category) => <SlideProductsLoader key={category} />)
          : categories.map((category) => (
              <SlideProducts
                key={category}
                data={products[category]}
                title={category.replace("-", " ")}
              />
            ))}
      </div>
    </PageTransition>
  );
}
