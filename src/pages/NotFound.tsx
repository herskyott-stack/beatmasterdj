import { Link, useLocation } from "@/lib/router-compat";
import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-5 max-w-2xl pt-32 pb-20">
        <p className="eyebrow mb-3">Page not found</p>
        <h1 className="text-4xl md:text-5xl">This page isn't on the setlist.</h1>
        <p className="mt-4">The link may be old. Here's where couples usually head next:</p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <Button variant="hero" size="lg" asChild>
            <Link to="/">Home</Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link to="/#packages">Packages &amp; prices</Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link to="/contact">Contact Jake</Link>
          </Button>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
