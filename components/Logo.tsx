import Image from "next/image";

// Brand logo (public/logo.png, 500×132). The artwork is dark on white, so it sits
// on a white badge to stay readable on the dark header and footer.
export default function Logo({ href, priority }: { href?: string; priority?: boolean }) {
  const img = (
    <Image
      src="/logo.png"
      alt="ABC Car Recovery Birmingham"
      width={500}
      height={132}
      sizes="190px"
      className="logo__img"
      preload={priority}
      loading={priority ? "eager" : undefined}
    />
  );
  return href ? (
    <a href={href} className="logo" aria-label="ABC Car Recovery Birmingham — home">{img}</a>
  ) : (
    <div className="logo">{img}</div>
  );
}
