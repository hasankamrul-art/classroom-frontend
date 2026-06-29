import { ResourceProps } from "@refinedev/core";
import { BookOpen, Home } from "lucide-react";

export const resources: ResourceProps[] = [
  {
    name: "dashboard",
    list: "/",
    meta: {
      label: "Home",
      icon: <Home size={18} />,
    },
  },
  {
    name: "subjects",
    list: "/subjects",
    create: "/subjects/create",
    meta: {
      label: "Subjects",
      icon: <BookOpen size={18} />,
    },
  },
];