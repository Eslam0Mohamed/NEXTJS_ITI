import Link from "next/link";

export default function UserCard({ data }) {
  return (
    <div className="border rounded p-4 shadow">
      <h2 className="text-2xl font-bold mb-2">
        {data.title}
      </h2>

      <p className="text-gray-600 mb-3">
        {data.content}
      </p>

      <p className="font-bold mb-3">
        Author: {data.author}
      </p>

      <Link
        href={`/users/${data.id}`}
        className="bg-black text-white px-4 py-2 rounded"
      >
        View Details
      </Link>
    </div>
  );
}