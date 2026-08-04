import CommunityCard from '@/components/community-card';
import { communities } from '@/data/communities';
const Page = () => {
  return (
    <section className='px-6 py-4  space-y-3'>
      <h1 className='text-4xl font-bold'>Welcome to Developer Community Platform</h1>
      
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
        {communities.map((community) => (
          <CommunityCard key={community.id} {...community} />
        ))}
      </div>
    </section>
  );
};

export default Page;