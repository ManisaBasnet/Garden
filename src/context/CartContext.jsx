
import { createContext, useState, useEffect } from "react";
import { toast, ToastContainer } from "react-toastify";
import { allProducts as allProductsData } from "../data/ProductsPage/product.js"; //

// creating the 'CartContext'
export const CartContext = createContext({
  products: [],
  cartItems: [],
  wishlist: [],
  orderHistory: [],
  cartItemCount: 0,
  totalItemsInCart: 0,
  cartTotal: 0,
  placeOrder: () => {},
  addToCart: () => {},
  removeFromCart: () => {},
  decreaseQuantity: () => {},
  toggleWishlist: () => {},
  isProductInWishlist: () => false,
  getProductById: () => null,
});

// creating provider
export const ContextProvider = (props) => {
  // --- Cart State & Logic ---
  const [cartItems, setCartItems] = useState([]);

  // Define the maximum quantity allowed per item
  const MAX_ITEM_QUANTITY = 10; //

  // Memoized total items count for performance (total quantity of all items)
  const totalItemsInCart = cartItems.reduce((total, item) => total + item.quantity, 0); //

  // Memoized cart total for performance
  const cartTotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2); //

  // Helper function to get a product by its ID from the main products list
  const getProductById = (id) => {
    return allProductsData.find((product) => product.id === id); //
  };

  // --- UPDATED addToCart FUNCTION with quantity limit ---
  const addToCart = (productToAdd, quantityToAdd = 1) => { //
    setCartItems((prevItems) => { //
      const existingItem = prevItems.find((item) => item.id === productToAdd.id); //

      if (existingItem) { //
        const currentQuantity = existingItem.quantity; //
        const prospectiveQuantity = currentQuantity + quantityToAdd; //

        if (currentQuantity >= MAX_ITEM_QUANTITY) { //
          toast.error(`You already have the maximum quantity (${MAX_ITEM_QUANTITY}) of ${productToAdd.name} in your cart.`, {
            position: "top-center",
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
          });
          return prevItems; // Don't add more if already at max
        }

        let newQuantity = prospectiveQuantity; //
        let toastMessage = `Increased quantity of ${productToAdd.name} by ${quantityToAdd} to ${newQuantity} in cart!`; //
        let toastType = 'info'; //

        if (prospectiveQuantity > MAX_ITEM_QUANTITY) { //
          newQuantity = MAX_ITEM_QUANTITY; //
          const cappedAddedQuantity = MAX_ITEM_QUANTITY - currentQuantity; //
          toastMessage = `Added ${cappedAddedQuantity} more ${productToAdd.name} to cart. Maximum quantity (${MAX_ITEM_QUANTITY}) reached!`; //
          toastType = 'warning'; //
        }
        
        const updatedCart = prevItems.map((item) => //
          item.id === productToAdd.id ? { ...item, quantity: newQuantity } : item //
        );

        toast[toastType](toastMessage, { //
          position: "top-center",
          autoClose: 1500,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "dark",
        });
        return updatedCart; //

      } else {
        // If it's a new item, check if the initial quantity exceeds the limit
        if (quantityToAdd > MAX_ITEM_QUANTITY) { //
          toast.error(`Cannot add more than ${MAX_ITEM_QUANTITY} of a single item at once.`, {
            position: "top-center",
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
          });
          return prevItems; // Don't add the item
        }

        toast.success( //
          `${quantityToAdd > 1 ? quantityToAdd + ' ' : ''}${productToAdd.name} added to cart! 🎉`, //
          { //
            position: "top-center", //
            autoClose: 1000, //
            hideProgressBar: false, //
            closeOnClick: true, //
            pauseOnHover: true, //
            draggable: true, //
            progress: undefined, //
            theme: "dark", //
          } //
        ); //
        return [...prevItems, { ...productToAdd, quantity: quantityToAdd }]; // Use quantityToAdd //
      }
    });
  };
  // --- END of UPDATED addToCart FUNCTION ---


  const decreaseQuantity = (productId) => { //
    setCartItems((prevItems) => { //
      const existingItem = prevItems.find((item) => item.id === productId); //

      if (existingItem && existingItem.quantity > 1) { //
        const updatedCart = prevItems.map((item) => //
          item.id === productId ? { ...item, quantity: item.quantity - 1 } : item //
        ); //
        toast.info(`Decreased quantity of ${existingItem.name}.`, { //
          position: "top-center", //
          autoClose: 1000, //
          hideProgressBar: false, //
          closeOnClick: true, //
          pauseOnHover: true, //
          draggable: true, //
          progress: undefined, //
          theme: "dark", //
        }); //
        return updatedCart; //
      } else if (existingItem && existingItem.quantity === 1) { //
        toast.info(`Removed ${existingItem.name} from cart.`, { //
          position: "top-center", //
          autoClose: 1000, //
          hideProgressBar: false, //
          closeOnClick: true, //
          pauseOnHover: true, //
          draggable: true, //
          progress: undefined, //
          theme: "dark", //
        }); //
        return prevItems.filter((item) => item.id !== productId); //
      } //
      return prevItems; //
    }); //
  }; //

  const removeFromCart = (productId) => { //
    const itemToRemove = cartItems.find(item => item.id === productId); //
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId)); //
    if (itemToRemove) { //
      toast.success(`${itemToRemove.name} removed from cart!`, { //
        position: "top-center", //
        autoClose: 1000, //
        hideProgressBar: false, //
        closeOnClick: true, //
        pauseOnHover: true, //
        draggable: true, //
        progress: undefined, //
        theme: "dark", //
      }); //
    } //
  }; //

  // --- Order History State & Logic ---
  const [orderHistory, setOrderHistory] = useState([]); //

  const placeOrder = () => { //
    if (cartItems.length === 0) { //
      toast.error(`Your cart is empty. Add items before checking out!`, { //
        position: "top-center", //
        autoClose: 1000, //
        hideProgressBar: false, //
        closeOnClick: true, //
        pauseOnHover: true, //
        draggable: true, //
        progress: undefined, //
        theme: "dark", //
      }); //
      return; //
    } //

    const newOrder = { //
      id: Date.now(), //
      date: new Date().toLocaleString(), //
      items: [...cartItems], //
      total: cartTotal, // Corrected from totalAmount to total (as discussed previously) //
    }; //

    setOrderHistory((prevOrders) => [...prevOrders, newOrder]); //
    setCartItems([]); // clearing the cart after placing the order //

    toast.success(`Order placed successfully! 🎉 Check your order history!`, { //
      position: "top-center", //
      autoClose: 1000, //
      hideProgressBar: false, //
      closeOnClick: true, //
      pauseOnHover: true, //
      draggable: true, //
      progress: undefined, //
      theme: "dark", //
    }); //
  }; //

  // --- Wishlist State & Logic ---
  const [wishlist, setWishlist] = useState([]); //

  const toggleWishlist = (productId) => { //
    setWishlist((prevWishlist) => { //
      if (prevWishlist.includes(productId)) { //
        toast.info(`Removed from wishlist.`, { //
          position: "top-center", //
          autoClose: 800, //
          hideProgressBar: false, //
          closeOnClick: true, //
          pauseOnHover: true, //
          draggable: true, //
          progress: undefined, //
          theme: "dark", //
        }); //
        return prevWishlist.filter((id) => id !== productId); //
      } else { //
        toast.success(`Added to wishlist! ❤️`, { //
          position: "top-center", //
          autoClose: 800, //
          hideProgressBar: false, //
          closeOnClick: true, //
          pauseOnHover: true, //
          draggable: true, //
          progress: undefined, //
          theme: "dark", //
        }); //
        return [...prevWishlist, productId]; //
      } //
    }); //
  }; //

  const isProductInWishlist = (productId) => { //
    return wishlist.includes(productId); //
  }; //

  // --- Context Value ---
  const contextValue = { //
    products: allProductsData, //
    cartItems, //
    wishlist, //
    orderHistory, //
    cartItemCount: cartItems.length, //
    totalItemsInCart, //
    cartTotal, //
    placeOrder, //
    addToCart, // Now correctly handles quantity //
    removeFromCart, //
    decreaseQuantity, //
    toggleWishlist, //
    isProductInWishlist, //
    getProductById, //
  }; //

  return <>
  {/* <ToastContainer /> */}
  <CartContext.Provider value={contextValue}>{props.children}</CartContext.Provider>;
  </>
};