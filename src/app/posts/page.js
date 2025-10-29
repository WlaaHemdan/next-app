import Link from "next/link";

export default async function Pages() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    next: {
      revalidate: 120,
    },
  });
  const posts = await res.json();

  const postsJsx = posts.slice(0, 10).map((post) => (
    <Link href={`/posts/${post.id}`} key={post.id}>
      <div
        style={{
          background: "black",
          color: "white",
          width: "70%",
          marginTop: "15px",
          padding: "10px 20px",
        }}
      >
        <h4>{post.title}</h4>
        <p>{post.body}</p>
      </div>
    </Link>
  ));
  return (
    <>
      <h3>Pages</h3>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        {postsJsx}
      </div>
    </>
  );
}
