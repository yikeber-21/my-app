import { ActionType } from "./action .type";

export const initialCartState = {
  cartItems: [],
  user:null
};

export function saveCartState(items) {
  localStorage.setItem("cartItems", JSON.stringify(items));
  localStorage.setItem("cartCount", String(items.length));
  return items;
}

export function cartReducer(state = initialCartState, action) {
  let cartItems;

  switch (action.type) {
    case ActionType.SET_CART_ITEMS:
      cartItems = Array.isArray(action.payload) ? action.payload : [];
      break;
    case ActionType.ADD_TO_CART:
      cartItems = [...state.cartItems, action.payload];
      break;
    case ActionType.REMOVE_FROM_CART:
      cartItems = state.cartItems.filter((_, index) => index !== action.payload);
      break;
    case ActionType.CLEAR_CART:
      cartItems = [];
      break;
    case ActionType.SET_USER:
      return {
        ...state,
        user: action.payload
      };
    default:
      return state;
  }

  saveCartState(cartItems);
  return { ...state, cartItems };
}
