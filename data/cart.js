const cart = [];

export function addToCart(productId){ 
    const existingItem = cart.find(item => item.productId === productId);

    if (existingItem) {
      existingItem.quantity += 1;
    }
    else{
        cart.push({
          productId: productId,
          quantity: 1
      })
      }
    }
    
export function cartQuantity(){

    let quantity = 0;  
    cart.forEach((cartItem) =>{
        quantity += cartItem.quantity; 
    })  

    document.querySelector('.js-cart-quantity').textContent = quantity;
    }
