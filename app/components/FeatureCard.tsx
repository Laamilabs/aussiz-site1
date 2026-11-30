import Link from "next/link";

export default function FeatureCard({ icon, title, description, href }: { icon: string; title: string; description: string; href: string }) {
  return <Link href={href} className="block rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
    <span aria-hidden="true" className="text-3xl">{icon}</span>
    <h3 className="mt-4 text-lg font-semibold text-baltic-blue">{title}</h3>
    <p className="mt-2 text-sm leading-6 text-gray-600">{description}</p>
    <span className="mt-4 inline-block text-sm font-semibold text-harvest-orange">Learn more →</span>
  </Link>;
}
