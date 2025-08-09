"use client";
import { useCart } from "../CartContext";

export default function CartPage() {
  const { cartItems, removeItem, updateQuantity, totalAmount } = useCart();

  if (cartItems.length === 0)
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-gray-700">
        <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
        <p className="text-gray-500">Add some products to see them here.</p>
      </div>
    );

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">🛒 Shopping Cart</h1>

      <div className="bg-gray-50 rounded-lg shadow-md p-4 space-y-4 border border-gray-200">
        {cartItems.map(({ product, quantity }) => (
          <div
            key={product.armor_id}
            className="flex flex-col sm:flex-row items-center justify-between border-b border-gray-200 pb-4"
          >
            {/* Product Info */}
            <div className="flex items-center gap-4">
              {product.image_url ? (
                <img
                  src={product.image_url}
                  alt={product.name}
                  className="w-20 h-20 object-cover rounded border border-gray-200"
                />
              ) : (
                <div className="w-20 h-20 bg-gray-200 rounded flex items-center justify-center text-gray-500 border border-gray-300">
                  No Image
                </div>
              )}
              <div>
                <h2 className="text-lg font-semibold text-gray-800">
                  {product.name}
                </h2>
                <p className="text-gray-600 font-medium">
                  ${product.price.toFixed(2)}
                </p>
              </div>
            </div>

            {/* Quantity & Remove */}
            <div className="flex items-center gap-3 mt-3 sm:mt-0">
              <input
                type="number"
                min={1}
                value={quantity}
                onChange={(e) =>
                  updateQuantity(product.armor_id, Number(e.target.value))
                }
                className="w-16 border border-gray-300 rounded px-2 py-1 text-center focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <button
                onClick={() => removeItem(product.armor_id)}
                className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Total */}
      <div className="flex justify-between items-center mt-6 p-4 bg-gray-100 rounded-lg shadow-inner border border-gray-200">
        <span className="text-xl font-bold text-gray-800">Total:</span>
        <span className="text-2xl font-bold text-green-600">
          ${totalAmount.toFixed(2)}
        </span>
      </div>

      {/* Checkout Button */}
      <div className="mt-6 flex justify-end">
        <button className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-md">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}
