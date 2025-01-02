import 'next-auth';

type UserRole = 'admin' | 'hr' | 'employee';

declare module 'next-auth' {
  interface User {
    role: UserRole;
    id: string;
  }
  
  interface Session {
    user: User;
  }
} 