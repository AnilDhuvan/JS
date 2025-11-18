import React from 'react';
import HelpCenterBanner from './components/HelpCenterBanner';
import RecommendedTopics from './components/RecommendedTopics';
import PopularArticles from './components/PopularArticles';
import ActionBox from './components/ActionBox';
export const metadata = {
  title: 'Help Center'
};
const HelpCenterPage = () => {
  return <main>
      <HelpCenterBanner />
      <RecommendedTopics />
      <PopularArticles />
      <ActionBox />
    </main>;
};
export default HelpCenterPage;
