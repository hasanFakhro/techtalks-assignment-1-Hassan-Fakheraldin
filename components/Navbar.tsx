import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <header className='bg-black border-b border-orange-600'>
      <nav className='max-w-full mx-auto px-6 py-4 flex justify-between items-center'>
        <Link href="/">
          <h1 className='text-2xl font-light text-orange-500'>
            <span className='text-white'>Dev</span>Community
          </h1>
        </Link>
        <ul className='flex gap-6 text-sm font-medium'>
          <li><Link href="/" className='text-orange-400 hover:text-orange-300 transition'>Home</Link></li>
          <li><Link href="/about" className='text-orange-400 hover:text-orange-300 transition'>About</Link></li>
          <li><Link href="/communities" className='text-orange-400 hover:text-orange-300 transition'>Communities</Link></li>
          <li><Link href="/topics" className='text-orange-400 hover:text-orange-300 transition'>Topics</Link></li>
          <li><Link href="/developers" className='text-orange-400 hover:text-orange-300 transition'>Developers</Link></li>
        </ul>
      </nav>
    </header>
  )
}

export default Navbar