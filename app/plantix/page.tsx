import type { Metadata } from "next";
import PlantixProject from "../components/PlantixProject";

export const metadata: Metadata = {
  title: "Plantix — Community Plant Care App | Kaung Htike San",
  description: "A Plantix case study about turning plant care information into simple, actionable daily routines.",
};

export default function PlantixPage() {
  return <PlantixProject />;
}
