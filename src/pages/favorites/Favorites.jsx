import { useContext } from 'react'
import { CartContext } from '../../components/context/CartContext'
import PageTransition from '../../components/PageTransition';
import Product from '../../components/slideProducts/Product';

export default function Favorites() {
    const { favorites } = useContext(CartContext);
  return (
    <PageTransition>
        <div className="category_products favoritesPage">
            <div className="container">
                <div className="top_slide">
                    <h2>Your Favorites</h2>
                </div>
                {
                    favorites.length === 0 ? (
                        <p>No Favorites Products Yet.</p>
                    ) : (
                        <div className="products">
                            {
                                favorites.map((item)=>(
                                    <Product item={item} key={item.id} />
                                ))
                            }
                        </div>
                    )
                }
            </div>
        </div>
    </PageTransition>
  )
}
