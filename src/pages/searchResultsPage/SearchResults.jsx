import axios from "axios";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom"
import PageTransition from "../../components/PageTransition";
import SlideProductsLoader from "../../components/slideProducts/SlideProductsLoader";
import Product from "../../components/slideProducts/Product";

export default function SearchResults() {
    const query = new URLSearchParams(useLocation().search).get("query");
    const [results , setResults] = useState([]);
    const [loading , setLoading] = useState(true);
    useEffect(()=>{
        const fetchResults = async () => {
            try {
                const res = await axios.get(`https://dummyjson.com/products/search?q=${query}`)
                setResults(res.data.products || []);
            } catch (error){
                console.log(error);
            } finally {
                setLoading(false);
            }
        }
        if(query){
            fetchResults();
        }
    },[query])
  return (
    <PageTransition key={query}>
        <div className="category_products">
        {loading ? (
          <SlideProductsLoader key={query} />
        ) : results.length > 0 ? (
          <div className="container">
            <div className="top_slide">
              <h2>
                Search for : {query}
              </h2>
            </div>
            <div className="products">
              {results.map((item, index) => (
                <Product item={item} key={index} />
              ))}
            </div>
          </div>
        ) : <div className="container"><p>No Results Found .</p></div>}
      </div>
    </PageTransition>
  )
}
