import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronRight } from "lucide-react";

interface ServiceCardProps {
  id: string;
  title: string;
  icon: string;
  description: string;
}

const ServiceCard = ({ id, title, icon, description }: ServiceCardProps) => {
  return (
    <Link to={`/layanan/${id}`}>
      <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 hover:border-primary cursor-pointer h-full">
        <CardContent className="p-6 flex items-start gap-4">
          <div className="text-4xl flex-shrink-0">{icon}</div>
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-lg mb-2 text-foreground group-hover:text-primary transition-colors">
              {title}
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {description}
            </p>
          </div>
          <ChevronRight className="flex-shrink-0 text-muted-foreground group-hover:text-primary transition-colors" />
        </CardContent>
      </Card>
    </Link>
  );
};

export default ServiceCard;
