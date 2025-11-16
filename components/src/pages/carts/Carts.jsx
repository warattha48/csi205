import React from 'react';

function Carts({ carts, setCarts }) {
  const deleteFromCart = (itemId) => {
    setCarts(carts.filter(cart => cart.id !== itemId));
  };

  const updateQuantity = (itemId, change) => {
    setCarts(carts.map(cart => {
      if (cart.id === itemId) {
        const newQuantity = cart.quantity + change;
        return newQuantity > 0 ? { ...cart, quantity: newQuantity } : cart;
      }
      return cart;
    }));
  };

  const getTotalItems = () => {
    return carts.reduce((sum, item) => sum + item.quantity, 0);
  };

  const getTotalPrice = () => {
    return carts.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  return (
    <div className="container-fluid p-4">
      <h2 className="text-center mb-4">Shopping Carts</h2>
      
      {carts.length === 0 ? (
        <div className="text-center py-5">
          <h4>Your cart is empty</h4>
          <p className="text-muted">Add some products to get started!</p>
        </div>
      ) : (
        <>
          {/* Products Grid */}
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4 mb-4">
            {carts.map((item) => (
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
                      onClick={() => deleteFromCart(item.id)}
                      className="btn btn-danger w-100"
                    >
                      Delete from Carts
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary Section */}
          <div className="card shadow-sm mb-4">
            <div className="card-body">
              <div className="row align-items-center">
                <div className="col-md-4">
                  <h5 className="mb-0">
                    Products: <span className="badge bg-danger ms-2">{getTotalItems()} items</span>
                  </h5>
                </div>
                <div className="col-md-4">
                  <h5 className="mb-0">
                    Total price: <span className="badge bg-success ms-2">${getTotalPrice().toFixed(2)}</span>
                  </h5>
                </div>
                <div className="col-md-4 text-end">
                  <button className="btn btn-warning btn-lg fw-bold">
                    Checkout 🛒
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Quantity Controls */}
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="mb-3">จำนวนสินค้าในตะกร้า:</h5>
              {carts.map((item) => (
                <div key={item.id} className="d-flex align-items-center justify-content-between border-bottom py-3">
                  <span className="fw-bold">{item.name}</span>
                  <div className="d-flex align-items-center gap-3">
                    <button 
                      onClick={() => updateQuantity(item.id, -1)}
                      disabled={item.quantity <= 1}
                      className="btn btn-outline-danger"
                    >
                      -
                    </button>
                    <span className="fw-bold fs-5">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, 1)}
                      className="btn btn-outline-success"
                    >
                      +
                    </button>
                    <span className="text-muted fw-bold">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Carts;