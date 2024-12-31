import CompanyInfo from "@/features/settings/components/CompanyInfo";
import DepartmentInfo from "@/features/settings/components/DepartmentInfo";
import TeamInfo from "@/features/settings/components/TeamInfo";

export default function Company() {
  return (
    <>
      {/* Company Information */}
      <CompanyInfo />

      {/* Department Information */}
      <DepartmentInfo />

      {/* Team Information */}
      <TeamInfo />
    </>
  );
}