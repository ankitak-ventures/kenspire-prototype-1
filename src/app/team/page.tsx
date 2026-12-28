import type { Metadata } from "next";
import "@/components/team/team.css";
import TeamTitleBand from "@/components/team/TeamTitleBand";
import TeamDirectors from "@/components/team/TeamDirectors";
import TeamConsultants from "@/components/team/TeamConsultants";

export const metadata: Metadata = {
  title: "Our Team — Kenspire Advisors",
  description:
    "Meet the directors, principal consultants, and specialists at Kenspire Advisors.",
};

export default function TeamPage() {
  return (
    <div className="tp-page">
      <TeamTitleBand />
      <TeamDirectors />
      <TeamConsultants />
    </div>
  );
}
