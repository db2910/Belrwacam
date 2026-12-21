import { Photo } from "@/components/ui/photo";
import { ActionLink } from "@/components/ui/action-link";
import { Reveal } from "@/components/ui/reveal";
import type { Service } from "@/data/services";

export function ServiceGrid({ items }: { items: Service[] }) {
  return (
    <ul className="service-grid">
      {items.map((service, index) => (
        <Reveal as="li" className="service-card" key={service.id} delay={(index % 4) * 0.065}>
          <Photo photo={service.image} sizes="(min-width: 64rem) 25vw, (min-width: 36rem) 50vw, 100vw" />
          <div className="service-content">
            <h3>{service.name}</h3>
            <p>{service.description}</p>
            <ActionLink href={`/services#${service.id}`} variant="text" label={`Learn more about ${service.name.toLowerCase()}`}>Learn more</ActionLink>
          </div>
        </Reveal>
      ))}
    </ul>
  );
}
