import React from 'react';
import FaqBanner from './components/FaqBanner';
import FaqContent from './components/FaqContent';
import TopNavigationBar from './components/TopNavigationBar';
import Footer from './components/Footer';
export const metadata = {
  title: 'Faq'
};
const FaqPage = () => {
  return <>
      <TopNavigationBar />
      <main>
        <FaqBanner />
        <FaqContent />
      </main>
      <Footer className='pt-5 bg-light' />
    </>;
};
export default FaqPage;
