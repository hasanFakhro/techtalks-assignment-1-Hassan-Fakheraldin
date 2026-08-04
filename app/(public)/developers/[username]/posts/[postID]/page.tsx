import { posts } from "@/data/posts";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{
    username: string;
    postID: string;
  }>
}

const Page = async ({ params }: Props) => {
  const { username, postID } = await params;
  
  const post = posts.find((p) => p.id === parseInt(postID) && p.username === username);
  
  if (!post) {
    notFound();
  }
  
  return (
    <section className='max-w-3xl mx-auto px-6 py-10'>
      <Link href={`/developers/${username}`} className='text-sm text-orange-500 hover:underline'>
        ← Back
      </Link>
      
      <div className='mt-4 border border-gray-200 rounded-xl p-6 bg-white shadow-sm hover:shadow-md transition'>
        <div className='flex items-center gap-2 text-xs text-gray-400 mb-3'>
          <span>📄 Post</span>
          <span>•</span>
          <span>#{post.id}</span>
        </div>
        
        <h1 className='text-2xl font-bold text-gray-900'>{post.title}</h1>
        
        <p className='text-sm text-orange-500 mt-1'>By @{post.username}</p>
        
        <div className='mt-4 pt-4 border-t border-gray-100'>
          <p className='text-gray-700 leading-relaxed'>{post.content}</p>
        </div>
      </div>
    </section>
  )
}

export default Page