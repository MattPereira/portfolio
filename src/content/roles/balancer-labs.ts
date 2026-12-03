import type { Role } from "../types";

export const balancerLabs = {
  slug: "balancer-labs",
  title: "Software Engineer",
  employer: "Balancer Labs",
  logo: { src: "/content/roles/balancer-labs/logo.svg", alt: "Balancer Labs logo" },
  description:
    "Abstracted pool configuration into a multi-step UI, and shipped pool creation and liquidity operations in the SDK with unit and integration tests. Built a Scaffold-ETH starter kit for V3 pools and hooks (100+ stars), docs, and videos. Deepened monorepo CI coverage; reviewed ERC-4626 and rate provider contracts for vault compatibility.",
  start: "2024-06",
  end: "2026-04",
} satisfies Role;
