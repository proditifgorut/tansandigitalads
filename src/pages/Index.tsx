import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServiceCard from "@/components/ServiceCard";
import { services } from "@/data/services";
import tansanLogo from "@/assets/tansan-logo.png";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-b from-secondary to-background">
          <div className="container">
            <div className="flex flex-col items-center text-center gap-6 max-w-3xl mx-auto">
              <img 
                src={tansanLogo} 
                alt="Tansan Digital Ads Logo" 
                className="w-32 h-32 rounded-full shadow-lg"
              />
              <h1 className="text-4xl md:text-5xl font-bold text-foreground">
                Tansan Digital Ads
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Solusi Digital Marketing & Layanan Akademik Profesional untuk Kesuksesan Anda
              </p>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="layanan" className="py-16">
          <div className="container">
            <h2 className="text-3xl font-bold text-center mb-12 text-foreground">
              Layanan Kami
            </h2>
            <div className="flex flex-col gap-6 max-w-2xl mx-auto">
              {services.map((service) => (
                <ServiceCard
                  key={service.id}
                  id={service.id}
                  title={service.title}
                  icon={service.icon}
                  description={service.description}
                />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
