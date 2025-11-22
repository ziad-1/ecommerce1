import axios from "axios";
import { useEffect, useState } from "react";
import { IoMdMenu } from "react-icons/io";
import { MdOutlineArrowDropDown } from "react-icons/md";
import { Link, useLocation } from "react-router-dom";
import { PiSignInBold } from "react-icons/pi";
import { FaUserPlus } from "react-icons/fa6";
const navLinks = [
  {title: "Home", link: "/"},
  {title: "About", link: "/about"}, 
  {title: "Accessories", link: "/accessories"},
  {title: "Blog", link: "/blog"},
  {title: "Contact", link: "/contact"},
]

export default function BtmHeader() {
  
  const location = useLocation();
  const [categories, setCategories] = useState([]);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);

  useEffect(()=>{
    let domain = "https://dummyjson.com";
    let endPoint = "/products/categories";
    let url = domain + endPoint;
    axios.get(url)
    .then((res)=>{setCategories(res.data)})
    .catch((err)=>{console.log(err)}); 
   },[])

  useEffect(()=>{
    setIsCategoryOpen(false)
  },[location])

  return (
    <div className="btm_header">
        <div className="container">
            <nav className="nav">
              <div className="category_nav">
                <div className="category_btn" onClick={()=>{setIsCategoryOpen(!isCategoryOpen)}}>
                  <IoMdMenu/>
                  <p>Browse Category</p>
                  <MdOutlineArrowDropDown/>
                </div>
                <div className={`category_nav_list ${isCategoryOpen ? "active" : ""}`}>
                  {
                    categories.map((category)=>(
                      <Link key={category.name} to={`category/${category.slug}`}>{category.name}</Link>
                    ))
                  }
                </div>
              </div>
            <div className="nav_links">
              {
                navLinks.map((item)=>(
                  <li className={location.pathname===item.link ? "active" : ""} key={item.title}>
                    <Link to={item.link}>{item.title}</Link>
                  </li>
                ))
              }
            </div>
            </nav>
            <div className="sign_reg_icons">
              <Link to="/"> <PiSignInBold /> </Link>
              <Link to="/"> <FaUserPlus /> </Link>
            </div>
        </div>
    </div>
  )
}
