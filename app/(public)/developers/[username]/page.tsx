import { developers } from "@/data/developers";
import { posts } from "@/data/posts";
import Link from "next/link";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{
    username: string
  }>
}

const Page = async ({ params }: Props) => {
  const { username } = await params;
  const developer = developers.find(dev => dev.username === username);

  if (!developer) {
    notFound();
  }

  const developerPosts = posts.filter(post => post.username === username);

  return (
    <section className='min-h-screen bg-gray-50 px-4 py-8'>
      <div className='max-w-4xl mx-auto'>
        <Link 
          href="/developers" 
          className='inline-flex items-center gap-1 text-sm text-gray-500 hover:text-orange-500 transition mb-6'
        >
          ← Back to Developers
        </Link>

        <div className='bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden'>
       <div className='bg-orange-500 px-8 py-6'> 
           <div className='flex items-center gap-4'>
               <div className='w-20 h-20 bg-white/20 rounded-full flex items-center justify-center text-3xl font-bold text-white'>
                  {developer.name.charAt(0)}
                        </div>
                        <div>
                       <h1 className='text-2xl font-bold text-white'>{developer.name}</h1>
                   <p className='text-white/80 text-sm'>@{developer.username}</p>
                          </div>
                         </div>
                               </div>

          <div className='p-8 space-y-6'>
            <div>
              <p className='text-lg font-semibold text-gray-800'>{developer.title}</p>
              <p className='text-gray-600 mt-2 leading-relaxed'>{developer.bio}</p>
            </div>

            <div className='flex flex-wrap items-center gap-6 py-4 border-y border-gray-100'>
              {developer.rating && (
                <div>
                  <p className='text-sm text-gray-500'>Rating</p>
                  <p className='text-lg font-bold text-yellow-500'>⭐ {developer.rating} / 5.0</p>
                </div>
              )}
              <div>
                <p className='text-sm text-gray-500'>Posts</p>
                <p className='text-lg font-bold text-gray-800'>{developerPosts.length}</p>
              </div>
              {developer.isNew && (
                <span className='bg-green-100 text-green-600 text-xs font-medium px-3 py-1 rounded-full'>
                  🆕 New Member
                </span>
              )}
            </div>

            <div className='space-y-4'>
              <div className='flex items-center justify-between'>
                <h2 className='text-xl font-bold text-gray-800'>📝 Posts</h2>
                <span className='text-sm text-gray-400'>{developerPosts.length} posts</span>
              </div>

              {developerPosts.length > 0 ? (
                developerPosts.map(post => (
                  <div 
                    key={post.id} 
                    className='border border-gray-200 rounded-xl bg-gray-50/50 p-5 hover:shadow-md hover:border-orange-200 transition-all duration-200'
                  >
                    <h3 className='text-lg font-semibold text-gray-800'>{post.title}</h3>
                    <p className='text-gray-600 text-sm mt-1 line-clamp-2'>{post.content}</p>
                    <Link 
                      href={`/developers/${username}/posts/${post.id}`} 
                      className='inline-block mt-3 text-sm text-orange-500 hover:text-orange-600 hover:underline transition'
                    >
                      Read more →
                    </Link>
                  </div>
                ))
              ) : (
                <div className='text-center py-12 bg-gray-50 rounded-xl border border-gray-200'>
                  <p className='text-gray-400'>No posts yet</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Page