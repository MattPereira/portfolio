import type { Project } from "../types";
import { openCaddie } from "./open-caddie";
import { scaffoldBalancerV3 } from "./scaffold-balancer-v3";

export const projects: Project[] = [openCaddie, scaffoldBalancerV3];
