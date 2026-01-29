import { pgTable, text, serial, timestamp, boolean, integer, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Re-export auth models
export * from "./models/auth";

// Contact messages table
export const contactMessages = pgTable("contact_messages", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertContactMessageSchema = createInsertSchema(contactMessages).pick({
  name: true,
  email: true,
  message: true,
});

export type InsertContactMessage = z.infer<typeof insertContactMessageSchema>;
export type ContactMessage = typeof contactMessages.$inferSelect;

// Modules table for ecosystem section
export const modules = pgTable("modules", {
  id: serial("id").primaryKey(),
  icon: text("icon").notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  features: text("features").array().notNull(),
  type: text("type").default("default"), // default, featured, safety, circular
  featuredLabel: text("featured_label"),
  anchorId: text("anchor_id"),
  sortOrder: integer("sort_order").default(0),
  isActive: boolean("is_active").default(true),
});

export const insertModuleSchema = createInsertSchema(modules).omit({ id: true });
export type InsertModule = z.infer<typeof insertModuleSchema>;
export type Module = typeof modules.$inferSelect;

// User roles table
export const userRoles = pgTable("user_roles", {
  id: serial("id").primaryKey(),
  icon: text("icon").notNull(),
  title: text("title").notNull(),
  subtitle: text("subtitle").notNull(),
  sortOrder: integer("sort_order").default(0),
  isActive: boolean("is_active").default(true),
});

export const insertUserRoleSchema = createInsertSchema(userRoles).omit({ id: true });
export type InsertUserRole = z.infer<typeof insertUserRoleSchema>;
export type UserRole = typeof userRoles.$inferSelect;

// Benefits table for "Why Choose Us" section
export const benefits = pgTable("benefits", {
  id: serial("id").primaryKey(),
  text: text("text").notNull(),
  sortOrder: integer("sort_order").default(0),
  isActive: boolean("is_active").default(true),
});

export const insertBenefitSchema = createInsertSchema(benefits).omit({ id: true });
export type InsertBenefit = z.infer<typeof insertBenefitSchema>;
export type Benefit = typeof benefits.$inferSelect;

// Hero content table
export const heroContent = pgTable("hero_content", {
  id: serial("id").primaryKey(),
  badge: text("badge").notNull(),
  title: text("title").notNull(),
  subtitle: text("subtitle").notNull(),
  primaryButtonText: text("primary_button_text").notNull(),
  secondaryButtonText: text("secondary_button_text").notNull(),
  backgroundImage: text("background_image"),
  isActive: boolean("is_active").default(true),
});

export const insertHeroContentSchema = createInsertSchema(heroContent).omit({ id: true });
export type InsertHeroContent = z.infer<typeof insertHeroContentSchema>;
export type HeroContent = typeof heroContent.$inferSelect;

// CTA section content
export const ctaContent = pgTable("cta_content", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  subtitle: text("subtitle").notNull(),
  primaryButtonText: text("primary_button_text").notNull(),
  secondaryButtonText: text("secondary_button_text").notNull(),
  isActive: boolean("is_active").default(true),
});

export const insertCtaContentSchema = createInsertSchema(ctaContent).omit({ id: true });
export type InsertCtaContent = z.infer<typeof insertCtaContentSchema>;
export type CtaContent = typeof ctaContent.$inferSelect;

// Stakeholder types
export const stakeholderTypes = ["kontraktor", "konsultan", "vendor", "supplier", "tenaga_kerja", "masyarakat"] as const;
export type StakeholderType = typeof stakeholderTypes[number];

// User profiles table - extended info for stakeholders
export const userProfiles = pgTable("user_profiles", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().unique(),
  stakeholderType: text("stakeholder_type").notNull(),
  companyName: text("company_name"),
  phone: text("phone"),
  address: text("address"),
  city: text("city"),
  province: text("province"),
  description: text("description"),
  isVerified: boolean("is_verified").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertUserProfileSchema = createInsertSchema(userProfiles).omit({ id: true, createdAt: true, updatedAt: true });
export type InsertUserProfile = z.infer<typeof insertUserProfileSchema>;
export type UserProfile = typeof userProfiles.$inferSelect;

// Opportunities table - tender, project, jobs
export const opportunities = pgTable("opportunities", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(), // tender, subcontract, supply, rental, labor
  location: text("location"),
  budget: text("budget"),
  deadline: timestamp("deadline"),
  requirements: text("requirements").array(),
  targetStakeholders: text("target_stakeholders").array(),
  status: text("status").default("open"), // open, closed, awarded
  postedBy: varchar("posted_by"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertOpportunitySchema = createInsertSchema(opportunities).omit({ id: true, createdAt: true });
export type InsertOpportunity = z.infer<typeof insertOpportunitySchema>;
export type Opportunity = typeof opportunities.$inferSelect;

// Products/Services for marketplace
export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  sellerId: varchar("seller_id").notNull(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(), // material, equipment, service
  price: text("price"),
  unit: text("unit"),
  location: text("location"),
  imageUrl: text("image_url"),
  isAvailable: boolean("is_available").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertProductSchema = createInsertSchema(products).omit({ id: true, createdAt: true });
export type InsertProduct = z.infer<typeof insertProductSchema>;
export type Product = typeof products.$inferSelect;

// Orders for marketplace (with escrow status)
export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  productId: integer("product_id").notNull(),
  buyerId: varchar("buyer_id").notNull(),
  sellerId: varchar("seller_id").notNull(),
  quantity: integer("quantity").default(1),
  totalPrice: text("total_price"),
  status: text("status").default("pending"), // pending, paid, escrow, shipped, delivered, completed, cancelled, refunded
  paymentMethod: text("payment_method"),
  shippingAddress: text("shipping_address"),
  notes: text("notes"),
  escrowReleased: boolean("escrow_released").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertOrderSchema = createInsertSchema(orders).omit({ id: true, createdAt: true, updatedAt: true });
export type InsertOrder = z.infer<typeof insertOrderSchema>;
export type Order = typeof orders.$inferSelect;
