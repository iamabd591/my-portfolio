import NavLinks from "@/components/common/NavBar/NavLinks";
import ThemeToggle from "@/components/common/ThemeToggle";

const NavBar = () => {
  return (
    <nav className="sticky top-0 z-50 w-full px-4 sm:px-6 pt-5 pb-3 sm:pt-6 sm:pb-4">
      <div className="relative flex min-h-11 items-center justify-end">
        <div
          className="absolute top-1/2 left-1/2 hidden w-max max-w-[calc(100vw-6.5rem)] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-nav-border bg-nav px-3 py-2 shadow-nav backdrop-blur-xl md:flex lg:px-6"
        >
          <NavLinks variant="pill" />
        </div>

        <div className="relative z-60 flex shrink-0 items-center gap-3">
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
