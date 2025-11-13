import IAGalleryItem from "./IAGalleryItem";
const IAGallery = ({ images }) => {
  //console.log(images);
  return (
    <div className="m-3 columns-2 gap-3 md:columns-3 lg:col-span-4">
      {images.map((photo, key) => (
        <IAGalleryItem photo={photo} key={key} />
      ))}
    </div>
  );
};

export default IAGallery;
