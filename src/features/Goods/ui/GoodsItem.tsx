import type { Product } from "@/shared/types";
import img from "@/shared/assets/product.webp";
import verif from "@/shared/assets/verif.svg";
import discount from "@/shared/assets/sale.svg";
import care from "@/shared/assets/care.svg";
import { Select } from "@/shared/ui";
import {
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/Select";
import Button from "@/shared/ui/Button";
type Props = {
  product: Product;
};

export const GoodsItem = ({ product }: Props) => {
  const {
    name,

    price,
    old_price,
    discount_percent,
    currency,
    rating,
    reviews_count,
    in_stock,
    category,
    volumes,
    selected_volume_id,
  } = product;

  return (
    <article className="rounded-lg  flex flex-col w-full justify-between gap-2 h-full">
      <img
        src={img}
        alt={name}
        loading="lazy"
        className=" object-contain rounded-md w-[347px] [@media(max-width:500px)]:w-full"
      />

      <div className="flex items-center gap-2 ">
        {discount_percent && old_price && (
          <>
            <span className="line-through decoration-red-500 text-text-secondary text-[22px] font-medium">
              {old_price}
            </span>
            <span
              className="text-price font-bold text-[22px]"
              style={{
                background: "linear-gradient(90deg, #003181 0%, #2288ed 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {price} {currency}
            </span>
            <div className="flex relative ml-2">
              <img
                src={discount}
                loading="lazy"
                alt="discount"
                className="absolute left-[-8px] top-[50%] -translate-y-1/2 h-[18px]"
              />
              <span className="flex items-center align-middle font-medium bg-discount text-white text-sm px-1 rounded-tr rounded-br h-[18px] ">
                {discount_percent}%
              </span>
            </div>
          </>
        )}
      </div>

      <h3 className="font-medium text-lg leading-[1.2]">{name}</h3>

      <div className="flex items-center gap-1  text-[#43A0FD] text-sm">
        {"★".repeat(Math.round(rating))}
        {"☆".repeat(5 - Math.round(rating))}
        <span className="text-text ml-1 text-xs underline decoration-[#CFD8DC]">
          {reviews_count}
        </span>
      </div>

      <div className="flex items-center gap-2 text-sm">
        {in_stock ? (
          <div className="flex gap-2">
            <img src={verif} alt="in stock" loading="lazy" />
            <span className="font-medium">В наличии</span>
          </div>
        ) : (
          <span className="text-discount">Нет в наличии</span>
        )}
        {category && (
          <div className="flex gap-3">
            <img src={care} alt="category" loading="lazy" />
            <span className="text-gray-400">{category}</span>
          </div>
        )}
      </div>

      <div className="flex gap-2 items-center flex-wrap">
        <Select defaultValue={selected_volume_id}>
          <SelectTrigger isHighlighted>
            <SelectValue />
          </SelectTrigger>
          <SelectContent position="popper">
            <SelectGroup>
              {volumes.map((v) => (
                <SelectItem value={v.id} key={v.id} disabled={!v.in_stock}>
                  {v.label} {!v.in_stock && "(нет в наличии)"}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>

        <Button disabled={!in_stock} className="">
          В корзину
        </Button>
      </div>
    </article>
  );
};
