import IAGalleryItemDetails from "@/components/Gallery/IAGalleryItemDetails";
import Modal from "@/components/ui/Modal";

const SpotsByIdPage = ({ params }) => {
  const { id } = params;
  return (
    <Modal>
      <IAGalleryItemDetails photoId={id} />
    </Modal>
  );
};

export default SpotsByIdPage;
