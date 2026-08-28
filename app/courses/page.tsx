//import { cacheLife } from "next/cache";

type Course = { 
    id: number;
    title: string;
    body: string;
}

async function getCourses(): Promise<Course[]> {
  //  "use server";
 //   cacheLife("hours");
    const res = await fetch('https://jsonplaceholder.typicode.com/posts',
      //  {cache: "force-cache"}
     // {next: {revalidate: 20}}
     {cache: "no-store"} //SSR no cach
    );
    if (!res.ok) {
        throw new Error('Failed to fetch courses');
    }
    return res.json();
}

async function DynamicTime() {
  return (
    <p>
      Page generated at {new Date().toLocaleString()}
    </p>
  );
}



// export const dynamic = 'force-static';
export default async function CoursesPage() {
    const courses = await getCourses();
    return (
        <div className="max-w-3xl mx-auto px-6 py-10">
          
        <DynamicTime />
   
            <ul className="space-y-4">
                {courses.map((course) => (
                    <li key={course.id} className="border border-gray-200 rounded-xl p-6 bg-white shadow-sm hover:shadow-md transition">
                        <h2 className="text-xl font-semibold text-gray-900">{course.title}</h2>
                        <p className="text-gray-700 mt-2">{course.body}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
}