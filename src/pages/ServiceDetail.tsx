import { useParams, Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PricingCard from "@/components/PricingCard";
import { services } from "@/data/services";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const ServiceDetail = () => {
  const { serviceId } = useParams();
  const service = services.find((s) => s.id === serviceId);

  if (!service) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Layanan Tidak Ditemukan</h1>
            <Link to="/">
              <Button>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Kembali ke Beranda
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Service Header */}
        <section className="py-12 bg-gradient-to-b from-secondary to-background border-b">
          <div className="container">
            <Link to="/">
              <Button variant="ghost" className="mb-6">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Kembali
              </Button>
            </Link>
            
            <div className="flex items-start gap-6 max-w-4xl">
              <div className="text-6xl">{service.icon}</div>
              <div>
                <h1 className="text-4xl font-bold text-foreground mb-4">
                  {service.title}
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {service.fullDescription}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="py-16">
          <div className="container">
            <h2 className="text-3xl font-bold text-center mb-4 text-foreground">
              Pilih Paket yang Sesuai
            </h2>
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
              Pilih paket yang paling sesuai dengan kebutuhan Anda. Semua paket sudah termasuk konsultasi dan support.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {service.pricingTiers.map((tier, index) => (
                <PricingCard
                  key={index}
                  name={tier.name}
                  price={tier.price}
                  features={tier.features}
                  recommended={tier.recommended}
                  serviceTitle={service.title}
                />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-secondary">
          <div className="container">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold mb-4 text-foreground">
                Masih Ada Pertanyaan?
              </h2>
              <p className="text-muted-foreground mb-8">
                Tim kami siap membantu Anda memilih paket yang paling sesuai dengan kebutuhan bisnis Anda.
              </p>
              <Button 
                size="lg"
                onClick={() => window.open(`https://wa.me/6283119226089?text=${encodeURIComponent("Halo, saya ingin konsultasi tentang " + service.title)}`, "_blank")}
              >
                Hubungi Kami via WhatsApp
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ServiceDetail;
