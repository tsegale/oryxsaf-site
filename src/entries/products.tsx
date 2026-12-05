import React from 'react';
import ReactDOM from 'react-dom/client';
import { MotionConfig } from 'framer-motion';
import { Layout } from '../components/Layout';
import { ProductsPage } from '../pages/ProductsPage';
import '../index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <MotionConfig reducedMotion="user">
      <Layout activePage="products">
        <ProductsPage />
      </Layout>
    </MotionConfig>
  </React.StrictMode>
);
