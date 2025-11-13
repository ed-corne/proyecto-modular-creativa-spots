import Link from "next/link";

const PostsGalleryItem = ({ post }) => {
  return (
    <div>
      <Link href={`/post/${post.id}`} className="relative z-10 block">
        <div className="group relative mb-3 w-full break-inside-avoid overflow-hidden rounded-xl shadow-md transition hover:shadow-xl">
          <img
            src={post.photos?.url}
            alt={`post-${post?.title}`}
            className="block w-full rounded-xl object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {/* Overlay */}
          <div className="absolute inset-0 flex items-end justify-start bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition group-hover:opacity-100">
            <p className="p-3 text-xs font-medium text-white">{post.title}</p>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default PostsGalleryItem;
