import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

export default function UpdateProduct() {
  const [productName, setProductName] = useState('');
  const [productPrice, setProductPrice] = useState('');
  const [productBarcode, setProductBarcode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const getProduct = async () => {
      try {
        const res = await fetch(`http://localhost:3001/products/${id}`);
        const data = await res.json();
        if (res.status === 200 || res.status === 201) {
          setProductName(data.ProductName);
          setProductPrice(data.ProductPrice);
          setProductBarcode(data.ProductBarcode);
        } else {
          setError('Failed to retrieve product data.');
        }
      } catch (err) {
        setError('An error occurred while fetching data.');
        console.error(err);
      }
    };
    getProduct();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!productName || !productPrice || !productBarcode) {
      setError('*Please fill in all the required fields.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch(`http://localhost:3001/updateproduct/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ProductName: productName,
          ProductPrice: productPrice,
          ProductBarcode: productBarcode,
        }),
      });

      if (res.status === 200 || res.status === 201) {
        alert('Product Updated Successfully!');
        navigate('/products');
      } else {
        setError('Something went wrong. Please try again.');
      }
    } catch (err) {
      setError('An error occurred. Please try again later.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen gradient-bg-light flex items-center justify-center p-6">
      <div className="card card-lg">
        <h1 className="heading-lg text-center">
          Update Product
        </h1>

        <form className="space-y-6" onSubmit={handleUpdate}>
          {/* Product Name */}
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

          {/* Product Price */}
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

          {/* Product Barcode */}
          <div className="form-group">
            <label className="form-label">Product Barcode</label>
            <input
              type="text"
              value={productBarcode}
              onChange={(e) => setProductBarcode(e.target.value.slice(0, 12))}
              placeholder="Enter Product Barcode"
              className="form-input"
            />
          </div>

          {/* Error */}
          {error && <p className="text-error text-center">{error}</p>}

          {/* Buttons */}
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
              {loading ? 'Updating...' : 'Update'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
