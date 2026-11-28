import type { Metadata } from "next";
import { Desk } from "@/components/Desk";

export const metadata: Metadata = { title: "Plan a sprint · Unclaimed" };

export default function SprintPage() {
  return <Desk />;
}
