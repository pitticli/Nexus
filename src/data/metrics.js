import {
  faDiagramProject,
  faTriangleExclamation
} from "@fortawesome/free-solid-svg-icons";

import { faCircleCheck as faCheckRegular } from "@fortawesome/free-regular-svg-icons";
import { faCircleCheck as faCheckSolid } from "@fortawesome/free-solid-svg-icons";

const metrics = [
  {
    id: 1,
    title: "Total Projects",
    value: 24,
    icon: faDiagramProject,
    change: "+12.5%",
    description: "vs last month"
  },
  {
    id: 2,
    title: "In Progress",
    value: 8,
    icon: faCheckRegular,
    change: "+5.2%",
    description: "vs last month"
  },
  {
    id: 3,
    title: "Completed",
    value: 12,
    icon: faCheckSolid,
    change: "+8.4%",
    description: "vs last month"
  },
  {
    id: 4,
    title: "Overdue",
    value: 4,
    icon: faTriangleExclamation,
    change: "-2.1%",
    description: "vs last month"
  }
];

export default metrics;
