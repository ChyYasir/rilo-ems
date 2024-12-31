import { Button } from "@/components/ui/button";

export default function EmployeeInfo() {
  return (
    <>
      <div className="flex items-center justify-between w-full p-4 bg-white border-b border-gray-200">
        {/* Personal Information */}
        <div className="text-lg font-semibold">Employee Information</div>

        {/* Edit with Icon */}
        <Button className="bg-primary text-white flex items-center space-x-2">
          <span>Edit</span>
          <svg
            className="w-4 h-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 4v16m8-8H4"
            />
          </svg>
        </Button>
      </div>
      <div className="border border-gray-300 rounded-lg p-4">
        <div className="flex justify-between">
          <span className="text-md font-semibold text-gray-600">Employee ID</span>
          <span className="text-md text-gray-800">John Doe</span>
        </div>
        <div className="flex justify-between">
          <span className="text-md font-semibold text-gray-600">Job Title</span>
          <span className="text-md text-gray-800">john.doe@example.com</span>
        </div>
        <div className="flex justify-between">
          <span className="text-md font-semibold text-gray-600">Date of Joining</span>
          <span className="text-md text-gray-800">+1 (123) 456-7890</span>
        </div>
        <div className="flex justify-between">
          <span className="text-md font-semibold text-gray-600">Salary</span>
          <span className="text-md text-gray-800">123 Main St, City, Country</span>
        </div>
        <div className="flex justify-between">
          <span className="text-md font-semibold text-gray-600">Department</span>
          <span className="text-md text-gray-800">January 1, 1990</span>
        </div>
        <div className="flex justify-between">
          <span className="text-md font-semibold text-gray-600">Employment Status</span>
          <span className="text-md text-gray-800">O+</span>
        </div>
        <div className="flex justify-between">
          <span className="text-md font-semibold text-gray-600">Reporting Manager</span>
          <span className="text-md text-gray-800">ID123456789</span>
        </div>
      </div>
    </>
  );
}