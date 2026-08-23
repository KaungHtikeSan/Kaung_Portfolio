import type { Metadata } from "next";
import BreezeProject from "../components/BreezeProject";

export const metadata: Metadata = { title: "Breeze - Live More | Kaung Htike San", description: "A Breeze case study about designing a simpler way to join local events." };

export default function BreezePage() { return <BreezeProject />; }
