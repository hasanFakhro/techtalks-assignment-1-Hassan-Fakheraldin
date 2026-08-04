import { developers } from "@/data/developers";
import DeveloperCard from "@/components/developer-card";
import Link from "next/link";

const Page = () => {
  // Filter new developers and sort by newest first (highest id = newest)
  const newDevelopers = developers
    .filter(dev => dev.isNew === true)
    .sort((a, b) => b.id - a.id);

  return (
    <section className='max-w-6xl mx-auto px-6 py-8 space-y-6'>
      {/* Header */}
      <div className='flex justify-between items-center'>
        <div>
          <h1 className='text-3xl font-bold'>🆕 New Members</h1>
          <p className='text-gray-600'>Welcome our newest developers to the community</p>
        </div>
        <Link href="/developers" className='text-blue-500 hover:underline'>
          ← Back to Developers
        </Link>
      </div>

      {/* Stats */}
      <div className='flex gap-4'>
        <div className='bg-green-50 border border-green-200 rounded-lg px-4 py-2'>
          <span className='text-sm text-gray-600'>New Members</span>
          <p className='text-xl font-bold text-green-600'>{newDevelopers.length}</p>
        </div>
        <div className='bg-blue-50 border border-blue-200 rounded-lg px-4 py-2'>
          <span className='text-sm text-gray-600'>Total Developers</span>
          <p className='text-xl font-bold text-blue-600'>{developers.length}</p>
        </div>
      </div>

      {/* New Members Grid */}
      {newDevelopers.length > 0 ? (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {newDevelopers.map((developer) => (
            <div key={developer.id} className='relative'>
              {/* New Badge */}
              <div className='absolute -top-2 -right-2 z-10'>
                <span className='bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full animate-pulse'>
                  NEW
                </span>
              </div>
              <DeveloperCard {...developer} />
            </div>
          ))}
        </div>
      ) : (
        <div className='border rounded-xl bg-gray-50 p-12 text-center'>
          <p className='text-gray-500'>No new members yet</p>
          <Link href="/developers" className='text-blue-500 hover:underline text-sm mt-2 inline-block'>
            View all developers →
          </Link>
        </div>
      )}
    </section>
  )
}

export default Page