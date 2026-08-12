import { TileCounts, UserSecurityRow } from "../types";

const BASE = "/sap/opu/odata/sap/ZTECNICS_ACCESS_SHIELD_SRV";
const OPTS = { headers: { Accept: "application/json" }, credentials: "include" as const };

function parseDate(val: string): string {
  if (!val) return "—";
  const ms = val.match(/\/Date\((\d+)\)\//);
  if (!ms) return val;
  return new Date(parseInt(ms[1])).toLocaleDateString("en-GB");
}

function mapUser(r: any): UserSecurityRow {
  return {
    UserId:        r.UserId,
    UserName:      r.UserName?.trim() || r.UserId,
    UserType:      r.UserType || "—",
    LastLogOn:     parseDate(r.LastLogOn),
    TotalRoles:    r.TotalRoles || 0,
    CriticalRoles: r.CriticalRoles || 0,
    Risk:          r.Risk || "—",
    Status:        r.Status || "—"
  };
}

export async function getTileCounts(): Promise<TileCounts> {
  const res = await fetch(`${BASE}/SecurityUsersTileCountsSet(ID=1)?$format=json`, OPTS);
  if (!res.ok) throw new Error("TileCounts fetch failed");
  const json = await res.json();
  return json.d;
}

async function fetchUsers(filter?: string): Promise<UserSecurityRow[]> {
  const url = filter
    ? `${BASE}/UserSecurityDataSet?$filter=UsersType%20eq%20%27${filter}%27&$format=json`
    : `${BASE}/UserSecurityDataSet?$format=json`;
  const res = await fetch(url, OPTS);
  if (!res.ok) throw new Error("UserSecurityData fetch failed");
  const json = await res.json();
  return (json.d.results || []).map(mapUser);
}

export const getUserSecurityData    = () => fetchUsers();
export const getDormantUsers        = () => fetchUsers("DORMANT");
export const getLockedUsers         = () => fetchUsers("LOCKED");
export const getExpiredUsers       = () => fetchUsers("EXPIRED");
export const getCriticalUsers       = () => fetchUsers("CRITICAL");
