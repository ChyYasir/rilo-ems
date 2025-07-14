// Company Types
export interface CompanyInfo {
  name: string;
  address: string;
  phone: string;
  email: string;
  website?: string;
  taxId: string;
  description?: string;
  totalDepartments: number;
  totalTeams: number;
}

export interface SerializedDepartment {
  _id: string;
  name: string;
  departmentId: string;
  numberOfTeams: number;
  numberOfEmployees: number;
}

export interface SerializedTeam {
  _id: string;
  name: string;
  teamId: string;
  departmentId: string;
  numberOfEmployees: number;
}

export interface DeleteDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  itemType: "department" | "team";
  itemName: string;
}

export interface DeleteDialogState {
  isOpen: boolean;
  itemType: "department" | "team";
  itemId: string;
  itemName: string;
}

// Notification Types
export interface NotificationSetting {
  id: string;
  title: string;
  description: string;
  emailEnabled: boolean;
  pushEnabled: boolean;
} 