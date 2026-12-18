import { Check, Star } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useCart } from "@/contexts/CartContext";
import { useNavigate } from "@/lib/router-compat";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PromoSection from "@/components/PromoSection";
import SectionHeader from "@/components/SectionHeader";
import { packageData, type Package } from "@/lib/bookingCatalog";

// Package images
import weddingPackageImg from "@/assets/real/weddings/wedding-reception-tablesetting.jpg";
import corporatePackageImg from "@/assets/corporate/desert-oasis-3.jpg";
import schoolPackageImg from "@/assets/packages/school-package.jpg";
import privatePackageImg from "@/assets/packages/private-package.jpg";
import edmPackageImg from "@/assets/real/club-2.jpg";
import karaokePackageImg from "@/assets/gear/denon-mcx8000.jpg";
import avPackageImg from "@/assets/gear/dmx-console.jpg";

// Category images map
export const categoryImages: Record<string, string> = {
  weddings: weddingPackageImg,
  corporate: corporatePackageImg,
  schools: schoolPackageImg,
  private: privatePackageImg,
  edm: edmPackageImg,
  karaoke: karaokePackageImg,
  av: avPackageImg,
};

export type { Package };
export { packageData };

const BookingPage = () => {
  const { addItem } = useCart();
  const navigate = useNavigate();

  const handleSelectPackage = (category: string, pkg: Package) => {
    const id = `${category}-${pkg.name}`.toLowerCase().replace(/\s/g, "-");
    addItem({
      id,
      type: "package",
      category: category.charAt(0).toUpperCase() + category.slice(1),
      name: pkg.name,
      price: pkg.priceNum,
      description: pkg.description,
      features: pkg.features,
    });
    navigate("/checkout");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 md:pt-32 pb-20">
        {/* Header */}
        <div className="container mx-auto px-4">
          <div className="text-center mb-14 md:mb-20">
            <SectionHeader
              eyebrow="Booking"
              title="Book your event"
              sub="Select a package to begin your booking. Add-ons can be added during checkout."
            />
          </div>

          {/* Package Tabs */}
          <Tabs defaultValue="weddings" className="max-w-6xl mx-auto">
            <TabsList className="flex flex-wrap justify-center gap-2 mb-12 bg-transparent h-auto p-0">
              {Object.keys(packageData).map((category) => (
                <TabsTrigger
                  key={category}
                  value={category}
                  className="uppercase tracking-wider px-6 py-3 rounded-full border border-border bg-card/50 backdrop-blur-xs text-sm font-semibold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:border-transparent transition-all duration-300"
                >
                  {category}
                </TabsTrigger>
              ))}
            </TabsList>

            {Object.entries(packageData).map(([category, packages]) => (
              <TabsContent key={category} value={category} className="mt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
                  {packages.map((pkg) => (
                    <Card
                      key={pkg.name}
                      variant={pkg.featured ? "featured" : "glass"}
                      className={`relative transition-all duration-300 hover:border-primary/40 hover:-translate-y-1 ${
                        pkg.featured ? "lg:-mt-4 lg:mb-4" : ""
                      }`}
                    >
                      {pkg.featured && (
                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap px-4 py-1 bg-primary rounded-full z-10">
                          <div className="flex items-center gap-1">
                            <Star className="w-3 h-3 fill-current text-primary-foreground" />
                            <span className="text-xs font-semibold uppercase tracking-wider text-primary-foreground">Most Popular</span>
                          </div>
                        </div>
                      )}
                      <CardHeader className="text-center pb-4 relative z-10">
                        <CardTitle className="text-xl">{pkg.name}</CardTitle>
                        <CardDescription>{pkg.description}</CardDescription>
                        <div className="mt-4">
                          <span className="font-display text-4xl font-bold text-foreground">
                            {pkg.price}
                          </span>
                          <span className="ml-2 text-sm text-muted-foreground">+ 13% HST</span>
                        </div>
                      </CardHeader>
                      <CardContent className="pb-6 relative z-10">
                        <ul className="space-y-3">
                          {pkg.features.map((feature) => (
                            <li key={feature} className="flex items-start gap-3">
                              <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                              <span className="text-sm text-muted-foreground">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                      <CardFooter className="relative z-10">
                        <Button
                          variant={pkg.featured ? "hero" : "outline"}
                          className="w-full"
                          onClick={() => handleSelectPackage(category, pkg)}
                        >
                          Select Package
                        </Button>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
        <PromoSection />
      </main>
      <Footer />
    </div>
  );
};

export default BookingPage;
