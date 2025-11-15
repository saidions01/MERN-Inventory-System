import React, { useEffect, useState, useMemo } from 'react';
import { NavLink } from 'react-router-dom';

export default function Products({ searchTerm }) {
  const [productData, setProductData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProducts();
  }, []);

  const getProducts = async () => {
    try {
      setLoading(true);
      const res = await fetch("http://localhost:3001/products", {
        method: "GET",
        headers: { "Content-Type": "application/json" }
      });

      const data = await res.json();

      if (res.status === 201) {
        setProductData(data);
      } else {
        console.log("Something went wrong. Please try again.");
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async (id) => {
    try {
      const response = await fetch(`http://localhost:3001/deleteproduct/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" }
      });
      const deletedata = await response.json();

      if (response.status === 422 || !deletedata) {
        console.log("Error");
      } else {
        getProducts();
      }
    } catch (err) {
      console.log(err);
    }
  };

  // Filter products based on search term
  const filteredProducts = useMemo(() => {
    if (!searchTerm || searchTerm.trim() === '') {
      return productData;
    }

    const searchLower = searchTerm.toLowerCase().trim();
    
    return productData.filter(product => {
      const nameMatch = product.ProductName.toLowerCase().includes(searchLower);
      const priceMatch = product.ProductPrice.toString().includes(searchLower);
      const barcodeMatch = product.ProductBarcode.toString().includes(searchLower);
      
      return nameMatch || priceMatch || barcodeMatch;
    });
  }, [productData, searchTerm]);

  // Highlight search term in text
  const highlightSearchTerm = (text, searchTerm) => {
    if (!searchTerm || searchTerm.trim() === '') {
      return text;
    }

    const regex = new RegExp(`(${searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    const parts = text.toString().split(regex);
    
    return parts.map((part, index) => 
      regex.test(part) ? (
        <span key={index} className="search-highlight">{part}</span>
      ) : (
        part
      )
    );
  };

  if (loading) {
    return (
      <div className="page-container">
        <div className="table-container">
          <div className="table-header">
            <h1 className="table-title">Products Inventory</h1>
          </div>
          <div className="flex items-center justify-center" style={{ padding: '48px' }}>
            <p className="text-gray">Loading products...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="table-container">
        <div className="table-header">
          <h1 className="table-title">Products Inventory</h1>
          <NavLink
            to="/insertproduct"
            className="btn-add"
          >
            + Add New Product
          </NavLink>
        </div>

        {/* Search Results Info */}
        {searchTerm && searchTerm.trim() !== '' && (
          <div className="search-results-info">
            {filteredProducts.length > 0 ? (
              <>
                Found {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} 
                matching "<strong>{searchTerm}</strong>"
              </>
            ) : (
              <>
                No products found matching "<strong>{searchTerm}</strong>"
              </>
            )}
          </div>
        )}

        <div className="table-wrapper">
          <table className="data-table">
            <thead className="table-head">
              <tr>
                <th>#</th>
                <th>Product Name</th>
                <th>Price</th>
                <th>Barcode</th>
                <th className="text-center">Update</th>
                <th className="text-center">Delete</th>
              </tr>
            </thead>
            <tbody className="table-body">
              {filteredProducts.map((product, index) => (
                <tr key={product._id} className="table-row">
                  <td className="table-cell">{index + 1}</td>
                  <td className="table-cell">
                    {highlightSearchTerm(product.ProductName, searchTerm)}
                  </td>
                  <td className="table-cell">
                    ${highlightSearchTerm(product.ProductPrice, searchTerm)}
                  </td>
                  <td className="table-cell">
                    {highlightSearchTerm(product.ProductBarcode, searchTerm)}
                  </td>
                  <td className="table-cell text-center">
                    <NavLink
                      to={`/updateproduct/${product._id}`}
                      className="btn-edit"
                    >
                      Edit
                    </NavLink>
                  </td>
                  <td className="table-cell text-center">
                    <button
                      onClick={() => deleteProduct(product._id)}
                      className="btn-delete"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {filteredProducts.length === 0 && productData.length > 0 && searchTerm && (
                <tr>
                  <td colSpan={6} className="table-cell empty-state">
                    No products match your search criteria. Try a different search term.
                  </td>
                </tr>
              )}
              {productData.length === 0 && !searchTerm && (
                <tr>
                  <td colSpan={6} className="table-cell empty-state">
                    No products found. Add your first product to get started.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}