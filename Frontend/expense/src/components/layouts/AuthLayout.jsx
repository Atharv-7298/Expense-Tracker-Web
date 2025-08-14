import React from 'react';
import card from '../../assets/images/card_image.png';
import { LuTrendingUp } from 'react-icons/lu';
import './AuthLayout.css';

const AuthLayout = ({ children }) => {
  return (
    <div className="w-screen h-screen flex relative overflow-hidden">
      
      {/* Left side – form */}
      <div className="w-full md:w-[60%] px-8 md:px-12 pt-8 pb-12 z-10 bg-white">
        <h2 className="text-2xl font-bold mb-6">Expense Tracker</h2>
        {children}
      </div>

      {/* Right side – image and info card */}
      <div className="hidden md:flex w-[40%] relative z-0 right-section">
        <img
          src={card}
          alt="Card Illustration"
          className="w-full h-[60%] object-cover"
        />

        <div className="absolute bottom-10 left-10 bg-primary text-white p-4 rounded-lg shadow-lg flex items-center gap-4 z-20 floating-card">
          <div className="bg-white p-2 rounded-full text-primary">
            <LuTrendingUp size={24} />
          </div>
          <div>
            <p className="text-sm">Track Your Income & Expenses</p>
            <p className="text-xl font-bold">$430,000</p>
          </div>
        </div>

      </div>

    </div>
  );
};

export default AuthLayout;
