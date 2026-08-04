import Link from 'next/link';
import React from 'react';

type Props = {
  username: string;
  name: string;
  title: string;
  bio: string;
  rating?: number;
  isNew?: boolean;
};

const DeveloperCard = ({ username, name, title, bio, rating, isNew }: Props) => {
  return (
    <div className='bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg hover:border-orange-200 hover:-translate-y-1 transition-all duration-300'>
      <div className='flex items-start justify-between mb-3'>
        <div className='flex items-center gap-3'>
          <div className='w-12 h-12 bg-orange-400 rounded-full flex items-center justify-center text-white font-bold text-lg'>
            {name.charAt(0)}
          </div>
          <div>
            <h2 className='text-lg font-bold text-gray-800'>{name}</h2>
            <p className='text-xs text-gray-400'>@{username}</p>
          </div>
        </div>
        {isNew && (
          <span className='bg-green-100 text-green-600 text-xs font-medium px-2 py-1 rounded-full'>
            New
          </span>
        )}
      </div>

      <p className='text-sm font-medium text-orange-500 mb-2'>{title}</p>

      <p className='text-sm text-gray-500 line-clamp-2 mb-4'>{bio}</p>

      <div className='flex items-center justify-between pt-3 border-t border-gray-100'>
        {rating && (
          <span className='text-sm text-yellow-500'>⭐ {rating} / 5.0</span>
        )}
        <Link 
          href={`/developers/${username}`} 
          className='text-sm font-medium text-orange-500 hover:text-orange-600 hover:underline transition'
        >
          View Profile →
        </Link>
      </div>
    </div>
  );
};

export default DeveloperCard;