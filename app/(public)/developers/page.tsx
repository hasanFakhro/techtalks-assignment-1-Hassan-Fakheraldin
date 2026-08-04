import DeveloperCard from '@/components/developer-card'
import { developers } from '@/data/developers'
import React from 'react'

const Page = () => {
  return (
    <section className='max-w-full mx-auto px-6 py-8 space-y-6'>
      <div>
        <h1 className='text-3xl font-bold'>Developer Community</h1>
        <p className='text-gray-600 text-lg'>Connect with Developers</p>
      </div>
      
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
        {developers.map((developer) => (
          <DeveloperCard key={developer.id} {...developer} />
        ))}
      </div>
    </section>
  )
}

export default Page