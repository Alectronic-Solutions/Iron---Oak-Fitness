export function SpecialtyBadges({ specialties }: { specialties: string[] }) {
  return <p className="mt-3 text-lg text-bone-muted">{specialties.join(", ")}</p>;
}
