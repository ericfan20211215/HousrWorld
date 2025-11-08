import FilterButtonList from "@/components/filter-button-list";
import SearchBar from "@/components/search-bar";
import TileGrid from "@/components/tile-grid";
import { Suspense } from "react";

export default async function DashboardPage(props: {
  searchParams?: Promise<{
    query?: string;
    page?: string;
  }>;
}) {
  const searchParams = await props.searchParams;
  const query = searchParams?.query || "";
  const currentPage = Number(searchParams?.page) || 1;
  return (
    <>
      <div className="min-h-screen w-full flex flex-col justify-center items-center bg-black pt-20">
        {/* Search bar and filter buttons*/}
        <div className="w-xl mb-20">
          <SearchBar />
          <FilterButtonList className="pt-4" />
        </div>
        {/* Your credits information*/}
        {/* Deals tiles list populated from database (switch between food/clothing?)*/}

        {/* map partners json to tile components*/}
        <div>
          <p className="text-white text-2xl font-bold mb-6">
            Spend your credits in Manchester
          </p>
          <Suspense key={query + currentPage}>
            <TileGrid query={query} currentPage={currentPage} />
          </Suspense>
        </div>

        {/*Footer with sponsorships and links*/}
      </div>
    </>
  );
}
