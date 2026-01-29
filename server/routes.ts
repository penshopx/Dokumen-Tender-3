import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { isAuthenticated } from "./replit_integrations/auth";
import { insertUserProfileSchema, insertOpportunitySchema, insertProductSchema, insertOrderSchema } from "@shared/schema";

async function seedDatabase() {
  // Seed Hero Content
  const existingHero = await storage.getHeroContent();
  if (!existingHero) {
    await storage.createHeroContent({
      badge: "Platform Konstruksi Terpadu #1 di Indonesia",
      title: "Satu Platform Digital untuk Legalitas, Tender, & Proyek",
      subtitle: "Mendukung badan usaha jasa konstruksi dari perizinan, tender, pelaksanaan proyek, keselamatan kerja, hingga praktik ekonomi sirkular dalam satu ekosistem terintegrasi.",
      primaryButtonText: "Jelajahi Ekosistem",
      secondaryButtonText: "Pelajari Lebih Lanjut",
      backgroundImage: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop",
      isActive: true,
    });
  }

  // Seed Modules
  const existingModules = await storage.getModules();
  if (existingModules.length === 0) {
    const modulesData = [
      { icon: "BookOpen", title: "Kompeten & Latih", description: "Pengembangan kompetensi usaha & tenaga kerja profesional.", features: ["Chatbot konsultasi kompetensi", "Generator dokumen usaha", "Mini apps & E-course digital"], type: "default", sortOrder: 1 },
      { icon: "Users", title: "Tuman (Tenaga Kerja)", description: "Platform temu cepat tukang, mandor, dan pengguna jasa.", features: ["Pekerjaan konstruksi khusus", "Pekerjaan spesialis", "Infrastruktur skala masyarakat"], type: "default", sortOrder: 2 },
      { icon: "Building", title: "RancangBangun", description: "Fasilitasi badan usaha dengan pengguna jasa untuk proyek bangunan.", features: ["Pekerjaan bangunan hunian", "Bagian dari bangunan", "Pekerjaan infrastruktur"], type: "default", sortOrder: 3 },
      { icon: "ShoppingBasket", title: "Pasok (Marketplace)", description: "Marketplace pengadaan material & tenaga kerja terverifikasi.", features: ["Penyedia terverifikasi & aman", "Harga kompetitif pasar", "Sistem pembayaran escrow"], type: "default", sortOrder: 4 },
      { icon: "FileText", title: "Tender", description: "Informasi proyek & Generator dokumen tender otomatis.", features: ["Informasi peluang proyek terkini", "Generator dokumen tender otomatis", "Template administrasi & teknis", "Checklist kepatuhan regulasi"], type: "featured", featuredLabel: "UNGGULAN", anchorId: "mod-tender", sortOrder: 5 },
      { icon: "ShieldCheck", title: "Perizinan & Legalitas", description: "Layanan terpadu legalitas usaha dan sertifikasi konstruksi.", features: ["Jasa pengurusan SBU & SKK", "Legalitas perusahaan (NIB, NPWP)", "Izin lingkungan & operasional", "Reminder otomatis kadaluarsa"], type: "featured", featuredLabel: "WAJIB", anchorId: "mod-legalitas", sortOrder: 6 },
      { icon: "PieChart", title: "Kendali Proyek", description: "Monitoring & kinerja proyek secara real-time dashboard.", features: ["Dashboard real-time progress", "Tracking progress proyek harian", "Reporting otomatis", "Monitoring biaya & deviasi waktu"], type: "featured", featuredLabel: "POPULER", anchorId: "mod-kendali", sortOrder: 7 },
      { icon: "UserCheck", title: "Penilai Ahli", description: "Akses konsultasi teknis, administratif, hukum konstruksi.", features: ["Konsultasi ahli berpengalaman", "Review dokumen teknis", "Opini profesional & hukum"], type: "default", sortOrder: 8 },
      { icon: "Truck", title: "Alat", description: "Sewa & manajemen peralatan konstruksi.", features: ["Marketplace sewa alat", "Sewa harian / mingguan fleksibel", "Manajemen inventaris", "Solusi hukum penggunaan alat"], type: "default", sortOrder: 9 },
      { icon: "Wallet", title: "Financial", description: "Laporan keuangan, perpajakan, dan permodalan.", features: ["Laporan keuangan otomatis", "Kalkulator pajak konstruksi", "Konsultasi perpajakan", "Konsultasi permodalan (KUR/KJK)"], type: "default", anchorId: "mod-financial", sortOrder: 10 },
      { icon: "HardHat", title: "Safety Ready", description: "Integrasi K3 dan keselamatan kerja di setiap tahapan proyek.", features: ["Rencana & Sistem Manajemen K3", "Checklist APD & Risk Assessment", "Training & Sertifikasi Safety", "Laporan insiden digital"], type: "safety", featuredLabel: "SAFETY FIRST", anchorId: "mod-safety", sortOrder: 11 },
      { icon: "Leaf", title: "Ekonomi Sirkular", description: "Praktik konstruksi berkelanjutan dan pengelolaan limbah.", features: ["Manajemen limbah konstruksi (B3)", "Penggunaan material daur ulang", "Green Procurement & Sertifikasi", "Laporan keberlanjutan proyek"], type: "circular", featuredLabel: "SUSTAINABILITY", anchorId: "mod-circular", sortOrder: 12 },
    ];
    for (const mod of modulesData) {
      await storage.createModule({ ...mod, isActive: true });
    }
  }

  // Seed User Roles
  const existingRoles = await storage.getUserRoles();
  if (existingRoles.length === 0) {
    const rolesData = [
      { icon: "Building", title: "Badan Usaha", subtitle: "Kontraktor & Pengadaan", sortOrder: 1 },
      { icon: "Users", title: "Anggota", subtitle: "Member Ekosistem", sortOrder: 2 },
      { icon: "HardHat", title: "Tenaga Kerja", subtitle: "Tukang & Mandor", sortOrder: 3 },
      { icon: "Users", title: "Masyarakat", subtitle: "Pengguna Jasa", sortOrder: 4 },
      { icon: "Truck", title: "Mitra", subtitle: "Vendor Material & Alat", sortOrder: 5 },
    ];
    for (const role of rolesData) {
      await storage.createUserRole({ ...role, isActive: true });
    }
  }

  // Seed Benefits
  const existingBenefits = await storage.getBenefits();
  if (existingBenefits.length === 0) {
    const benefitsData = [
      { text: "Dikembangkan oleh ekosistem konstruksi profesional berpengalaman.", sortOrder: 1 },
      { text: "Fokus pada kepatuhan & keberlanjutan usaha (SMAP).", sortOrder: 2 },
      { text: "Terintegrasi penuh dari hulu ke hilir (End-to-End).", sortOrder: 3 },
      { text: "Digital, praktis, dan data terverifikasi otomatis.", sortOrder: 4 },
      { text: "Mendukung kewajiban pasca-sertifikasi badan usaha.", sortOrder: 5 },
    ];
    for (const benefit of benefitsData) {
      await storage.createBenefit({ ...benefit, isActive: true });
    }
  }

  // Seed CTA Content
  const existingCta = await storage.getCtaContent();
  if (!existingCta) {
    await storage.createCtaContent({
      title: "Siap Mengembangkan Usaha Konstruksi Anda?",
      subtitle: "Gabung dalam ekosistem digital dokumentender.com. Dari legalitas, tender, proyek, safety, hingga keberlanjutan dalam satu platform terintegrasi.",
      primaryButtonText: "Daftar Anggota Sekarang",
      secondaryButtonText: "Konsultasi dengan Tim",
      isActive: true,
    });
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Seed database on startup
  await seedDatabase();

  // Contact form
  app.post(api.contact.create.path, async (req, res) => {
    try {
      const input = api.contact.create.input.parse(req.body);
      const message = await storage.createContactMessage(input);
      res.status(201).json(message);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Get all modules
  app.get(api.modules.list.path, async (req, res) => {
    const mods = await storage.getModules();
    res.json(mods);
  });

  // Get all user roles
  app.get(api.userRoles.list.path, async (req, res) => {
    const roles = await storage.getUserRoles();
    res.json(roles);
  });

  // Get all benefits
  app.get(api.benefits.list.path, async (req, res) => {
    const benefitsList = await storage.getBenefits();
    res.json(benefitsList);
  });

  // Get hero content
  app.get(api.hero.get.path, async (req, res) => {
    const hero = await storage.getHeroContent();
    res.json(hero);
  });

  // Get CTA content
  app.get(api.cta.get.path, async (req, res) => {
    const cta = await storage.getCtaContent();
    res.json(cta);
  });

  // Get all landing page content in one request
  app.get(api.landingContent.get.path, async (req, res) => {
    const [hero, mods, roles, benefitsList, cta] = await Promise.all([
      storage.getHeroContent(),
      storage.getModules(),
      storage.getUserRoles(),
      storage.getBenefits(),
      storage.getCtaContent(),
    ]);
    res.json({
      hero,
      modules: mods,
      userRoles: roles,
      benefits: benefitsList,
      cta,
    });
  });

  // User Profile routes
  app.get("/api/profile", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const profile = await storage.getUserProfile(userId);
      res.json(profile);
    } catch (err) {
      res.status(500).json({ message: "Failed to get profile" });
    }
  });

  app.post("/api/profile", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const existing = await storage.getUserProfile(userId);
      
      const data = insertUserProfileSchema.parse({ ...req.body, userId });
      
      if (existing) {
        const updated = await storage.updateUserProfile(userId, data);
        res.json(updated);
      } else {
        const profile = await storage.createUserProfile(data);
        res.status(201).json(profile);
      }
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      res.status(500).json({ message: "Failed to save profile" });
    }
  });

  // Opportunities routes
  app.get("/api/opportunities", async (req, res) => {
    const opps = await storage.getOpportunities();
    res.json(opps);
  });

  app.get("/api/opportunities/:id", async (req, res) => {
    const id = parseInt(req.params.id);
    const opp = await storage.getOpportunity(id);
    if (!opp) {
      return res.status(404).json({ message: "Opportunity not found" });
    }
    res.json(opp);
  });

  app.post("/api/opportunities", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const data = insertOpportunitySchema.parse({ ...req.body, postedBy: userId });
      const opp = await storage.createOpportunity(data);
      res.status(201).json(opp);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      res.status(500).json({ message: "Failed to create opportunity" });
    }
  });

  // Products/Marketplace routes
  app.get("/api/products", async (req, res) => {
    const prods = await storage.getProducts();
    res.json(prods);
  });

  app.get("/api/my-products", isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    const prods = await storage.getProductsByUser(userId);
    res.json(prods);
  });

  app.post("/api/products", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const data = insertProductSchema.parse({ ...req.body, sellerId: userId });
      const product = await storage.createProduct(data);
      res.status(201).json(product);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      res.status(500).json({ message: "Failed to create product" });
    }
  });

  app.get("/api/products/:id", async (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid product ID" });
    }
    const product = await storage.getProduct(id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  });

  // Orders (Marketplace with Escrow)
  app.get("/api/my-orders", isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    const buyerOrders = await storage.getOrdersByBuyer(userId);
    const sellerOrders = await storage.getOrdersBySeller(userId);
    res.json({ buyerOrders, sellerOrders });
  });

  app.post("/api/orders", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { productId, quantity, shippingAddress, notes, paymentMethod } = req.body;
      
      // Validate product exists and get seller info
      const product = await storage.getProduct(productId);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      if (!product.isAvailable) {
        return res.status(400).json({ message: "Product is not available" });
      }
      if (product.sellerId === userId) {
        return res.status(400).json({ message: "Cannot order your own product" });
      }
      
      const totalPrice = product.price 
        ? (parseFloat(product.price.replace(/[^0-9]/g, "")) * (quantity || 1)).toString()
        : "0";
      
      const data = insertOrderSchema.parse({
        productId,
        buyerId: userId,
        sellerId: product.sellerId,
        quantity: quantity || 1,
        totalPrice,
        shippingAddress,
        notes,
        paymentMethod,
        status: "escrow", // Start with escrow - payment assumed successful
      });
      const order = await storage.createOrder(data);
      res.status(201).json(order);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      res.status(500).json({ message: "Failed to create order" });
    }
  });

  app.patch("/api/orders/:id/status", isAuthenticated, async (req: any, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid order ID" });
    }
    
    const userId = req.user.claims.sub;
    const { status } = req.body;
    
    // Get existing order to check authorization
    const existingOrder = await storage.getOrder(id);
    if (!existingOrder) {
      return res.status(404).json({ message: "Order not found" });
    }
    
    // Authorization and valid transitions
    const isBuyer = existingOrder.buyerId === userId;
    const isSeller = existingOrder.sellerId === userId;
    
    if (!isBuyer && !isSeller) {
      return res.status(403).json({ message: "Not authorized to update this order" });
    }
    
    // Validate state transitions
    const currentStatus = existingOrder.status;
    const validTransitions: Record<string, { seller?: string[]; buyer?: string[] }> = {
      escrow: { seller: ["shipped"] },
      shipped: { seller: ["delivered"] },
      delivered: { buyer: ["completed"] },
    };
    
    const allowed = validTransitions[currentStatus || ""];
    if (!allowed) {
      return res.status(400).json({ message: "Order cannot be updated from current status" });
    }
    
    if (isSeller && allowed.seller?.includes(status)) {
      const order = await storage.updateOrderStatus(id, status, false);
      return res.json(order);
    }
    
    if (isBuyer && allowed.buyer?.includes(status)) {
      // Release escrow when buyer confirms
      const escrowReleased = status === "completed";
      const order = await storage.updateOrderStatus(id, status, escrowReleased);
      return res.json(order);
    }
    
    return res.status(400).json({ message: "Invalid status transition" });
  });

  return httpServer;
}
