import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full gradient-bg flex items-center justify-center p-6">
      <div className="glass-card card-lg text-center">
        
        <h1 className="heading-xl">
          Welcome to Your Inventory System
        </h1>

        <p className="text-lg">
          Manage your products efficiently and keep everything organized in one place.
        </p>

        <button
          onClick={() => navigate('/products')}
          className="btn btn-primary"
        >
          Go to Products
        </button>

      </div>
    </div>
  );
}
