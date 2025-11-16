import React from 'react';

function Products({ product, carts, setCarts }) {
  const addToCart = (item) => {
    const existingItem = carts.find(cart => cart.id === item.id);
    
    if (existingItem) {
      setCarts(carts.map(cart => 
        cart.id === item.id 
          ? { ...cart, quantity: cart.quantity + 1 }
          : cart
      ));
    } else {
      setCarts([...carts, { ...item, quantity: 1 }]);
    }
  };

  const isInCart = (itemId) => {
    return carts.some(cart => cart.id === itemId);
  };

  return (
    <div className="container-fluid p-4">
      <h2 className="text-center mb-4">Products ({product.length})</h2>
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
        {product.map((item) => (
          <div key={item.id} className="col">
            <div className="card h-100 shadow-sm">
              <div 
                style={{ 
                  height: '200px', 
                  backgroundColor: item.color || '#28a745',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white'
                }}
              >
                150 x 150
              </div>
              <div className="card-body d-flex flex-column">
                <h5 className="card-title text-center">{item.name}</h5>
                <p className="card-text text-center flex-grow-1">{item.description}</p>
                <h4 className="text-center text-success mb-3">${item.price.toFixed(2)}</h4>
                <button 
                  onClick={() => addToCart(item)}
                  className={`btn w-100 ${isInCart(item.id) ? 'btn-danger' : 'btn-primary'}`}
                >
                  {isInCart(item.id) ? "added to carts" : "Add to carts"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;


