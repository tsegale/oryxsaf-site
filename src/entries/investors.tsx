import React from 'react';
import ReactDOM from 'react-dom/client';
import { MotionConfig } from 'framer-motion';
import { Layout } from '../components/Layout';
import { InvestorsPage } from '../pages/InvestorsPage';
import '../index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <MotionConfig reducedMotion="user">
      <Layout activePage="investors">
        <InvestorsPage />
      </Layout>
    </MotionConfig>
  </React.StrictMode>
);
