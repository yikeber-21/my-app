import './Header.css';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from '../../Utility/firebases';

function Header({ cartCount }) {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [user, setUser] = useState(null);
  const accountName = user?.displayName || user?.email?.split('@')[0] || 'Amazon customer';

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return unsubscribe;
  }, []);

  const submitSearch = (event) => {
    event.preventDefault();
    const query = searchTerm.trim();
    if (query) navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  const handleSignOut = async () => {
    await signOut(auth);
  };

  return (
    <header className="amazon-header">
      <div className="header-main">
        <a className="amazon-logo" href="/" aria-label="Amazon home">
          amazon
          <svg aria-hidden="true" viewBox="0 0 64 12">
            <path d="M3 2c16 9 39 9 54 1" />
            <path d="m51 1 7 1-3 6" />
          </svg>
        </a>

        <button className="delivery-location header-hover" type="button">
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0Z" />
            <circle cx="12" cy="10" r="2.3" />
          </svg>
          <span>
            <small>Deliver to</small>
            <strong>Ethiopia</strong>
          </span>
        </button>

        <form className="header-search" role="search" onSubmit={submitSearch}>
          <label className="visually-hidden" htmlFor="amazon-search-category">Search category</label>
          <select id="amazon-search-category" defaultValue="all" aria-label="Search category">
            <option value="all">All</option>
            <option value="books">Books</option>
            <option value="electronics">Electronics</option>
          </select>
          <label className="visually-hidden" htmlFor="amazon-search">Search Amazon</label>
          <input id="amazon-search" type="search" placeholder="Search Amazon" value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} />
          <button type="submit" aria-label="Search Amazon">
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <circle cx="10.8" cy="10.8" r="6.8" />
              <path d="m16 16 5 5" />
            </svg>
          </button>
        </form>

        <div className="header-actions">
          <button className="language-option header-hover" type="button" aria-label="Language: English">
            <img src="https://uxwing.com/wp-content/themes/uxwing/download/flags-landmarks/united-states-flag-icon.png" alt="" />
            <strong>EN</strong>
            <span className="down-caret" aria-hidden="true" />
          </button>
          {user ? (
            <button className="header-account header-hover" type="button" onClick={handleSignOut}>
              <small>{`Hello, ${accountName}`}</small>
              <strong>Sign out</strong>
            </button>
          ) : (
            <a className="header-account header-hover" href="/account">
              <small>Hello, sign in</small>
              <strong>Account &amp; Lists</strong>
            </a>
          )}
          <a className="header-orders header-hover" href="/orders">
            <small>Returns</small>
            <strong>&amp; Orders</strong>
          </a>
          <a className="header-cart header-hover" href="/cart" aria-label={`Cart, ${cartCount} items`}>
            <span className="cart-icon">
              <svg aria-hidden="true" viewBox="0 0 32 28">
                <path d="M2 3h4l3.2 15.1a2 2 0 0 0 2 1.6h13.5a2 2 0 0 0 1.9-1.4L30 8H8" />
                <circle cx="12" cy="25" r="1.7" />
                <circle cx="24" cy="25" r="1.7" />
              </svg>
              <span>{cartCount}</span>
            </span>
            <strong>Cart</strong>
          </a>
        </div>
      </div>

      <nav className="header-nav" aria-label="Main navigation">
        <a className="nav-all" href="/#menu">
          <span className="hamburger" aria-hidden="true"><i /><i /><i /></span>
          All
        </a>
        <a href="/#deals">Today's Deals</a>
        <a href="/#customer-service">Customer Service</a>
        <a href="/#registry">Registry</a>
        <a href="/#gift-cards">Gift Cards</a>
        <a href="/#sell">Sell</a>
      </nav>
    </header>
  );
}

export default Header;
