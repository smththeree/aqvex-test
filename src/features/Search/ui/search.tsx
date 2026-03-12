import search from "@/shared/assets/search.svg";
import { useSearchState } from "../model/use-search-state";

export const Search = () => {
  const { input, setInput } = useSearchState();
  return (
    <div className="relative max-w-[450px] w-full self-end">
      <img
        src={search}
        alt="Поиск"
        className="absolute left-4 top-[50%] translate-y-[-50%] w-[21px] h-[21px]"
        loading="lazy"
      />
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        type="text"
        name="search"
        id="search"
        placeholder="Поиск"
        className="my-2 lg:m-0 bg-secondary border-2 border-transparent rounded-xl px-[52px] py-[12px] max-w-[450px] w-full text-[18px] max-h-[44px] focus:outline-none active:outline-none focus:border-2 active:border-2"
      />
    </div>
  );
};
