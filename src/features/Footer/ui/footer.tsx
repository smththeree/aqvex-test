import footerLogo1 from "@/shared/assets/footerLogo.webp";
import footerLogo2 from "@/shared/assets/footerLogo2.webp";
import footerLogo3 from "@/shared/assets/footerLogo3.webp";
import footerLogo4 from "@/shared/assets/footerLogo4.webp";
import footerLogo5 from "@/shared/assets/footerLogo5.webp";
import footerLogo6 from "@/shared/assets/footerLogo6.webp";

export const Footer = () => {
  return (
    <footer className="flex justify-between items-center py-[20px] flex-col lg:flex-row gap-5">
      <div className="flex gap-[15px] items-center lg:flex-row flex-col">
        <div className="flex gap-2">
          <img src={footerLogo1} alt="logo1" loading="lazy" />
          <div className="bg-[#F1F2F4] px-[10px] py-[6px] rounded-[12px] min-w-[38px] flex items-center justify-center">
            <img
              src={footerLogo2}
              alt="logo2"
              className="w-full"
              loading="lazy"
            />
          </div>
        </div>
        <span className="text-text-secondary text-sm">
          AQVEX © 2026 | Все права защищены
        </span>
      </div>

      <div className="flex lg:gap-[22px]">
        <img src={footerLogo3} alt="logo3" loading="lazy" />
        <img src={footerLogo4} alt="logo4" loading="lazy" />
        <img src={footerLogo5} alt="logo5" loading="lazy" />
        <img src={footerLogo6} alt="logo6" loading="lazy" />
      </div>
    </footer>
  );
};
