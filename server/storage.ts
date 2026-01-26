import { 
  contactMessages, 
  modules, 
  userRoles, 
  benefits, 
  heroContent, 
  ctaContent,
  type ContactMessage, 
  type InsertContactMessage,
  type Module,
  type InsertModule,
  type UserRole,
  type InsertUserRole,
  type Benefit,
  type InsertBenefit,
  type HeroContent,
  type InsertHeroContent,
  type CtaContent,
  type InsertCtaContent
} from "@shared/schema";
import { db } from "./db";
import { eq, asc } from "drizzle-orm";

export interface IStorage {
  // Contact
  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;
  
  // Modules
  getModules(): Promise<Module[]>;
  createModule(module: InsertModule): Promise<Module>;
  
  // User Roles
  getUserRoles(): Promise<UserRole[]>;
  createUserRole(role: InsertUserRole): Promise<UserRole>;
  
  // Benefits
  getBenefits(): Promise<Benefit[]>;
  createBenefit(benefit: InsertBenefit): Promise<Benefit>;
  
  // Hero
  getHeroContent(): Promise<HeroContent | null>;
  createHeroContent(hero: InsertHeroContent): Promise<HeroContent>;
  
  // CTA
  getCtaContent(): Promise<CtaContent | null>;
  createCtaContent(cta: InsertCtaContent): Promise<CtaContent>;
}

export class DatabaseStorage implements IStorage {
  async createContactMessage(message: InsertContactMessage): Promise<ContactMessage> {
    const [newMessage] = await db
      .insert(contactMessages)
      .values(message)
      .returning();
    return newMessage;
  }

  async getModules(): Promise<Module[]> {
    return await db
      .select()
      .from(modules)
      .where(eq(modules.isActive, true))
      .orderBy(asc(modules.sortOrder));
  }

  async createModule(module: InsertModule): Promise<Module> {
    const [newModule] = await db.insert(modules).values(module).returning();
    return newModule;
  }

  async getUserRoles(): Promise<UserRole[]> {
    return await db
      .select()
      .from(userRoles)
      .where(eq(userRoles.isActive, true))
      .orderBy(asc(userRoles.sortOrder));
  }

  async createUserRole(role: InsertUserRole): Promise<UserRole> {
    const [newRole] = await db.insert(userRoles).values(role).returning();
    return newRole;
  }

  async getBenefits(): Promise<Benefit[]> {
    return await db
      .select()
      .from(benefits)
      .where(eq(benefits.isActive, true))
      .orderBy(asc(benefits.sortOrder));
  }

  async createBenefit(benefit: InsertBenefit): Promise<Benefit> {
    const [newBenefit] = await db.insert(benefits).values(benefit).returning();
    return newBenefit;
  }

  async getHeroContent(): Promise<HeroContent | null> {
    const [hero] = await db
      .select()
      .from(heroContent)
      .where(eq(heroContent.isActive, true))
      .limit(1);
    return hero || null;
  }

  async createHeroContent(hero: InsertHeroContent): Promise<HeroContent> {
    const [newHero] = await db.insert(heroContent).values(hero).returning();
    return newHero;
  }

  async getCtaContent(): Promise<CtaContent | null> {
    const [cta] = await db
      .select()
      .from(ctaContent)
      .where(eq(ctaContent.isActive, true))
      .limit(1);
    return cta || null;
  }

  async createCtaContent(cta: InsertCtaContent): Promise<CtaContent> {
    const [newCta] = await db.insert(ctaContent).values(cta).returning();
    return newCta;
  }
}

export const storage = new DatabaseStorage();
