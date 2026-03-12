import Logo from "@/shared/assets/logo.webp";

export const Header = () => {
  return (
    <header className="py-2 sm:py-2.5 md:py-3.5 lg:py-7.75">
      <div className="flex justify-between items-center">
        <img
          src={Logo}
          alt="Aqvex logo"
          className="max-w-46.75 h-auto"
          loading="lazy"
        />
      </div>
    </header>
  );
};
