export interface User {
  name: string;
  email: string;
  role: "ADMIN" | "USER";
}

export interface Task {
  id: number;
  title: string;
  description: string;
  status: "TODO" | "IN_PROGRESS" | "DONE";
  assignedTo?: User;
  createdBy?: User;
  createdAt: string;
}

export interface AuthResponse {
  token: string;
  role: string;
  name: string;
}
