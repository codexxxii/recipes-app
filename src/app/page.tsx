import SearchBar from "@/components/ui/search-bar";

export default function HomePage() {
  return (
    <div className="w-full min-h-[calc(100vh-72px)] flex flex-col justify-center items-center gap-5">
      <div className="text-center space-y-2.5">
        <p className="text-6xl font-semibold tracking-tighter">
          What are you cooking today?
        </p>
        <p className="text-zinc-500">
          Discover new recipes, explore fresh ideas, and find your next favorite
          meal
        </p>
      </div>
      <SearchBar />
    </div>
  );
}
