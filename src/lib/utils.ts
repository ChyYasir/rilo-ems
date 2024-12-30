import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { customAlphabet } from "nanoid";
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
export async function generateUniqueEmployeeId(User: any): Promise<string> {
  const generateId = customAlphabet("0123456789", 6);
  let isUnique = false;
  let employeeId;

  while (!isUnique) {
    employeeId = generateId();

    if (employeeId.startsWith("0")) {
      continue;
    }
    // Check if this ID already exists
    const existingUser = await User.findOne({ employeeId });
    if (!existingUser) {
      isUnique = true;
    }
  }

  return employeeId;
}
