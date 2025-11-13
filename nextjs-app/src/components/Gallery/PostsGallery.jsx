import PostsGalleryItem from "./PostsGalleryItem";

const PostsGallery = ({ posts }) => {
  return (
    <div className="columns-2 gap-3 md:columns-3 lg:col-span-4">
      {posts?.map((post, key) => (
        <PostsGalleryItem post={post} key={key} />
      ))}
    </div>
  );
};

export default PostsGallery;
