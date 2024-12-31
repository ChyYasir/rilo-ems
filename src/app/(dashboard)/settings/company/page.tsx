import PersonalInfo from "@/features/settings/components/PersonalInfo";
import EmployeeInfo from "@/features/settings/components/EmployeeInfo";
import PaymentInfo from "@/features/settings/components/PaymentInfo";

export default function Company() {
  return (
    <>
      <PersonalInfo />

      {/*  Employee Information */}
      <EmployeeInfo />

      {/*  Payment Information */}
      <PaymentInfo />
    </>
  );
}