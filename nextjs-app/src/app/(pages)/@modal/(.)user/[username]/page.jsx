import Modal from "@/components/ui/Modal";
import UserCard from "@/components/user/UserCard";

const UserPage = ({ params }) => {
  const { username } = params;
  return (
    <div>
      <Modal>
        <UserCard userId={username} isLogedUser={false} />
      </Modal>
    </div>
  );
};

export default UserPage;
