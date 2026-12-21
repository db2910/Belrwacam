import { Photo } from "@/components/ui/photo";
import type { Service } from "@/data/services";

export function ServiceGrid({ items }: { items: Service[] }) {
  return (
    <ul className="service-grid">
      {items.map((service) => (
        <li className="service-card" key={service.id}>
          <Photo photo={service.image} sizes="(min-width: 64rem) 25vw, (min-width: 36rem) 50vw, 100vw" />
          <div className="service-content">
            <h3>{service.name}</h3>
            <p>{service.description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
