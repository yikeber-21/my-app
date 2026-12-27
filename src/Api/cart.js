const CART_ITEMS_KEY = 'cartItems'
const CART_COUNT_KEY = 'cartCount'

export function getCartItems() {
  try {
    const items = JSON.parse(localStorage.getItem(CART_ITEMS_KEY) || '[]')
    return Array.isArray(items) ? items : []
  } catch {
    return []
  }
}

export function saveCartItems(items) {
  localStorage.setItem(CART_ITEMS_KEY, JSON.stringify(items))
  localStorage.setItem(CART_COUNT_KEY, String(items.length))
  return items
}

export function addCartItem(product) {
  return saveCartItems([...getCartItems(), product])
}

export function removeCartItem(index) {
  const items = getCartItems()
  items.splice(index, 1)
  return saveCartItems(items)
}

export function clearCartItems() {
  return saveCartItems([])
}
