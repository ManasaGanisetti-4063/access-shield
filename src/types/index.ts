export interface TileCounts {
  TotalUsers: number;
  DormantUsers: number;
  LockedUsers: number;
  Expired: number;
  Critical: number;
}

export interface UserSecurityRow {
  UserId: string;
  UserName: string;
  UserType: string;
  LastLogOn: string;
  TotalRoles: number;
  CriticalRoles: number;
  Risk: string;
  Status: string;
}
