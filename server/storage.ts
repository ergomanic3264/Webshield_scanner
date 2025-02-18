import { InsertUser, User, Scan } from "@shared/schema";
import session from "express-session";
import createMemoryStore from "memorystore";

const MemoryStore = createMemoryStore(session);

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createScan(scan: Partial<Scan>): Promise<Scan>;
  getScansByUserId(userId: number): Promise<Scan[]>;
  sessionStore: session.Store;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private scans: Map<number, Scan>;
  sessionStore: session.Store;
  private currentUserId: number;
  private currentScanId: number;

  constructor() {
    this.users = new Map();
    this.scans = new Map();
    this.currentUserId = 1;
    this.currentScanId = 1;
    this.sessionStore = new MemoryStore({
      checkPeriod: 86400000,
    });
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user = { id, ...insertUser };
    this.users.set(id, user);
    return user;
  }

  async createScan(scan: Partial<Scan>): Promise<Scan> {
    const id = this.currentScanId++;
    const newScan: Scan = {
      id,
      userId: scan.userId!,
      target: scan.target!,
      scanType: scan.scanType!,
      status: scan.status!,
      result: scan.result || null,
      highVulns: scan.highVulns || 0,
      mediumVulns: scan.mediumVulns || 0,
      lowVulns: scan.lowVulns || 0,
    };
    this.scans.set(id, newScan);
    return newScan;
  }

  async getScansByUserId(userId: number): Promise<Scan[]> {
    return Array.from(this.scans.values()).filter(
      (scan) => scan.userId === userId,
    );
  }
}

export const storage = new MemStorage();
