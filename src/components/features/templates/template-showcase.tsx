import GridMotion from "@/components/shared/grid-motion";

const items = [
  "https://pyr1afi6kl.ufs.sh/f/j2e7NzBLrsK3GvaWY6juHxPckAmn5DJTg0zSyNbjfEq7Ka9p",
  "https://pyr1afi6kl.ufs.sh/f/8530ed8b-fc55-45d2-a193-95d01be43248-3dp7g3.webp",
  "https://pyr1afi6kl.ufs.sh/f/j2e7NzBLrsK3rssYw1VUS8mT2lCd9tgqhIBw4aL36puvcRkz",
  "https://pyr1afi6kl.ufs.sh/f/j2e7NzBLrsK3SagRLqbJf8AuO6mHWpwzQ3rtU9aSGnCMVXvT",
  "https://pyr1afi6kl.ufs.sh/f/j2e7NzBLrsK3UTJ4VlCN3ADchZLyOYVjis1ECMbwJnfaKzPI",
];

export default function GridTemplateShowcase() {
  return (
    <div className="absolute top-0 left-0 z-0 h-full w-full overflow-hidden">
      <GridMotion
        items={items}
        rows={4}
        aspectRatio={1.33}
        gap={16}
        radius={14}
        angle={-12}
        tilt={0}
        speed={10}
        direction="alternate"
        parallax={0}
        spotlight={0.4}
        dim={0.1}
        fade={0}
        grayscale={false}
      />
    </div>
  );
}
