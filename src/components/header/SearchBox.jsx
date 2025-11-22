import axios from "axios";
import { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function SearchBox() {
    const [searchTerm , setSearchTerm] = useState('');
    const [suggestions , setSuggestions] = useState([]);
    const location = useLocation();
    const navigate = useNavigate();
    const handleSubmit = (e) =>{
        e.preventDefault();
        if(searchTerm){
            navigate(`/search?query=${encodeURIComponent(searchTerm.trim())}`)
        }
        setSuggestions([]);
    }
    useEffect(()=>{
        if(!searchTerm.trim()){
            setSuggestions([]);
            return ;
        }

        const fetchSuggestions = async () => {
            try{
                const res = await axios.get(`https://dummyjson.com/products/search?q=${searchTerm}`)
                setSuggestions(res.data.products.slice(0,5) || []);
            } catch(error){
                console.log(error);
                setSuggestions([]);
            }
        }

        const debounce = setTimeout(()=>{
            fetchSuggestions();
        }, 300)

        return ()=> clearTimeout(debounce);

    },[searchTerm])

    useEffect(()=>{
        setSuggestions([]);
    },[location])

  return (
    <div className="searchBoxContainer">
      <form onSubmit={handleSubmit} className="search_box">
        <input type="text" name="search" id="search" placeholder="Search For products" onChange={(e)=> setSearchTerm(e.target.value)} autoComplete="off"/>
        <button type="submit">
          <FaSearch />
        </button>
      </form>
      {
        suggestions.length > 0 && (
            <ul className="suggestions">
                {
                    suggestions.map((item)=>(
                        <Link to={`/products/${item.id}`}>
                            <li key={item.id}>
                                <img src={item.images[0]} alt="" /> 
                                <span>{item.title}</span>
                             </li>
                        </Link>
                    ))
                }
            </ul>
        )
      }
    </div>
  );
}
