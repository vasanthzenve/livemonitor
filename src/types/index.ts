export type Role = "ADMIN" | "MANAGER" | "HR" | "EMPLOYEE";

export interface AuthUser {
  userId: number;
  fullName: string;
  role: Role;
  accessToken: string;
}

export interface DashboardSummary {
  totalUsers: number;
  onlineUsers: number;
  activeUsersToday: number;
  topDomains: { domain: string; totalSeconds: number }[];
}

export interface LiveUserStatus {
  userId: number;
  userName: string;
  currentWebsite: string;
  currentUrl: string;
  durationSeconds: number;
  lastSeen: string;
  browser: string;
  operatingSystem: string;
  status: "ONLINE" | "IDLE" | "OFFLINE";
}

export interface WebsiteActivityRow {
  id: number;
  websiteTitle: string;
  websiteUrl: string;
  domain: string;
  timeOpened: string;
  timeClosed: string | null;
  durationSeconds: number;
}

export interface AppUser {
  id: number;
  fullName: string;
  email: string;
  role: Role;
  active: boolean;
}

export interface CreateUserRequest {
  fullName: string;
  email: string;
  password: string;
  role: Role;
}

export interface CreateUserResponse {
  userId: number;
  fullName: string;
  email: string;
  role: Role;
  trackingToken: string;
  trackingTokenExpiresAt: string;
}
