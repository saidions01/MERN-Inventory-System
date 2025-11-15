import React from 'react';

export default function About() {
  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center p-6">
      <div className="glass-card card-xl text-center animate-fadeIn">
        
        <h1 className="heading-xl">
          Inventory Management System
        </h1>

        <p className="text-lg mb-6">
          A modern MERN stack CRUD application built to simplify all your 
          inventory operations. Manage products, quantities, and details through 
          an intuitive and efficient interface.
        </p>

        <p className="text-sm">
          Built using 
          <span className="text-white" style={{fontWeight: '600'}}> MongoDB</span>, 
          <span className="text-white" style={{fontWeight: '600'}}> Express</span>, 
          <span className="text-white" style={{fontWeight: '600'}}> React</span>, and 
          <span className="text-white" style={{fontWeight: '600'}}> Node.js</span>.
        </p>

      </div>
    </div>
  );
}
