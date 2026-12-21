import type { Role } from "../types";
import { balancerLabs } from "./balancer-labs";
import { buidlGuidl } from "./buidl-guidl";
import { hackForLa } from "./hack-for-la";
import { walletbeat } from "./walletbeat";

function newestFirst(a: Role, b: Role): number {
  if (a.start !== b.start) return b.start.localeCompare(a.start);
  if (a.end === b.end) return 0;
  if (a.end === null) return -1;
  if (b.end === null) return 1;
  return b.end.localeCompare(a.end);
}

export const roles: Role[] = [balancerLabs, buidlGuidl, hackForLa, walletbeat].sort(newestFirst);
