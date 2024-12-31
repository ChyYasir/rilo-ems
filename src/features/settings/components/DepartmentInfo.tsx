import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button";
import EditIcon from '@mui/icons-material/Edit';

export default function DepartmentInfo() {
  return (
    <>
      <div className="flex items-center justify-between w-full p-4 bg-white border-b border-gray-200">
        {/* Personal Information */}
        <div className="text-lg font-semibold">Department</div>
      </div>

      {/* Total Departments and Add Button */}
      <div className="flex items-center justify-between w-full p-4 bg-white border-b border-gray-200">
        <div className="text-sm font-semibold">Total Departments: 5</div>
        <Button className="bg-primary text-white flex items-center space-x-2">
          <span>Add</span>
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

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px] font-bold px-4">Name</TableHead>
            <TableHead className="font-bold">ID</TableHead>
            <TableHead className="font-bold">No.of Teams</TableHead>
            <TableHead className="font-bold">No.of Employees</TableHead>
            <TableHead className="font-bold">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell className="font-medium px-4">Design</TableCell>
            <TableCell>23</TableCell>
            <TableCell>Credit Card</TableCell>
            <TableCell className="text-right">2</TableCell>
            <TableCell className="text-right"><EditIcon /></TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium px-4">Design</TableCell>
            <TableCell>23</TableCell>
            <TableCell>Credit Card</TableCell>
            <TableCell className="text-right ">2</TableCell>
            <TableCell className="text-right"><EditIcon /></TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </>
  );
}