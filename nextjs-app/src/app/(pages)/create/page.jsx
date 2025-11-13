import CreatePostWizard from "@/components/post/wizard/CreatePostWizard";
import CustomTitle from "@/components/ui/CustomTitle";

const CreatePage = () => {
  return (
    <div className="mx-3 max-w-3xl lg:mx-auto ">
      <CustomTitle> Publicar Spot</CustomTitle>
      <CreatePostWizard />
    </div>
  );
};

export default CreatePage;
