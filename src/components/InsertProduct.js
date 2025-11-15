import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function InsertProduct() {
  const [productName, setProductName] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [productBarcode, setProductBarcode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!productName || !productPrice || !productBarcode) {
      setError("*Please fill in all the required fields.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("http://localhost:3001/insertproduct", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ProductName: productName, ProductPrice: productPrice, ProductBarcode: productBarcode })
      });

      await res.json();

      if (res.status === 201) {
        alert("Product inserted successfully!");
        setProductName("");
        setProductPrice("");
        setProductBarcode("");
        navigate('/products');
      } else if (res.status === 422) {
        setError("Product already exists with that barcode.");
      } else {
        setError("Something went wrong. Please try again.");
      }
    } catch (err) {
      setError("An error occurred. Please try again later.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen gradient-bg-purple flex items-center justify-center p-6">
      <div className="card card-lg">
        <h1 className="heading-lg text-center">
          Enter Product Information
        </h1>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="form-group">
            <label className="form-label">Product Name</label>
            <input
              type="text"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              placeholder="Enter Product Name"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Product Price</label>
            <input
              type="number"
              value={productPrice}
              onChange={(e) => setProductPrice(e.target.value)}
              placeholder="Enter Product Price"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Product Barcode</label>
            <input
              type="number"
              value={productBarcode}
              onChange={(e) => setProductBarcode(e.target.value.slice(0, 12))}
              placeholder="Enter Product Barcode"
              className="form-input"
            />
          </div>

          {error && <p className="text-error text-center">{error}</p>}

          <div className="flex justify-between mt-6">
            <button
              type="button"
              onClick={() => navigate('/products')}
              className="btn btn-gray"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="btn btn-secondary"
            >
              {loading ? "Inserting..." : "Insert"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
