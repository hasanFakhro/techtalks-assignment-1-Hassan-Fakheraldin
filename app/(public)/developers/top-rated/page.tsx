import { developers } from "@/data/developers";
import DeveloperCard from "@/components/developer-card";
import Link from "next/link";

const Page = () => {
  // Filter developers with rating and sort by rating (highest first)
  const topRatedDevelopers = developers
    .filter(dev => dev.rating && dev.rating >= 4.5);

  return (
    <section className=' space-y-6'>
      {/* Header */}
      <div className='flex justify-between items-center'>
        <div>
          <h1 className='text-3xl font-bold'>⭐ Top Rated Developers</h1>
          <p className='text-gray-600'>Developers with the highest ratings</p>
        </div>
        <Link href="/developers" className='text-blue-500 hover:underline'>
          ← Back to Developers
        </Link>
      </div>

      {/* Rating Stats */}
      <div className='flex gap-4'>
        <div className='bg-yellow-50 border border-yellow-200 rounded-lg px-4 py-2'>
          <span className='text-sm text-gray-600'>Average Rating</span>
          <p className='text-xl font-bold text-yellow-600'>
            {(developers.reduce((acc, dev) => acc + (dev.rating || 0), 0) / developers.filter(d => d.rating).length).toFixed(1)} ⭐
          </p>
        </div>
        <div className='bg-blue-50 border border-blue-200 rounded-lg px-4 py-2'>
          <span className='text-sm text-gray-600'>Top Rated</span>
          <p className='text-xl font-bold text-blue-600'>{topRatedDevelopers.length}</p>
        </div>
      </div>

      {/* Top Rated Grid */}
      {topRatedDevelopers.length > 0 ? (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {topRatedDevelopers.map((developer, index) => (
            <div key={developer.id} className='relative'>
              {/* Rank Badge */}
              <div className='absolute -top-2 -left-2 z-10'>
                <div className={`
                  w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm
                  ${index === 0 ? 'bg-yellow-500' : index === 1 ? 'bg-gray-400' : index === 2 ? 'bg-amber-600' : 'bg-blue-500'}
                `}>
                  #{index + 1}
                </div>
              </div>
              <DeveloperCard {...developer} />
            </div>
          ))}
        </div>
      ) : (
        <div className='border rounded-xl bg-gray-50 p-12 text-center'>
          <p className='text-gray-500'>No top rated developers yet</p>
        </div>
      )}
    </section>
  )
}

export default Page