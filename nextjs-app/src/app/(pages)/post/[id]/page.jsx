import PostDetails from "@/components/post/PostDetails";

const PostPage = ({ params }) => {
  const { id } = params;
  return (
    <div>
      <PostDetails postId={id} />
    </div>
  );
};

export default PostPage;
