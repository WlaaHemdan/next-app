import PostDetails from "@/app/components/PostDetails";
import { Suspense } from "react";

export default async function PostDetailsPage({ params }) {
  const { postId } = await params;

  //   await new Promise((resolve) => {
  //     setTimeout(() => {
  //       resolve();
  //     }, 2000);
  //   });

  return (
    <>
      <h1>Post Details</h1>
      <div style={{ border: "1px solid #aaa", padding: "10px 20px" }}>
        <Suspense fallback={<p>جاري التحميل...</p>}>
          <PostDetails postId={postId} />
        </Suspense>
      </div>
    </>
  );
}
