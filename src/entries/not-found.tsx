import React from 'react';
import ReactDOM from 'react-dom/client';
import { MotionConfig } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Layout } from '../components/Layout';
import { withBase } from '../utils/url';
import '../index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <MotionConfig reducedMotion="user">
      <Layout activePage="home">
        <section className="flex min-h-[75svh] items-center bg-[#042141] pt-[76px] text-white">
          <div className="wrap py-20">
            <div className="max-w-2xl">
              <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-[#DAA752]">
                Error 404 · Route Outside Flight Corridor
              </p>
              <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.08] text-white sm:text-5xl">
                This Page Could Not Be Located.
              </h1>
              <p className="mt-5 text-[17px] leading-relaxed text-white/85">
                The URL you followed does not match a published OryxSAF Energy page. Return to the
                overview or explore Project Oryx directly.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href={withBase('/')} className="btn-primary">
                  <span>Return to Home</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a href={withBase('/technology/')} className="btn-secondary">
                  <span>Explore Our Technology</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </Layout>
    </MotionConfig>
  </React.StrictMode>
);
