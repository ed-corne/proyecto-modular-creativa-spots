import IAGalleryItemDetails from "@/components/Gallery/IAGalleryItemDetails";

const SpotsByIdPage = ({ params }) => {
  const { id } = params;
  return (
    <div>
      <IAGalleryItemDetails photoId={id} />
    </div>
  );
};

export default SpotsByIdPage;
