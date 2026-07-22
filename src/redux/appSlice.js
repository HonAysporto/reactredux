import { createSlice } from "@reduxjs/toolkit";


export const appSlice = createSlice({
    name: 'appSlice',
    initialState: {
        count:0,
        friends: [],
        surname: 'Awosika',
        productsCart: JSON.parse(localStorage.getItem('productsCart')) || [],
    },
    reducers: {
         increaseCount:(state)=> {
        state.count+=1
     },

     increaseCountBySomething:(state, action) => {
        state.count += action.payload
     }, 

     addToFriends:(state, action)=> {
        state.friends.push(action.payload)
     }, 

     addProductsToCarts:(state, action)=> {
         const existingProduct = state.productsCart.find(
        product => product.pid === action.payload.pid
    )
       if (existingProduct) {
        existingProduct.pquantity += 1
    } else {
        state.productsCart.push({
            ...action.payload,
            pquantity: 1
        })
    }
      localStorage.setItem('productsCart', JSON.stringify(state.productsCart))
     },


     reduceProductsCartNo:(state, action)=> {
             const existingProduct = state.productsCart.find(
        product => product.pid === action.payload.pid
    )
       if (existingProduct) {
        existingProduct.pquantity -= 1
        localStorage.setItem('productsCart', JSON.stringify(state.productsCart))
      if  (existingProduct.pquantity === 0) {
         state.productsCart = state.productsCart.filter(product => product.pid != action.payload.pid);
         localStorage.setItem('productsCart', JSON.stringify(state.productsCart))
      }
    } 
     },

     removeProductFromCart:(state, action)=> {
         state.productsCart = state.productsCart.filter(product => product.pid != action.payload.pid);
         localStorage.setItem('productsCart', JSON.stringify(state.productsCart))
     },

    
    }
    
})



export const {increaseCount, increaseCountBySomething, addToFriends, addProductsToCarts, reduceProductsCartNo, removeProductFromCart} = appSlice.actions
export default appSlice.reducer