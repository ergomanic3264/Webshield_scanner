import { users, scans, type User, type InsertUser, type Scan } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";
import session from "express-session";
import connectPg from "connect-pg-simple";
import { pool } from "./db";

const PostgresSessionStore = connectPg(session);

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createScan(scan: Partial<Scan>): Promise<Scan>;
  getScansByUserId(userId: number): Promise<Scan[]>;
  sessionStore: session.Store;
}

export class DatabaseStorage implements IStorage {
  sessionStore: session.Store;

  constructor() {
    this.sessionStore = new PostgresSessionStore({
      pool,
      createTableIfMissing: true,
    });
  }

  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async createScan(scan: Partial<Scan>): Promise<Scan> {
    const [newScan] = await db
      .insert(scans)
      .values({
        userId: scan.userId!,
        target: scan.target!,
        scanType: scan.scanType!,
        status: scan.status!,
        result: scan.result || null,
        highVulns: scan.highVulns || 0,
        mediumVulns: scan.mediumVulns || 0,
        lowVulns: scan.lowVulns || 0,
      })
      .returning();
    return newScan;
  }

  async getScansByUserId(userId: number): Promise<Scan[]> {
    return await db.select().from(scans).where(eq(scans.userId, userId));
  }
}

export const storage = new DatabaseStorage();