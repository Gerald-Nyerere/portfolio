import Navbar from "./Navbar";
import Footer from "./Footer";

const Layout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen w-full bg-[#07070c] text-white antialiased selection:bg-purple-500 selection:text-white relative overflow-x-clip">
      {/* Skip to main content for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-purple-600 focus:text-white focus:text-sm focus:font-semibold shadow-lg"
      >
        Skip to content
      </a>

      {/* Sticky Navbar Wrapper */}
      <header className="sticky top-0 z-40 w-full">
        <Navbar />
      </header>

      {/* Main Content */}
      <main id="main-content" className="flex-grow w-full relative z-10">
        {children}
      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full border-t border-white/10 bg-[#07070c]/80 backdrop-blur-md">
        <Footer />
      </footer>
    </div>
  );
};

export default Layout;