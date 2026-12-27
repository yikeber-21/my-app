
import { useState } from 'react';
import './App.css';
import Header from './Components/Header/Header';
import Carousel from './Components/Carousel/Carousel';
import Category from './Components/Category/Category';
import Products from './Components/Products/Products';
import { addCartItem, getCartItems } from './Api/cart';


function App() {
  const [cartItems, setCartItems] = useState(() => getCartItems());

  const addToCart = (product) => {
    setCartItems(addCartItem(product));
  };

  return (
  
    <div className="App">
      <Header cartCount={cartItems.length} />
      <Carousel />
      <Category />
      <Products onAddToCart={addToCart} />
    </div>
  );
}

export default App;
