import { Button } from "@/components/ui/button";

export default function PersonalInfo() {
  return (
    <>
      <div className="flex items-center justify-between w-full p-4 bg-white border-b border-gray-200">
        {/* Personal Information */}
        <div className="text-lg font-semibold">Personal Information</div>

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
        <div className="flex justify-between items-center mb-4">
          <span className="text-md font-semibold text-gray-600">Profile</span>
          <img
            className="w-16 h-16 rounded-full"
            src="https://example.com/avatar.jpg"
            alt="Avatar"
          />
        </div>
        <div className="flex justify-between">
          <span className="text-md font-semibold text-gray-600">Name</span>
          <span className="text-md text-gray-800">John Doe</span>
        </div>
        <div className="flex justify-between">
          <span className="text-md font-semibold text-gray-600">Email</span>
          <span className="text-md text-gray-800">john.doe@example.com</span>
        </div>
        <div className="flex justify-between">
          <span className="text-md font-semibold text-gray-600">Emergency Contact</span>
          <span className="text-md text-gray-800">+1 (123) 456-7890</span>
        </div>
        <div className="flex justify-between">
          <span className="text-md font-semibold text-gray-600">Present Address</span>
          <span className="text-md text-gray-800">123 Main St, City, Country</span>
        </div>
        <div className="flex justify-between">
          <span className="text-md font-semibold text-gray-600">DOB</span>
          <span className="text-md text-gray-800">January 1, 1990</span>
        </div>
        <div className="flex justify-between">
          <span className="text-md font-semibold text-gray-600">Blood Group</span>
          <span className="text-md text-gray-800">O+</span>
        </div>
        <div className="flex justify-between">
          <span className="text-md font-semibold text-gray-600">ID</span>
          <span className="text-md text-gray-800">ID123456789</span>
        </div>
        <div className="flex justify-between">
          <span className="text-md font-semibold text-gray-600">Phone</span>
          <span className="text-md text-gray-800">+1 (555) 123-4567</span>
        </div>
        <div className="flex justify-between">
          <span className="text-md font-semibold text-gray-600">Permanent Address</span>
          <span className="text-md text-gray-800">456 Permanent Rd, City, Country</span>
        </div>
        <div className="flex justify-between">
          <span className="text-md font-semibold text-gray-600">Gender</span>
          <span className="text-md text-gray-800">Male</span>
        </div>
      </div>
    </>
  );
}