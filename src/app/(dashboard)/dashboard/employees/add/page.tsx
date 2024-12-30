import { AddEmployeeForm } from "@/features/auth/components/add-employee-form";

export default function AddEmployeePage() {
  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-8">Add New Employee</h1>
      <AddEmployeeForm />
    </div>
  );
}
