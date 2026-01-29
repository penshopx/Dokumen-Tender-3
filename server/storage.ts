import { 
  contactMessages, 
  modules, 
  userRoles, 
  benefits, 
  heroContent, 
  ctaContent,
  userProfiles,
  opportunities,
  products,
  orders,
  tenderDocuments,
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
  type InsertCtaContent,
  type UserProfile,
  type InsertUserProfile,
  type Opportunity,
  type InsertOpportunity,
  type Product,
  type InsertProduct,
  type Order,
  type InsertOrder,
  type TenderDocument,
  type InsertTenderDocument,
  type Project,
  type InsertProject,
  type ProjectUpdate,
  type InsertProjectUpdate,
  projects,
  projectUpdates,
  transactions,
  type Transaction,
  type InsertTransaction,
  equipments,
  type Equipment,
  type InsertEquipment,
  equipmentRentals,
  type EquipmentRental,
  type InsertEquipmentRental
} from "@shared/schema";
import { db } from "./db";
import { eq, asc, desc } from "drizzle-orm";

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
  
  // User Profiles
  getUserProfile(userId: string): Promise<UserProfile | null>;
  createUserProfile(profile: InsertUserProfile): Promise<UserProfile>;
  updateUserProfile(userId: string, profile: Partial<InsertUserProfile>): Promise<UserProfile | null>;
  
  // Opportunities
  getOpportunities(): Promise<Opportunity[]>;
  getOpportunity(id: number): Promise<Opportunity | null>;
  createOpportunity(opportunity: InsertOpportunity): Promise<Opportunity>;
  
  // Products
  getProducts(): Promise<Product[]>;
  getProduct(id: number): Promise<Product | null>;
  getProductsByUser(userId: string): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;
  
  // Orders
  getOrders(): Promise<Order[]>;
  getOrdersByBuyer(buyerId: string): Promise<Order[]>;
  getOrdersBySeller(sellerId: string): Promise<Order[]>;
  getOrder(id: number): Promise<Order | null>;
  createOrder(order: InsertOrder): Promise<Order>;
  updateOrderStatus(id: number, status: string, escrowReleased?: boolean): Promise<Order | null>;
  
  // Tender Documents
  getTenderDocumentsByUser(userId: string): Promise<TenderDocument[]>;
  getTenderDocument(id: number): Promise<TenderDocument | null>;
  createTenderDocument(doc: InsertTenderDocument): Promise<TenderDocument>;
  updateTenderDocument(id: number, doc: Partial<InsertTenderDocument>): Promise<TenderDocument | null>;
  
  // Projects
  getProjectsByUser(userId: string): Promise<Project[]>;
  getProject(id: number): Promise<Project | null>;
  createProject(project: InsertProject): Promise<Project>;
  updateProject(id: number, project: Partial<InsertProject>): Promise<Project | null>;
  
  // Project Updates
  getProjectUpdates(projectId: number): Promise<ProjectUpdate[]>;
  createProjectUpdate(update: InsertProjectUpdate): Promise<ProjectUpdate>;
  
  // Financial Transactions
  getTransactionsByUser(userId: string): Promise<Transaction[]>;
  createTransaction(transaction: InsertTransaction): Promise<Transaction>;
  
  // Equipment Rental
  getAllEquipments(): Promise<Equipment[]>;
  getEquipment(id: number): Promise<Equipment | null>;
  getEquipmentsByOwner(ownerId: string): Promise<Equipment[]>;
  createEquipment(equipment: InsertEquipment): Promise<Equipment>;
  updateEquipment(id: number, equipment: Partial<InsertEquipment>): Promise<Equipment | null>;
  
  // Equipment Rentals
  getRentalsByRenter(renterId: string): Promise<EquipmentRental[]>;
  getRentalsByOwner(ownerId: string): Promise<EquipmentRental[]>;
  createRental(rental: InsertEquipmentRental): Promise<EquipmentRental>;
  updateRentalStatus(id: number, status: string): Promise<EquipmentRental | null>;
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

  async getUserProfile(userId: string): Promise<UserProfile | null> {
    const [profile] = await db
      .select()
      .from(userProfiles)
      .where(eq(userProfiles.userId, userId));
    return profile || null;
  }

  async createUserProfile(profile: InsertUserProfile): Promise<UserProfile> {
    const [newProfile] = await db
      .insert(userProfiles)
      .values(profile)
      .returning();
    return newProfile;
  }

  async updateUserProfile(userId: string, profile: Partial<InsertUserProfile>): Promise<UserProfile | null> {
    const [updated] = await db
      .update(userProfiles)
      .set({ ...profile, updatedAt: new Date() })
      .where(eq(userProfiles.userId, userId))
      .returning();
    return updated || null;
  }

  async getOpportunities(): Promise<Opportunity[]> {
    return await db
      .select()
      .from(opportunities)
      .where(eq(opportunities.status, "open"))
      .orderBy(desc(opportunities.createdAt));
  }

  async getOpportunity(id: number): Promise<Opportunity | null> {
    const [opp] = await db
      .select()
      .from(opportunities)
      .where(eq(opportunities.id, id));
    return opp || null;
  }

  async createOpportunity(opportunity: InsertOpportunity): Promise<Opportunity> {
    const [newOpp] = await db
      .insert(opportunities)
      .values(opportunity)
      .returning();
    return newOpp;
  }

  async getProducts(): Promise<Product[]> {
    return await db
      .select()
      .from(products)
      .where(eq(products.isAvailable, true))
      .orderBy(desc(products.createdAt));
  }

  async getProduct(id: number): Promise<Product | null> {
    const [product] = await db
      .select()
      .from(products)
      .where(eq(products.id, id));
    return product || null;
  }

  async getProductsByUser(userId: string): Promise<Product[]> {
    return await db
      .select()
      .from(products)
      .where(eq(products.sellerId, userId))
      .orderBy(desc(products.createdAt));
  }

  async createProduct(product: InsertProduct): Promise<Product> {
    const [newProduct] = await db
      .insert(products)
      .values(product)
      .returning();
    return newProduct;
  }

  // Orders
  async getOrders(): Promise<Order[]> {
    return await db
      .select()
      .from(orders)
      .orderBy(desc(orders.createdAt));
  }

  async getOrdersByBuyer(buyerId: string): Promise<Order[]> {
    return await db
      .select()
      .from(orders)
      .where(eq(orders.buyerId, buyerId))
      .orderBy(desc(orders.createdAt));
  }

  async getOrdersBySeller(sellerId: string): Promise<Order[]> {
    return await db
      .select()
      .from(orders)
      .where(eq(orders.sellerId, sellerId))
      .orderBy(desc(orders.createdAt));
  }

  async getOrder(id: number): Promise<Order | null> {
    const [order] = await db
      .select()
      .from(orders)
      .where(eq(orders.id, id));
    return order || null;
  }

  async createOrder(order: InsertOrder): Promise<Order> {
    const [newOrder] = await db
      .insert(orders)
      .values(order)
      .returning();
    return newOrder;
  }

  async updateOrderStatus(id: number, status: string, escrowReleased?: boolean): Promise<Order | null> {
    const updateData: any = { status, updatedAt: new Date() };
    if (escrowReleased !== undefined) {
      updateData.escrowReleased = escrowReleased;
    }
    const [updated] = await db
      .update(orders)
      .set(updateData)
      .where(eq(orders.id, id))
      .returning();
    return updated || null;
  }

  // Tender Documents
  async getTenderDocumentsByUser(userId: string): Promise<TenderDocument[]> {
    return await db
      .select()
      .from(tenderDocuments)
      .where(eq(tenderDocuments.userId, userId))
      .orderBy(desc(tenderDocuments.createdAt));
  }

  async getTenderDocument(id: number): Promise<TenderDocument | null> {
    const [doc] = await db
      .select()
      .from(tenderDocuments)
      .where(eq(tenderDocuments.id, id));
    return doc || null;
  }

  async createTenderDocument(doc: InsertTenderDocument): Promise<TenderDocument> {
    const [newDoc] = await db
      .insert(tenderDocuments)
      .values(doc)
      .returning();
    return newDoc;
  }

  async updateTenderDocument(id: number, doc: Partial<InsertTenderDocument>): Promise<TenderDocument | null> {
    const [updated] = await db
      .update(tenderDocuments)
      .set({ ...doc, updatedAt: new Date() })
      .where(eq(tenderDocuments.id, id))
      .returning();
    return updated || null;
  }

  // Projects
  async getProjectsByUser(userId: string): Promise<Project[]> {
    return await db
      .select()
      .from(projects)
      .where(eq(projects.userId, userId))
      .orderBy(desc(projects.createdAt));
  }

  async getProject(id: number): Promise<Project | null> {
    const [project] = await db
      .select()
      .from(projects)
      .where(eq(projects.id, id));
    return project || null;
  }

  async createProject(project: InsertProject): Promise<Project> {
    const [newProject] = await db
      .insert(projects)
      .values(project)
      .returning();
    return newProject;
  }

  async updateProject(id: number, project: Partial<InsertProject>): Promise<Project | null> {
    const [updated] = await db
      .update(projects)
      .set({ ...project, updatedAt: new Date() })
      .where(eq(projects.id, id))
      .returning();
    return updated || null;
  }

  // Project Updates
  async getProjectUpdates(projectId: number): Promise<ProjectUpdate[]> {
    return await db
      .select()
      .from(projectUpdates)
      .where(eq(projectUpdates.projectId, projectId))
      .orderBy(desc(projectUpdates.createdAt));
  }

  async createProjectUpdate(update: InsertProjectUpdate): Promise<ProjectUpdate> {
    const [newUpdate] = await db
      .insert(projectUpdates)
      .values(update)
      .returning();
    return newUpdate;
  }

  // Financial Transactions
  async getTransactionsByUser(userId: string): Promise<Transaction[]> {
    return await db
      .select()
      .from(transactions)
      .where(eq(transactions.userId, userId))
      .orderBy(desc(transactions.date));
  }

  async createTransaction(transaction: InsertTransaction): Promise<Transaction> {
    const [newTransaction] = await db
      .insert(transactions)
      .values(transaction)
      .returning();
    return newTransaction;
  }

  // Equipment Rental
  async getAllEquipments(): Promise<Equipment[]> {
    return await db
      .select()
      .from(equipments)
      .where(eq(equipments.availability, "available"))
      .orderBy(desc(equipments.createdAt));
  }

  async getEquipment(id: number): Promise<Equipment | null> {
    const [equipment] = await db
      .select()
      .from(equipments)
      .where(eq(equipments.id, id));
    return equipment || null;
  }

  async getEquipmentsByOwner(ownerId: string): Promise<Equipment[]> {
    return await db
      .select()
      .from(equipments)
      .where(eq(equipments.ownerId, ownerId))
      .orderBy(desc(equipments.createdAt));
  }

  async createEquipment(equipment: InsertEquipment): Promise<Equipment> {
    const [newEquipment] = await db
      .insert(equipments)
      .values(equipment)
      .returning();
    return newEquipment;
  }

  async updateEquipment(id: number, equipment: Partial<InsertEquipment>): Promise<Equipment | null> {
    const [updated] = await db
      .update(equipments)
      .set(equipment)
      .where(eq(equipments.id, id))
      .returning();
    return updated || null;
  }

  // Equipment Rentals
  async getRentalsByRenter(renterId: string): Promise<EquipmentRental[]> {
    return await db
      .select()
      .from(equipmentRentals)
      .where(eq(equipmentRentals.renterId, renterId))
      .orderBy(desc(equipmentRentals.createdAt));
  }

  async getRentalsByOwner(ownerId: string): Promise<EquipmentRental[]> {
    return await db
      .select()
      .from(equipmentRentals)
      .where(eq(equipmentRentals.ownerId, ownerId))
      .orderBy(desc(equipmentRentals.createdAt));
  }

  async createRental(rental: InsertEquipmentRental): Promise<EquipmentRental> {
    const [newRental] = await db
      .insert(equipmentRentals)
      .values(rental)
      .returning();
    return newRental;
  }

  async updateRentalStatus(id: number, status: string): Promise<EquipmentRental | null> {
    const [updated] = await db
      .update(equipmentRentals)
      .set({ status })
      .where(eq(equipmentRentals.id, id))
      .returning();
    return updated || null;
  }
}

export const storage = new DatabaseStorage();
