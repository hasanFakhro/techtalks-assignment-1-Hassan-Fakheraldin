import JoinButton from '@/components/join-button';
import { communities } from '@/data/communities';
import Link from 'next/link';
import { notFound } from 'next/navigation';

type Props = {
  params: Promise<{ slug: string }>
}

const Page = async ({ params }: Props) => {
  const { slug } = await params;
  const community = communities.find((item) => item.slug === slug);

  if (!community) {
    notFound();
  }

  return (
    <section className='min-h-screen bg-gray-50 px-4 py-8'>
      <div className='max-w-3xl mx-auto'>
        <Link 
          href="/communities" 
          className='inline-block text-sm text-gray-500 hover:text-orange-500 transition mb-6'
        >
          ← Back
        </Link>

        <div className='bg-white rounded-xl border border-gray-200 p-8 shadow-sm'>
          <span className='inline-block text-xs font-medium text-orange-600 bg-orange-50 px-3 py-1 rounded-full mb-4'>
            {community.category}
          </span>

          <h1 className='text-3xl font-bold text-gray-900 mb-3'>
            {community.name}
          </h1>

          <p className='text-gray-700 text-base leading-relaxed mb-6'>
            {community.description}
          </p>

          <div className='border-t border-gray-100 pt-6'>
            <div className='flex items-center justify-between flex-wrap gap-4'>
              <div className='flex items-center gap-6 text-sm'>
                <span className='text-gray-500'>
                  👥 {community.members.toLocaleString()} members
                </span>
                <span className='text-gray-300'>|</span>
                <span className='text-gray-500'>{community.category}</span>
              </div> 
              <JoinButton/>
              </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Page