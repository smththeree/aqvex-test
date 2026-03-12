import React from "react";

import search from "@/shared/assets/search.svg";
type Props = {};

export const Search = (props: Props) => {
  return (
    <div className="relative max-w-[450px] w-full self-end">
      <img
        src={search}
        alt=""
        className="absolute left-4 top-[50%] translate-y-[-50%] w-[21px] h-[21px]"
      />
      <input
        type="text"
        placeholder="Поиск"
        className="bg-secondary border-2 border-transparent border-radius-[12px] px-[52px] py-[12px] max-w-[450px] w-full text-[18px] max-h-[44px] focus:outline-none active:outline-none focus:border-2 active:border-2"
      />
    </div>
  );
};
