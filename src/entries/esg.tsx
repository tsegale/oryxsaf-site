import React from 'react';
import ReactDOM from 'react-dom/client';
import { MotionConfig } from 'framer-motion';
import { Layout } from '../components/Layout';
import { EsgPage } from '../pages/EsgPage';
import '../index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <MotionConfig reducedMotion="user">
      <Layout activePage="esg">
        <EsgPage />
      </Layout>
    </MotionConfig>
  </React.StrictMode>
);
