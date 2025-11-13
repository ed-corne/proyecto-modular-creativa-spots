import SearchInput from "@/components/search/SearchInput";
import GlassAdCard from "@/components/spots/GlassAdCard";
import CustomTitle from "@/components/ui/CustomTitle";

function SearchPage() {
  return (
    <div className="mx-3 mb-3 lg:mx-auto ">
      <GlassAdCard />
      <hr className=" mb-6 border-gray-600" />
      <CustomTitle>Buscar contenido</CustomTitle>
      <SearchInput />
    </div>
  );
}

export default SearchPage;
