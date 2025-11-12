import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface PricingCardProps {
  name: string;
  price: number;
  features: string[];
  recommended?: boolean;
  serviceTitle: string;
}

const PricingCard = ({ name, price, features, recommended, serviceTitle }: PricingCardProps) => {
  const whatsappNumber = "6283119226089";
  const message = `Halo, saya tertarik dengan layanan *${serviceTitle}* - Paket *${name}* (Rp ${price.toLocaleString("id-ID")})`;
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <Card className={`relative ${recommended ? "border-primary border-2 shadow-lg" : ""} hover:shadow-xl transition-all duration-300`}>
      {recommended && (
        <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary">
          Recommended
        </Badge>
      )}
      <CardHeader>
        <CardTitle className="text-xl">{name}</CardTitle>
        <div className="mt-4">
          <span className="text-4xl font-bold text-primary">
            Rp {price.toLocaleString("id-ID")}
          </span>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <ul className="space-y-3">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-2">
              <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              <span className="text-sm text-muted-foreground">{feature}</span>
            </li>
          ))}
        </ul>
        <Button 
          className="w-full mt-6" 
          size="lg"
          onClick={() => window.open(whatsappUrl, "_blank")}
        >
          Pesan via WhatsApp
        </Button>
      </CardContent>
    </Card>
  );
};

export default PricingCard;
