import React from 'react';
import ReactDOM from 'react-dom/client';
import { MotionConfig } from 'framer-motion';
import { Layout } from '../components/Layout';
import { TechnologyPage } from '../pages/TechnologyPage';
import '../index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <MotionConfig reducedMotion="user">
      <Layout activePage="technology">
        <TechnologyPage />
      </Layout>
    </MotionConfig>
  </React.StrictMode>
);
