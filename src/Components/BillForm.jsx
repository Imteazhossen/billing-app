import { useState } from "react";

const BillForm = ({ onGenerate }) => {
  const [customer, setCustomer] = useState({
    customerName: "",
    email: "",
    phone: "",
    bikeModel: "",
  });

  const [items, setItems] = useState([{ product: "", quantity: 1, price: 0 }]);

  const handleCustomerChange = (e) => {
    setCustomer({ ...customer, [e.target.name]: e.target.value });
  };

  const handleItemChange = (index, e) => {
    const updated = [...items];
    updated[index][e.target.name] = e.target.value;
    setItems(updated);
  };

  const addItem = () => {
    setItems([...items, { product: "", quantity: 1, price: 0 }]);
  };

  const removeItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onGenerate({
      ...customer,
      items: items.map((item) => ({
        ...item,
        quantity: Number(item.quantity),
        price: Number(item.price),
      })),
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-red-100">
      <form
        onSubmit={handleSubmit}
        className="card w-full max-w-xl bg-gradient-to-r from-slate-500 via-gray-500 to-slate-700 shadow-2xl p-6"
      >
        <h2 className="text-3xl font-bold text-red-950 text-center">Create Invoice</h2>
        <p className="text-center text-red-950 text-sm opacity-70 mb-6">
          Enter customer & product details
        </p>

        <div className="grid grid-cols-1 gap-4">
          <input
            name="customerName"
            placeholder="Customer Name"
            className="input input-bordered bg-red-50 text-black"
            required
            onChange={handleCustomerChange}
          />

          <input
            name="email"
            type="email"
            placeholder="Email"
            className="input input-bordered bg-red-50 text-black"
            required
            onChange={handleCustomerChange}
          />

          <input
            name="phone"
            placeholder="Phone Number"
            className="input input-bordered bg-red-50 text-black"
            required
            onChange={handleCustomerChange}
          />

          {/* NEW FIELD */}
          <input
            name="bikeModel"
            placeholder="Bike Model"
            className="input input-bordered bg-red-50 text-black"
            required
            onChange={handleCustomerChange}
          />
        </div>

        <div className="divider text-red-950 font-bold">Products</div>

        {items.map((item, index) => (
          <div key={index} className="grid grid-cols-3 gap-2 mb-3">
            <input
              name="product"
              placeholder="Product"
              className="input input-bordered bg-red-50 text-black"
              required
              onChange={(e) => handleItemChange(index, e)}
            />

            <input
              name="quantity"
              type="number"
              min="1"
              placeholder="Qty"
              className="input input-bordered bg-red-50 text-black"
              onChange={(e) => handleItemChange(index, e)}
            />

            <input
              name="price"
              type="number"
              placeholder="Price"
              className="input input-bordered bg-red-50 text-black"
              onChange={(e) => handleItemChange(index, e)}
            />

            {items.length > 1 && (
              <button
                type="button"
                className="btn btn-error btn-xs col-span-3"
                onClick={() => removeItem(index)}
              >
                Remove
              </button>
            )}
          </div>
        ))}

        <button
          type="button"
          className="btn btn-outline btn-error w-full text-red-950"
          onClick={addItem}
        >
          + Add Product
        </button>

        <button type="submit" className="btn btn-primary w-full mt-4">
          Generate Bill & Download PDF
        </button>
      </form>
    </div>
  );
};

export default BillForm;
