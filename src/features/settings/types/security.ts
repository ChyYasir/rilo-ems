export interface SecuritySettings {
  twoFactorEnabled: boolean;
  lastPasswordChange: Date;
  lastLoginAttempt: Date;
  failedLoginAttempts: number;
  accountLocked: boolean;
}

export interface SecurityResponse {
  success: boolean;
  message?: string;
  data?: SecuritySettings;
}

export interface PasswordChangeRequest {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface PasswordChangeResponse {
  success: boolean;
  message: string;
} 