import Link from "next/link";
import Todo from "../components/Todo";

const Articles = () => {
  return (
    <div>
      <h1>Articles</h1>
      <Todo />
      <Link href="/posts">
        <button>Go To The Posts</button>
      </Link>
    </div>
  );
};

export default Articles;
