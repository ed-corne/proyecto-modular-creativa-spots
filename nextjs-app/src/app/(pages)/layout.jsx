import SideNav from "@/components/navigation/SideNav";
import { ImageSearchProvider } from "@/context/ImageSearchContext";

function PagesLayout({ children, modal }) {
  return (
    <ImageSearchProvider>
      <div className="flex h-screen flex-col md:flex-row">
        <div className="md:block md:w-56">
          <SideNav />
        </div>
        <div className="flex-grow overflow-auto">{children}</div>
        <div>{modal}</div>
      </div>
    </ImageSearchProvider>
  );
}

export default PagesLayout;
