import { products } from "./data.js"
export let cart=[]

export function deleteCart(productId){
    const newCart=[]
    cart.forEach((item)=>{
if(item.id!==productId){
newCart.push(item)
}
     cart=newCart    
    }
   
    )}
  export  function calculateCartQuantity(){
        let quantity=0
        cart.forEach((item)=>{
            quantity+=item.quantity
        })
        return quantity
    }
/*export function saveToLocalStorage(){
    localStorage.setItem('cart', JSON.stringify(cart))
}*/