import React from 'react';
import HelpCenterDetails from './components/HelpCenterDetails';
import HelpCenterBanner from './components/HelpCenterBanner';
export const metadata = {
  title: 'Help Center Details'
};
const CenterDetailPage = () => {
  return <main>
      <HelpCenterBanner />
      <HelpCenterDetails />
    </main>;
};
export default CenterDetailPage;
