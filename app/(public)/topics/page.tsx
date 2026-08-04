import topics from '@/data/topics';

const Page = () => {
  return (
    <section className=' bg-gray-50 px-4 py-8'>
      <div className='max-w-full mx-auto'>
        <div className='mb-8'>
          <h1 className='text-3xl font-bold text-gray-900'>Explore Topics</h1>
          <p className='text-gray-600 mt-2 max-w-2xl'>
            Discover a wide range of topics and communities to connect with like-minded developers.
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
          {topics.map((topic, index) => (
            <div 
              key={index} 
              className='bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md hover:border-orange-200 transition-all duration-200'
            >
              <div className='flex items-center gap-3'>
                <span className='text-2xl'>📚</span>
                <h2 className='text-lg font-semibold text-gray-800'>{topic}</h2>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Page;