import { Location } from "@/types/Location";
import { LocationCard } from "@/components/features/locations/LocationCard";

interface LocationsGridProps {
  locations: Location[];
  selectedLocationId?: number;
  onSelectLocation: (location: Location) => void;
}

export function LocationsGrid({
  locations,
  selectedLocationId,
  onSelectLocation,
}: LocationsGridProps) {
  return (
    <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-5 gap-4">
      {locations.map((location) => (
        <LocationCard
          key={location.id}
          location={location}
          isSelected={location.id === selectedLocationId}
          onSelect={onSelectLocation}
        />
      ))}
    </ul>
  );
}