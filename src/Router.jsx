import { BrowserRouter as Router,Route, Routes } from 'react-router-dom';
import App from './App';
import Signin from './page/Auth/Signin/Signup';
import Cart from './page/Cart/Cart';
import Order from './page/Order/Order';
import Payment from './page/Payment/Payment';
import ProductDetail from './page/ProductDetail/ProductDetail';
import Result from './page/Result/Result';

function Routing() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/account" element={<Signin />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/orders" element={<Order />} />
        <Route path="/order" element={<Order />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/search" element={<Result />} />
        <Route path="*" element={<App />} />
      </Routes>
    </Router>
  );
}

export default Routing;
