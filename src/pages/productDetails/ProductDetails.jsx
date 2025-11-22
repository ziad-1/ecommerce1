import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./productdetails.css";
import SlideProducts from "../../components/slideProducts/SlideProducts";
import ProductDetailsLoader from "./ProductDetailsLoader";
import SlideProductsLoader from "../../components/slideProducts/SlideProductsLoader";
import ProductImages from "./ProductImages";
import ProductInfo from "./ProductInfo";
import PageTransition from "../../components/PageTransition";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState();
  const [loading, setLoading] = useState(true);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loadingRelatedProducts, setLoadingRelatedProducts] = useState(true);
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`https://dummyjson.com/products/${id}`);
        const data = res.data;
        setProduct(data);
        setLoading(false);
      } catch (err) {
        console.log(err);
      }
    };
    fetchProduct();
  }, [id]);
  useEffect(() => {
    if (!product) return;
    axios
      .get(`https://dummyjson.com/products/category/${product.category}`)
      .then((res) => {
        setRelatedProducts(res.data.products);
      })
      .catch((err) => {
        console.log(err);
      })
      .finally(() => {
        setLoadingRelatedProducts(false);
      });
  }, [product?.category]);

  if (!product) return <p>Product Not Found </p>;

  return (
    <PageTransition key={id}>
      <div>
        {loading ? (
          <ProductDetailsLoader />
        ) : (
          <div className="item_details">
            <div className="container">
              <ProductImages product={product} />
              <ProductInfo product={product} />
            </div>
          </div>
        )}

        {loadingRelatedProducts ? (
          <SlideProductsLoader />
        ) : (
          <SlideProducts
            key={product.category}
            data={relatedProducts}
            title={product.category.replace("-", " ")}
          />
        )}
      </div>
    </PageTransition>
  );
}
