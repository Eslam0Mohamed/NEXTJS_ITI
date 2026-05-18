import UserCard from "../components/usercard";

export const metadata = {
  title: 'Blogs Users',
  description: 'Users from old API',
}

async function getPosts() {
  const response = await fetch(
    "https://api.vercel.app/blog"
    
  );

  console.log("https://api.vercel.app/blog");
  

  const data = await response.json();

  return data;
}

export default async function UsersPage() {
  const posts = await getPosts();

  return (
    <div className="p-5">
      <h1 className="text-3xl font-bold mb-5">
        Blog 
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {posts.map((post, index) => (
          <UserCard key={index} data={post} />
        ))}
      </div>
    </div>
  );
}