import { Link } from "react-router-dom";
import tansanLogo from "@/assets/tansan-logo.png";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <img src={tansanLogo} alt="Tansan Digital Ads" className="h-12 w-12 rounded-full" />
          <span className="font-bold text-xl text-primary hidden sm:inline">Tansan Digital Ads</span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-6">
          <Link to="/" className="text-sm font-medium hover:text-primary transition-colors">
            Beranda
          </Link>
          <Link to="/#layanan" className="text-sm font-medium hover:text-primary transition-colors">
            Layanan
          </Link>
          <a 
            href={`https://wa.me/6283119226089?text=${encodeURIComponent("Halo, saya ingin bertanya tentang layanan Tansan Digital Ads")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium hover:text-primary transition-colors"
          >
            Kontak
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
