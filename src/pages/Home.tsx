import BaseLayout from '@components/base/base-layout/BaseLayout';
import Hero from '@components/home/hero/Hero';
import RecentUpdates from '@components/home/recent-updates/RecentUpdates';

const Home = () => {
  return (
    <BaseLayout>
      <Hero />
      <RecentUpdates />
    </BaseLayout>
  );
};

export default Home;
