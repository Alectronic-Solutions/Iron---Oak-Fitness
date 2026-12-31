export function CertificationList({ certifications }: { certifications: string[] }) {
  return (
    <ul className="mt-3 space-y-2 text-lg text-bone-muted">
      {certifications.map((c) => (
        <li key={c}>{c}</li>
      ))}
    </ul>
  );
}
