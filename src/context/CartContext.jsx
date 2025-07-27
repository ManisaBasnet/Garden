// import { createContext, useState, useEffect } from "react";
// import { toast } from "react-toastify";
// import { products as allProductsData } from "../data/product"; // Renamed to avoid conflict

// // creating the 'CartContext'
// export const CartContext = createContext({
//   products: [],
//   cartItems: [],
//   wishlist: [], // New: Wishlist array
//   orderHistory: [],
//   cartItemCount: 0,
//   totalItemsInCart: 0,
//   cartTotal: 0,
//   placeOrder: () => {},
//   addToCart: () => {},
//   removeFromCart: () => {},
//   decreaseQuantity: () => {},
//   toggleWishlist: () => {}, // New: Function to add/remove from wishlist
//   isProductInWishlist: () => false, // New: Helper to check wishlist status
//   getProductById: () => null,
// });

// // creating provider
// export const ContextProvider = (props) => {
//   // --- Cart State & Logic ---
//   const [cartItems, setCartItems] = useState([]);

//   // Memoized total items count for performance (total quantity of all items)
//   const totalItemsInCart = cartItems.reduce((total, item) => total + item.quantity, 0);

//   // Memoized cart total for performance
//   const cartTotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);

//   // Helper function to get a product by its ID from the main products list
//   const getProductById = (id) => {
//     return allProductsData.find((product) => product.id === id);
//   };

//   const addToCart = (productToAdd) => {
//     setCartItems((prevItems) => {
//       const existingItem = prevItems.find((item) => item.id === productToAdd.id);

//       if (existingItem) {
//         const updatedCart = prevItems.map((item) =>
//           item.id === productToAdd.id ? { ...item, quantity: item.quantity + 1 } : item
//         );
//         toast.info(`Increased quantity of ${productToAdd.name} in cart!`, {
//           position: "top-center",
//           autoClose: 1000,
//           hideProgressBar: false,
//           closeOnClick: true,
//           pauseOnHover: true,
//           draggable: true,
//           progress: undefined,
//           theme: "dark",
//         });
//         return updatedCart;
//       } else {
//         toast.success(`${productToAdd.name} added to cart! 🎉`, {
//           position: "top-center",
//           autoClose: 1000,
//           hideProgressBar: false,
//           closeOnClick: true,
//           pauseOnHover: true,
//           draggable: true,
//           progress: undefined,
//           theme: "dark",
//         });
//         return [...prevItems, { ...productToAdd, quantity: 1 }];
//       }
//     });
//   };

//   const decreaseQuantity = (productId) => {
//     setCartItems((prevItems) => {
//       const existingItem = prevItems.find((item) => item.id === productId);

//       if (existingItem && existingItem.quantity > 1) {
//         const updatedCart = prevItems.map((item) =>
//           item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
//         );
//         toast.info(`Decreased quantity of ${existingItem.name}.`, {
//           position: "top-center",
//           autoClose: 1000,
//           hideProgressBar: false,
//           closeOnClick: true,
//           pauseOnHover: true,
//           draggable: true,
//           progress: undefined,
//           theme: "dark",
//         });
//         return updatedCart;
//       } else if (existingItem && existingItem.quantity === 1) {
//         toast.info(`Removed ${existingItem.name} from cart.`, {
//           position: "top-center",
//           autoClose: 1000,
//           hideProgressBar: false,
//           closeOnClick: true,
//           pauseOnHover: true,
//           draggable: true,
//           progress: undefined,
//           theme: "dark",
//         });
//         return prevItems.filter((item) => item.id !== productId);
//       }
//       return prevItems;
//     });
//   };

//   const removeFromCart = (productId) => {
//     const itemToRemove = cartItems.find(item => item.id === productId);
//     setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId));
//     if (itemToRemove) {
//       toast.success(`${itemToRemove.name} removed from cart!`, {
//         position: "top-center",
//         autoClose: 1000,
//         hideProgressBar: false,
//         closeOnClick: true,
//         pauseOnHover: true,
//         draggable: true,
//         progress: undefined,
//         theme: "dark",
//       });
//     }
//   };

//   // --- Order History State & Logic ---
//   const [orderHistory, setOrderHistory] = useState([]);

//   const placeOrder = () => {
//     if (cartItems.length === 0) {
//       toast.error(`Your cart is empty. Add items before checking out!`, {
//         position: "top-center",
//         autoClose: 1000,
//         hideProgressBar: false,
//         closeOnClick: true,
//         pauseOnHover: true,
//         draggable: true,
//         progress: undefined,
//         theme: "dark",
//       });
//       return;
//     }

//     const newOrder = {
//       id: Date.now(),
//       date: new Date().toLocaleString(),
//       items: [...cartItems],
//       totalAmount: cartTotal,
//     };

//     setOrderHistory((prevOrders) => [...prevOrders, newOrder]);
//     setCartItems([]); // clearing the cart after placing the order

//     toast.success(`Order placed successfully! 🎉 Check your order history!`, {
//       position: "top-center",
//       autoClose: 1000,
//       hideProgressBar: false,
//       closeOnClick: true,
//       pauseOnHover: true,
//       draggable: true,
//       progress: undefined,
//       theme: "dark",
//     });
//   };

//   // --- Wishlist State & Logic ---
//   // Using an array of product IDs for wishlist for efficiency
//   const [wishlist, setWishlist] = useState([]);

//   // Function to add or remove an item from the wishlist
//   const toggleWishlist = (productId) => {
//     setWishlist((prevWishlist) => {
//       if (prevWishlist.includes(productId)) {
//         // Item is in wishlist, remove it
//         toast.info(`Removed from wishlist.`, {
//           position: "top-center",
//           autoClose: 800,
//           hideProgressBar: false,
//           closeOnClick: true,
//           pauseOnHover: true,
//           draggable: true,
//           progress: undefined,
//           theme: "dark",
//         });
//         return prevWishlist.filter((id) => id !== productId);
//       } else {
//         // Item is not in wishlist, add it
//         toast.success(`Added to wishlist! ❤️`, {
//           position: "top-center",
//           autoClose: 800,
//           hideProgressBar: false,
//           closeOnClick: true,
//           pauseOnHover: true,
//           draggable: true,
//           progress: undefined,
//           theme: "dark",
//         });
//         return [...prevWishlist, productId];
//       }
//     });
//   };

//   // Helper to check if a product is in the wishlist
//   const isProductInWishlist = (productId) => {
//     return wishlist.includes(productId);
//   };

//   // --- Context Value ---
//   const contextValue = {
//     products: allProductsData, // Our full list of all available products
//     cartItems,
//     wishlist, // Provide wishlist state
//     orderHistory,
//     cartItemCount: cartItems.length, // Number of unique items in cart
//     totalItemsInCart, // Total quantity of all items (sum of quantities)
//     cartTotal,
//     placeOrder,
//     addToCart,
//     removeFromCart,
//     decreaseQuantity,
//     toggleWishlist, // Provide toggleWishlist function
//     isProductInWishlist, // Provide isProductInWishlist helper
//     getProductById,
//   };

//   return <CartContext.Provider value={contextValue}>{props.children}</CartContext.Provider>;
// };



import { createContext, useState, useEffect } from "react";
import { toast } from "react-toastify";
import { allProducts as allProductsData } from "../data/ProductsPage/product.js";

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
  addToCart: () => {}, // Updated signature implicitly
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

  // Memoized total items count for performance (total quantity of all items)
  const totalItemsInCart = cartItems.reduce((total, item) => total + item.quantity, 0);

  // Memoized cart total for performance
  const cartTotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);

  // Helper function to get a product by its ID from the main products list
  const getProductById = (id) => {
    return allProductsData.find((product) => product.id === id);
  };

  // --- UPDATED addToCart FUNCTION ---
  const addToCart = (productToAdd, quantityToAdd = 1) => { // Added quantityToAdd parameter with default
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === productToAdd.id);

      if (existingItem) {
        // If it exists, update its quantity by adding quantityToAdd
        const updatedCart = prevItems.map((item) =>
          item.id === productToAdd.id ? { ...item, quantity: item.quantity + quantityToAdd } : item
        );
        toast.info(
          `Increased quantity of ${productToAdd.name} by ${quantityToAdd} in cart!`, // Updated toast message
          {
            position: "top-center",
            autoClose: 1000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
          }
        );
        return updatedCart;
      } else {
        // If it's a new item, add it with the specified quantity
        toast.success(
          `${quantityToAdd > 1 ? quantityToAdd + ' ' : ''}${productToAdd.name} added to cart! 🎉`, // Updated toast message
          {
            position: "top-center",
            autoClose: 1000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
          }
        );
        return [...prevItems, { ...productToAdd, quantity: quantityToAdd }]; // Use quantityToAdd
      }
    });
  };
  // --- END of UPDATED addToCart FUNCTION ---


  const decreaseQuantity = (productId) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === productId);

      if (existingItem && existingItem.quantity > 1) {
        const updatedCart = prevItems.map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
        );
        toast.info(`Decreased quantity of ${existingItem.name}.`, {
          position: "top-center",
          autoClose: 1000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "dark",
        });
        return updatedCart;
      } else if (existingItem && existingItem.quantity === 1) {
        toast.info(`Removed ${existingItem.name} from cart.`, {
          position: "top-center",
          autoClose: 1000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "dark",
        });
        return prevItems.filter((item) => item.id !== productId);
      }
      return prevItems;
    });
  };

  const removeFromCart = (productId) => {
    const itemToRemove = cartItems.find(item => item.id === productId);
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId));
    if (itemToRemove) {
      toast.success(`${itemToRemove.name} removed from cart!`, {
        position: "top-center",
        autoClose: 1000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
    }
  };

  // --- Order History State & Logic ---
  const [orderHistory, setOrderHistory] = useState([]);

  const placeOrder = () => {
    if (cartItems.length === 0) {
      toast.error(`Your cart is empty. Add items before checking out!`, {
        position: "top-center",
        autoClose: 1000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
      return;
    }

    const newOrder = {
      id: Date.now(),
      date: new Date().toLocaleString(),
      items: [...cartItems],
      totalAmount: cartTotal,
    };

    setOrderHistory((prevOrders) => [...prevOrders, newOrder]);
    setCartItems([]); // clearing the cart after placing the order

    toast.success(`Order placed successfully! 🎉 Check your order history!`, {
      position: "top-center",
      autoClose: 1000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
    });
  };

  // --- Wishlist State & Logic ---
  const [wishlist, setWishlist] = useState([]);

  const toggleWishlist = (productId) => {
    setWishlist((prevWishlist) => {
      if (prevWishlist.includes(productId)) {
        toast.info(`Removed from wishlist.`, {
          position: "top-center",
          autoClose: 800,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "dark",
        });
        return prevWishlist.filter((id) => id !== productId);
      } else {
        toast.success(`Added to wishlist! ❤️`, {
          position: "top-center",
          autoClose: 800,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "dark",
        });
        return [...prevWishlist, productId];
      }
    });
  };

  const isProductInWishlist = (productId) => {
    return wishlist.includes(productId);
  };

  // --- Context Value ---
  const contextValue = {
    products: allProductsData,
    cartItems,
    wishlist,
    orderHistory,
    cartItemCount: cartItems.length,
    totalItemsInCart,
    cartTotal,
    placeOrder,
    addToCart, // Now correctly handles quantity
    removeFromCart,
    decreaseQuantity,
    toggleWishlist,
    isProductInWishlist,
    getProductById,
  };

  return <CartContext.Provider value={contextValue}>{props.children}</CartContext.Provider>;
};