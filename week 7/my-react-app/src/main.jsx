
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import DiscountCalculator from './DiscountCalculator.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <DiscountCalculator
      productName="Laptop"
      price={800}
    />
  </StrictMode>
);
