export default async function PostDetails({ postId }) {
  await new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, 2000);
  });
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${postId}`,
    {
      next: {
        revalidate: 120,
      },
    }
  );
  const post = await res.json();

  return (
    <>
      <h1> بسم الله الرحمن الرحيم</h1>;
      <div style={{ border: "1px solid #aaa", padding: "10px 20px" }}>
        <h1>{post.title}</h1>
        <p>{post.body}</p>
      </div>
    </>
  );
}
