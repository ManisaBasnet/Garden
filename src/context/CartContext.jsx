import { createContext, useState } from "react";
import { products } from "../data/product";
import { toast } from "react-toastify";


// creating the 'CartContext'
export const CartContext = createContext(
    {
        products: [], //This will now hold our static product list
        cartItems: [], // This will hold items added to the cart
        orderHistory: [], // this will hold order history
        placeOrder: ()=>{}, // this is a placeholder function
        addToCart: ()=>{}, // A placeholder function
        removeFromCart: ()=>{} // A placeholder function
    }
); // default value empty 'array'



// creating provider

export const ContextProvider = (props)=> {
    // State to hold items in the shopping cart
    const [cartItems, setCartItems] = useState([]);

    // creating the state to store orderHistory state
    const [orderHistory, setOrderHistory] = useState([]);

    // placeOrder function 
    const placeOrder = () =>{
        // client-side validation
        if (cartItems.length === 0) {
            // toast.error("Your cart is empty. Add items before checking out!");
            toast.error(`Your cart is empty. Add items before checking out!`, { // dynamic essage
                 position: "top-center",
                 autoClose: 1000,  // shorter autoclose for immediate feedback
                 hideProgressBar: false,
                 closeOnClick: true, // allowing closing on click
                 pauseOnHover: true,
                 draggable: true,
                 progress: undefined,
                 theme: "dark",  
            });  // correctly closing the toast
            return; // exit the function placeOrder
        }

        // if not emtpy 
        const newOrder = {
            id: Date.now(), // Simple unique id (timestamps) 
            date: new Date().toLocaleString(), // current <date />
            items: [...cartItems], // copy of the current cart items
            totalAmount: cartItems.reduce((total, item)=> total + item.price * item.quantity,0 ).toFixed(2),    
        }

        // now set the new order in the orderhistory using setOrderHistory 
        setOrderHistory((prevOrders)=> [...prevOrders, newOrder]); // Add to order history
        setCartItems([]); // clearing the cart after placing the order
        // toast.success("Order placed successfully!🎉"); // user feedback
        toast.success(`Order placed successfully!🎉 Check in order history!`, { // dynamic essage
                 position: "top-center",
                 autoClose: 1000,  // shorter autoclose for immediate feedback
                 hideProgressBar: false,
                 closeOnClick: true, // allowing closing on click
                 pauseOnHover: true,
                 draggable: true,
                 progress: undefined,
                 theme: "dark",  
         
            });  // correctly closing the toast
    }

    // function to add items to the cart
    const addToCart = (product)=>{
        // adding product
        setCartItems((prevItems)=> {
            // checking if  the item already exists in the cart
            const existingItem = prevItems.find((item)=> item.id === product.id );

            // if it exists 
            if (existingItem) {
                // if exists update its quantity
                return prevItems.map((item) =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1} : item
                );
            } else {
                // if it's a new item , add it with a quanity of 1
                return [...prevItems, { ...product, quantity: 1}];
            }
        })
    }

    // function to remove an item from the cart
    const removeFromCart = (productId) => {
        setCartItems((prevItems)=> prevItems.filter((item) => item.id !== productId));

        // toast
        toast.success(`Product removed from the Cart`, { // dynamic essage
                 position: "top-center",
                 autoClose: 1000,  // shorter autoclose for immediate feedback
                 hideProgressBar: false,
                 closeOnClick: true, // allowing closing on click
                 pauseOnHover: true,
                 draggable: true,
                 progress: undefined,
                 theme: "dark",  
         
            });  // correctly closing the toast
        
    }

    // state for managing the cart count 
// const [cartItemCount, setCartItemCount] = cartItems.length;  // error
    const cartItemCount = cartItems.length; 

    // value to provide to the consumer
    const contextValue = {
        products, // ourlist of all the available products
        cartItems, // items currently in the cart
        cartItemCount, // for counting cartItemCount for notification
        addToCart, // function to add items
        removeFromCart, // function to remove items
        orderHistory, // provide order histroy
        placeOrder // provide placeOrder function
    }


//   const [items,setItems] = useState([])



    return (
        <CartContext.Provider value={contextValue} >
            {props.children}
        </CartContext.Provider>
    )
}
