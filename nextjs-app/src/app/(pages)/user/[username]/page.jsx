import UserCard from "@/components/user/UserCard";

const UserPage = ({ params }) => {
  const { username } = params;
  return (
    <div>
      <UserCard userId={username} isLogedUser={false} />
    </div>
  );
};

export default UserPage;
