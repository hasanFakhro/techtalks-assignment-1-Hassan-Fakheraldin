import Link from "next/link"

type CommunityCardProps = {
  id: number;
  name: string;
  slug: string;
  description: string;
  members: number;
  category: string;
}

const CommunityCard = ({ name, slug, description, members, category }: CommunityCardProps) => {
  return (
    <div className="border-2 border-gray-200 rounded-2xl from-white to-gray-50 p-6 hover:border-orange-300 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-bold text-gray-800">{name}</h2>
        <span className="text-xs bg-orange-100 text-orange-600 px-2.5 py-1 rounded-full font-medium">
          {category}
        </span>
      </div>

      <p className="text-gray-500 text-sm leading-relaxed mb-4">
        {description}
      </p>

      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
        <span className="text-sm text-gray-500">
          👥 {members.toLocaleString()} members
        </span>
        <Link 
          href={`/communities/${slug}`}
          className="inline-flex items-center gap-1 text-sm font-medium text-orange-500 hover:text-orange-600 transition"
        >
          View Community 
          <span className="text-lg">→</span>
        </Link>
      </div>
    </div>
  )
}

export default CommunityCard