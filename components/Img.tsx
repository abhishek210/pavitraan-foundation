/* eslint-disable @next/next/no-img-element */
/** Plain <img> for images whose URLs come from the database (any host) */
export default function Img({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return <img src={src} alt={alt} loading="lazy" decoding="async" className={className} />;
}
