import React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/shared/ui/DropDown";
import sort from "@/shared/assets/sort.svg";
type Props = {};

export const Sort = (props: Props) => {
  return (
    <div className="flex justify-between items-center">
      <div className="flex items-center gap-1">
        <span className="text-[16px] text-500 text-text-secondary">29</span>
        <span className="text-[16px] text-500 text-text-secondary">
          товаров
        </span>
      </div>
      <div className="">
        <img src={sort} alt="" className="w-[16px] h-[16px]" />
        <DropdownMenu>
          <DropdownMenuTrigger>
            <span>123</span>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>GitHub</DropdownMenuItem>
            <DropdownMenuItem>Support</DropdownMenuItem>
            <DropdownMenuItem disabled>API</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
};
