import Link from "next/link";
import SavePostBtn from "../search/SavePostBtn";
import { useImageSearchContext } from "@/context/ImageSearchContext";

const IAGalleryItem = ({ photo }) => {
  //const imageUrl = photo?.src?.original || photo?.photos?.url || "/placeholder.jpg";
  const { setSelectedPhoto } = useImageSearchContext();

  return (
    <div className="relative">
      <Link
        href={`/spots/${photo.id}`}
        className="relative z-10 block"
        onClick={() => setSelectedPhoto(photo)}
      >
        <div className="mb-3 w-full break-inside-avoid" key={photo?.id}>
          <img
            src={photo.url}
            className="block w-full rounded-md object-cover"
          />
        </div>
      </Link>

      {photo?.photos?.url && (
        <div className="absolute right-1 top-1 z-20">
          <SavePostBtn postId={photo?.id} />
        </div>
      )}
    </div>
  );
};

export default IAGalleryItem;
