
import { useState } from 'react';
import './App.css';
import Header from './Components/Header/Header';
import Carousel from './Components/Carousel/Carousel';
import Category from './Components/Category/Category';
import Products from './Components/Products/Products';


function App() {
  const [cartCount, setCartCount] = useState(() =>
    Number(localStorage.getItem('cartCount') || 0)
  );

  const addToCart = () => {
    setCartCount((count) => {
      const nextCount = count + 1;
      localStorage.setItem('cartCount', String(nextCount));
      return nextCount;
    });
  };

  return (
  
    <div className="App">
      <Header cartCount={cartCount} />
      <Carousel />
      <Category />
      <Products onAddToCart={addToCart} />
    </div>
  );
}

export default App;
