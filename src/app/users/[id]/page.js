// async function getSinglePost(id) {
//   const response = await fetch(
//     `https://api.vercel.app/blog/${id}`
//   );

//   const data = await response.json();

//   return data;
// }

// export default async function DetailsPage({ params }) {

//   const { id } = await params;

//   const post = await getSinglePost(id);

//   return (
//     <div className="p-5">
//       <h1 className="text-4xl font-bold mb-5">
//         {post.title}
//       </h1>

//       <p className="text-lg mb-5">
//         {post.content}
//       </p>

//       <h3 className="font-bold">
//         Author: {post.author}
//       </h3>
//     </div>
//   );
// }





// export default async function DetailsPage({ params }) {

//   const { id } = await params;

//   const response = await fetch(
//     `https://api.vercel.app/blog/${id}`
//   );

//   const post = await response.json();

// return (
//     <div className="p-5">
//       <h1 className="text-4xl font-bold mb-5">
//         {post.title}
//       </h1>

//       <p className="text-lg mb-5">
//         {post.content}
//       </p>

//       <h3 className="font-bold">
//         Author: {post.author}
//       </h3>
//     </div>
//   );
// }



async function getSinglePost(id) {
  const response = await fetch(
    `https://api.vercel.app/blog/${id}`
  );

  const data = await response.json();

  return data;
}



export async function generateMetadata({
  params,
}) {

  const { id } = await params;

  const post = await getSinglePost(id);

  return {
    title: post.title,
    description: post.content,
  };
}


export default async function DetailsPage({
  params,
}) {

  const { id } = await params;

  const post = await getSinglePost(id);

  return (
    <div className="p-5">

      <h1 className="text-4xl font-bold mb-5">
        {post.title}
      </h1>

      <p className="text-lg mb-5">
        {post.content}
      </p>

      <h3 className="font-bold">
        Author: {post.author}
      </h3>

    </div>
  );
}