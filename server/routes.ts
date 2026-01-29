import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { isAuthenticated } from "./replit_integrations/auth";
import { insertUserProfileSchema, insertOpportunitySchema, insertProductSchema, insertOrderSchema, insertTenderDocumentSchema, insertProjectSchema, insertProjectUpdateSchema, insertTransactionSchema, insertEquipmentSchema, insertEquipmentRentalSchema } from "@shared/schema";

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

  // Tender Documents
  app.get("/api/tender-documents", isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    const docs = await storage.getTenderDocumentsByUser(userId);
    res.json(docs);
  });

  app.get("/api/tender-documents/:id", isAuthenticated, async (req: any, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid document ID" });
    }
    const userId = req.user.claims.sub;
    const doc = await storage.getTenderDocument(id);
    if (!doc) {
      return res.status(404).json({ message: "Document not found" });
    }
    if (doc.userId !== userId) {
      return res.status(403).json({ message: "Not authorized" });
    }
    res.json(doc);
  });

  app.post("/api/tender-documents", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const data = insertTenderDocumentSchema.parse({ ...req.body, userId });
      const doc = await storage.createTenderDocument(data);
      res.status(201).json(doc);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      res.status(500).json({ message: "Failed to create document" });
    }
  });

  app.post("/api/tender-documents/:id/generate", isAuthenticated, async (req: any, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid document ID" });
    }
    const userId = req.user.claims.sub;
    const doc = await storage.getTenderDocument(id);
    if (!doc) {
      return res.status(404).json({ message: "Document not found" });
    }
    if (doc.userId !== userId) {
      return res.status(403).json({ message: "Not authorized" });
    }

    // Generate tender document content based on template
    const generatedContent = generateTenderContent(doc);
    const updated = await storage.updateTenderDocument(id, {
      generatedContent,
      status: "generated",
    });
    res.json(updated);
  });

  // Projects
  app.get("/api/projects", isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    const projs = await storage.getProjectsByUser(userId);
    res.json(projs);
  });

  app.get("/api/projects/:id", isAuthenticated, async (req: any, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid project ID" });
    }
    const userId = req.user.claims.sub;
    const project = await storage.getProject(id);
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }
    if (project.userId !== userId) {
      return res.status(403).json({ message: "Not authorized" });
    }
    res.json(project);
  });

  app.post("/api/projects", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const data = insertProjectSchema.parse({ ...req.body, userId });
      const project = await storage.createProject(data);
      res.status(201).json(project);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      res.status(500).json({ message: "Failed to create project" });
    }
  });

  app.patch("/api/projects/:id", isAuthenticated, async (req: any, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid project ID" });
    }
    const userId = req.user.claims.sub;
    const existing = await storage.getProject(id);
    if (!existing) {
      return res.status(404).json({ message: "Project not found" });
    }
    if (existing.userId !== userId) {
      return res.status(403).json({ message: "Not authorized" });
    }
    const updated = await storage.updateProject(id, req.body);
    res.json(updated);
  });

  // Project Updates
  app.get("/api/projects/:id/updates", isAuthenticated, async (req: any, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid project ID" });
    }
    const userId = req.user.claims.sub;
    const project = await storage.getProject(id);
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }
    if (project.userId !== userId) {
      return res.status(403).json({ message: "Not authorized" });
    }
    const updates = await storage.getProjectUpdates(id);
    res.json(updates);
  });

  app.post("/api/projects/:id/updates", isAuthenticated, async (req: any, res) => {
    try {
      const projectId = parseInt(req.params.id);
      if (isNaN(projectId)) {
        return res.status(400).json({ message: "Invalid project ID" });
      }
      const userId = req.user.claims.sub;
      const project = await storage.getProject(projectId);
      if (!project) {
        return res.status(404).json({ message: "Project not found" });
      }
      if (project.userId !== userId) {
        return res.status(403).json({ message: "Not authorized" });
      }
      
      const data = insertProjectUpdateSchema.parse({ ...req.body, projectId, userId });
      const update = await storage.createProjectUpdate(data);
      
      // Update project progress if progressDelta is provided
      if (data.progressDelta && data.progressDelta > 0) {
        const newProgress = Math.min(100, (project.progress || 0) + data.progressDelta);
        await storage.updateProject(projectId, { progress: newProgress });
      }
      
      res.status(201).json(update);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      res.status(500).json({ message: "Failed to create update" });
    }
  });

  // Financial Transactions
  app.get("/api/transactions", isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    const txns = await storage.getTransactionsByUser(userId);
    res.json(txns);
  });

  app.post("/api/transactions", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const data = insertTransactionSchema.parse({ ...req.body, userId });
      const txn = await storage.createTransaction(data);
      res.status(201).json(txn);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      res.status(500).json({ message: "Failed to create transaction" });
    }
  });

  // Equipment Rental
  app.get("/api/equipments", isAuthenticated, async (req: any, res) => {
    const eqs = await storage.getAllEquipments();
    res.json(eqs);
  });

  app.get("/api/equipments/mine", isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    const eqs = await storage.getEquipmentsByOwner(userId);
    res.json(eqs);
  });

  app.get("/api/equipments/:id", isAuthenticated, async (req: any, res) => {
    const eq = await storage.getEquipment(parseInt(req.params.id));
    if (!eq) return res.status(404).json({ message: "Equipment not found" });
    res.json(eq);
  });

  app.post("/api/equipments", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const data = insertEquipmentSchema.parse({ ...req.body, ownerId: userId });
      const eq = await storage.createEquipment(data);
      res.status(201).json(eq);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      res.status(500).json({ message: "Failed to create equipment" });
    }
  });

  app.patch("/api/equipments/:id", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const eq = await storage.getEquipment(parseInt(req.params.id));
      if (!eq) return res.status(404).json({ message: "Equipment not found" });
      if (eq.ownerId !== userId) return res.status(403).json({ message: "Unauthorized" });
      
      const allowedFields = ["name", "category", "brand", "model", "yearManufactured", "condition", "description", "dailyRate", "weeklyRate", "monthlyRate", "location", "specifications", "images", "availability"];
      const filteredBody: Record<string, any> = {};
      for (const key of allowedFields) {
        if (req.body[key] !== undefined) filteredBody[key] = req.body[key];
      }
      
      const updated = await storage.updateEquipment(parseInt(req.params.id), filteredBody);
      res.json(updated);
    } catch (err) {
      res.status(500).json({ message: "Failed to update equipment" });
    }
  });

  // Equipment Rentals
  app.get("/api/rentals/mine", isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    const rentals = await storage.getRentalsByRenter(userId);
    res.json(rentals);
  });

  app.get("/api/rentals/owner", isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    const rentals = await storage.getRentalsByOwner(userId);
    res.json(rentals);
  });

  app.post("/api/rentals", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const eq = await storage.getEquipment(req.body.equipmentId);
      if (!eq) return res.status(404).json({ message: "Equipment not found" });
      if (eq.availability !== "available") return res.status(400).json({ message: "Equipment not available" });
      
      const data = insertEquipmentRentalSchema.parse({
        ...req.body,
        renterId: userId,
        ownerId: eq.ownerId,
      });
      const rental = await storage.createRental(data);
      res.status(201).json(rental);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      res.status(500).json({ message: "Failed to create rental" });
    }
  });

  app.patch("/api/rentals/:id/status", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const rentalId = parseInt(req.params.id);
      
      const ownerRentals = await storage.getRentalsByOwner(userId);
      const renterRentals = await storage.getRentalsByRenter(userId);
      const allUserRentals = [...ownerRentals, ...renterRentals];
      const rental = allUserRentals.find(r => r.id === rentalId);
      
      if (!rental) {
        return res.status(403).json({ message: "Unauthorized - not your rental" });
      }
      
      const validStatuses = ["pending", "confirmed", "active", "completed", "cancelled"];
      if (!validStatuses.includes(req.body.status)) {
        return res.status(400).json({ message: "Invalid status" });
      }
      
      const updated = await storage.updateRentalStatus(rentalId, req.body.status);
      if (!updated) return res.status(404).json({ message: "Rental not found" });
      res.json(updated);
    } catch (err) {
      res.status(500).json({ message: "Failed to update rental status" });
    }
  });

  return httpServer;
}

// Template-based tender document generator
function generateTenderContent(doc: any): string {
  const projectTypes: Record<string, string> = {
    gedung: "Konstruksi Bangunan Gedung",
    infrastruktur: "Konstruksi Infrastruktur",
    sipil: "Pekerjaan Sipil",
    mekanikal: "Pekerjaan Mekanikal",
    elektrikal: "Pekerjaan Elektrikal",
  };

  const documentSections: Record<string, string[]> = {
    administrasi: [
      "SURAT PENAWARAN",
      "SURAT KUASA",
      "PAKTA INTEGRITAS",
      "FORMULIR ISIAN KUALIFIKASI",
      "SURAT PERNYATAAN",
    ],
    teknis: [
      "METODE PELAKSANAAN",
      "JADWAL PELAKSANAAN",
      "SPESIFIKASI TEKNIS",
      "DAFTAR PERSONIL",
      "DAFTAR PERALATAN",
    ],
    harga: [
      "RINCIAN HARGA PENAWARAN",
      "ANALISA HARGA SATUAN",
      "REKAPITULASI BIAYA",
    ],
    semua: [
      "SURAT PENAWARAN",
      "PAKTA INTEGRITAS",
      "FORMULIR ISIAN KUALIFIKASI",
      "METODE PELAKSANAAN",
      "JADWAL PELAKSANAAN",
      "RINCIAN HARGA PENAWARAN",
      "ANALISA HARGA SATUAN",
    ],
  };

  const sections = documentSections[doc.documentType] || documentSections.semua;
  const projectTypeName = projectTypes[doc.projectType] || doc.projectType;

  let content = `
================================================================================
                        DOKUMEN PENAWARAN TENDER
================================================================================

INFORMASI PROYEK:
─────────────────────────────────────────────────────────────────────────────
Nama Proyek      : ${doc.projectName}
Jenis Proyek     : ${projectTypeName}
Nilai Proyek     : ${doc.projectValue || "Sesuai RAB"}
Lokasi           : ${doc.projectLocation || "-"}
Pemberi Kerja    : ${doc.clientName || "-"}
Batas Waktu      : ${doc.deadline ? new Date(doc.deadline).toLocaleDateString('id-ID') : "-"}

INFORMASI PERUSAHAAN:
─────────────────────────────────────────────────────────────────────────────
Nama Perusahaan  : ${doc.companyName || "[Nama Perusahaan]"}
Alamat           : ${doc.companyAddress || "[Alamat Perusahaan]"}
NPWP             : ${doc.npwp || "[Nomor NPWP]"}
Nomor SBU        : ${doc.sbuNumber || "[Nomor SBU]"}
Klasifikasi SBU  : ${doc.sbuClassification || "[Klasifikasi]"}
Direktur         : ${doc.directorName || "[Nama Direktur]"}

================================================================================
                              DAFTAR ISI DOKUMEN
================================================================================
`;

  sections.forEach((section, index) => {
    content += `${index + 1}. ${section}\n`;
  });

  content += `
================================================================================
                              ISI DOKUMEN
================================================================================
`;

  sections.forEach((section, index) => {
    content += `
────────────────────────────────────────────────────────────────────────────────
${index + 1}. ${section}
────────────────────────────────────────────────────────────────────────────────
`;
    content += generateSectionContent(section, doc);
  });

  content += `
================================================================================
                              PENUTUP
================================================================================

Demikian dokumen penawaran ini kami sampaikan dengan sebenar-benarnya.
Atas perhatian dan kerjasamanya kami ucapkan terima kasih.


                                          ${doc.projectLocation || "[Kota]"}, ${new Date().toLocaleDateString('id-ID')}
                                          
                                          ${doc.companyName || "[Nama Perusahaan]"}
                                          
                                          
                                          
                                          _______________________
                                          ${doc.directorName || "[Nama Direktur]"}
                                          Direktur

================================================================================
                    DOKUMEN INI DIBUAT DENGAN DOKUMENTENDER.COM
================================================================================
`;

  return content;
}

function generateSectionContent(section: string, doc: any): string {
  const templates: Record<string, string> = {
    "SURAT PENAWARAN": `
Kepada Yth.
${doc.clientName || "[Pemberi Kerja]"}
di Tempat

Perihal: Penawaran Pekerjaan ${doc.projectName}

Dengan hormat,

Bersama surat ini kami sampaikan penawaran untuk pekerjaan ${doc.projectName} 
dengan nilai penawaran sebesar ${doc.projectValue || "[Nilai Penawaran]"}.

Penawaran ini berlaku selama 90 (sembilan puluh) hari kalender sejak tanggal 
surat ini.

Hormat kami,
${doc.companyName || "[Nama Perusahaan]"}
`,

    "PAKTA INTEGRITAS": `
PAKTA INTEGRITAS

Yang bertanda tangan di bawah ini, saya:

Nama           : ${doc.directorName || "[Nama Direktur]"}
Jabatan        : Direktur
Perusahaan     : ${doc.companyName || "[Nama Perusahaan]"}

Dalam rangka pengadaan ${doc.projectName}, dengan ini menyatakan bahwa:

1. Tidak akan melakukan praktek KKN (Korupsi, Kolusi, dan Nepotisme)
2. Akan melaporkan kepada pihak berwenang apabila mengetahui adanya 
   indikasi KKN
3. Akan mengikuti proses pengadaan secara bersih, transparan, dan profesional
4. Apabila melanggar hal-hal yang telah dinyatakan, bersedia dikenai 
   sanksi sesuai peraturan yang berlaku

Demikian pernyataan ini dibuat dengan sebenarnya untuk dipergunakan 
sebagaimana mestinya.
`,

    "FORMULIR ISIAN KUALIFIKASI": `
FORMULIR ISIAN KUALIFIKASI

A. DATA ADMINISTRASI
   1. Nama Perusahaan    : ${doc.companyName || "[Nama Perusahaan]"}
   2. Alamat             : ${doc.companyAddress || "[Alamat]"}
   3. NPWP               : ${doc.npwp || "[NPWP]"}
   4. Nomor SBU          : ${doc.sbuNumber || "[Nomor SBU]"}
   5. Klasifikasi        : ${doc.sbuClassification || "[Klasifikasi]"}

B. LANDASAN HUKUM
   1. Akta Pendirian     : [Nomor Akta]
   2. Akta Perubahan     : [Nomor Akta Perubahan]
   3. NIB                : [Nomor NIB]

C. PENGURUS PERUSAHAAN
   1. Direktur Utama     : ${doc.directorName || "[Nama]"}
   2. Komisaris          : [Nama Komisaris]

D. DATA KEUANGAN
   1. Bank               : [Nama Bank]
   2. Nomor Rekening     : [Nomor Rekening]
`,

    "METODE PELAKSANAAN": `
METODE PELAKSANAAN PEKERJAAN

1. PERSIAPAN
   - Mobilisasi personil dan peralatan
   - Pembuatan barak kerja dan gudang material
   - Pengukuran dan pematokan
   - Koordinasi dengan pihak terkait

2. PELAKSANAAN
   - Pekerjaan sesuai dengan spesifikasi teknis
   - Quality Control setiap tahapan
   - Dokumentasi progress harian
   - Koordinasi berkala dengan pengawas

3. PENYELESAIAN
   - Pembersihan lokasi
   - Serah terima pekerjaan
   - Demobilisasi peralatan
   - Pembuatan as-built drawing
`,

    "JADWAL PELAKSANAAN": `
JADWAL PELAKSANAAN PEKERJAAN

Durasi Pelaksanaan: [Durasi] Hari Kalender

Minggu 1-2  : Persiapan dan Mobilisasi
Minggu 3-8  : Pekerjaan Utama Tahap 1
Minggu 9-14 : Pekerjaan Utama Tahap 2
Minggu 15-18: Finishing dan Quality Check
Minggu 19-20: Pembersihan dan Serah Terima

Catatan:
- Jadwal dapat disesuaikan dengan kondisi lapangan
- Progress mingguan akan dilaporkan kepada pengawas
`,

    "SPESIFIKASI TEKNIS": `
SPESIFIKASI TEKNIS

1. LINGKUP PEKERJAAN
   Sesuai dengan dokumen tender dan RKS (Rencana Kerja dan Syarat)

2. MUTU MATERIAL
   - Material sesuai standar SNI
   - Material import sesuai spesifikasi
   - Dilengkapi sertifikat dan test report

3. STANDAR MUTU PELAKSANAAN
   - Mengacu pada SNI yang berlaku
   - Quality Control berkala
   - Dokumentasi lengkap
`,

    "DAFTAR PERSONIL": `
DAFTAR PERSONIL INTI

No. | Nama           | Jabatan              | Kualifikasi
----|----------------|----------------------|------------------
1   | [Nama]         | Project Manager      | SKA Madya/Utama
2   | [Nama]         | Site Manager         | SKA Madya
3   | [Nama]         | Quality Control      | SKA Madya
4   | [Nama]         | K3 Officer           | AK3 Umum
5   | [Nama]         | Surveyor             | SKA Muda
6   | [Nama]         | Pelaksana Lapangan   | SKT

Catatan: Personil sesuai dengan persyaratan tender
`,

    "DAFTAR PERALATAN": `
DAFTAR PERALATAN UTAMA

No. | Jenis Peralatan    | Kapasitas    | Jumlah | Status
----|--------------------|--------------| -------|--------
1   | Excavator          | 0.8 - 1 m3   | [Unit] | Milik/Sewa
2   | Dump Truck         | 6 - 8 ton    | [Unit] | Milik/Sewa
3   | Concrete Mixer     | 0.5 m3       | [Unit] | Milik/Sewa
4   | Crane              | 25 ton       | [Unit] | Milik/Sewa
5   | Generator Set      | 50 KVA       | [Unit] | Milik/Sewa

Catatan: Peralatan sesuai kebutuhan proyek
`,

    "RINCIAN HARGA PENAWARAN": `
RINCIAN HARGA PENAWARAN

Nama Pekerjaan: ${doc.projectName}
Lokasi: ${doc.projectLocation || "[Lokasi]"}

No. | Uraian Pekerjaan              | Jumlah Harga
----|-------------------------------|-------------------
1   | Pekerjaan Persiapan          | Rp [Nominal]
2   | Pekerjaan Tanah              | Rp [Nominal]
3   | Pekerjaan Struktur           | Rp [Nominal]
4   | Pekerjaan Arsitektur         | Rp [Nominal]
5   | Pekerjaan MEP                | Rp [Nominal]
----|-------------------------------|-------------------
    | SUB TOTAL                    | Rp [Nominal]
    | PPN 11%                      | Rp [Nominal]
----|-------------------------------|-------------------
    | TOTAL PENAWARAN              | ${doc.projectValue || "Rp [Nominal]"}

Terbilang: [Nominal dalam huruf]
`,

    "ANALISA HARGA SATUAN": `
ANALISA HARGA SATUAN

Contoh: Pekerjaan Beton K-300 per m3

A. BAHAN
   - Semen PC 50 kg     : 9.00 zak x Rp [Harga] = Rp [Jumlah]
   - Pasir Beton        : 0.52 m3 x Rp [Harga] = Rp [Jumlah]
   - Kerikil/Split      : 0.78 m3 x Rp [Harga] = Rp [Jumlah]
   - Air                : 215 ltr x Rp [Harga] = Rp [Jumlah]
   
   TOTAL BAHAN                               = Rp [Jumlah]

B. UPAH
   - Pekerja            : 1.65 OH x Rp [Harga] = Rp [Jumlah]
   - Tukang             : 0.28 OH x Rp [Harga] = Rp [Jumlah]
   - Mandor             : 0.08 OH x Rp [Harga] = Rp [Jumlah]
   
   TOTAL UPAH                                = Rp [Jumlah]

   TOTAL A + B                               = Rp [Jumlah]
   OVERHEAD & PROFIT (15%)                   = Rp [Jumlah]
   ─────────────────────────────────────────────────────────
   HARGA SATUAN PEKERJAAN                    = Rp [Jumlah]/m3
`,

    "REKAPITULASI BIAYA": `
REKAPITULASI BIAYA PENAWARAN

Proyek: ${doc.projectName}

1. Biaya Langsung (Direct Cost)
   - Material                     : Rp [Nominal]
   - Upah Tenaga Kerja           : Rp [Nominal]
   - Peralatan                   : Rp [Nominal]
   ────────────────────────────────────────────
   Sub Total Biaya Langsung      : Rp [Nominal]

2. Biaya Tidak Langsung (Indirect Cost)
   - Overhead Kantor              : Rp [Nominal]
   - Biaya Mobilisasi            : Rp [Nominal]
   - Jaminan Bank                : Rp [Nominal]
   - Asuransi                    : Rp [Nominal]
   ────────────────────────────────────────────
   Sub Total Biaya Tidak Langsung: Rp [Nominal]

3. Keuntungan (Profit)           : Rp [Nominal]

   ════════════════════════════════════════════
   TOTAL SEBELUM PPN             : Rp [Nominal]
   PPN 11%                       : Rp [Nominal]
   ════════════════════════════════════════════
   TOTAL PENAWARAN               : ${doc.projectValue || "Rp [Nominal]"}
`,

    "SURAT KUASA": `
SURAT KUASA

Yang bertanda tangan di bawah ini:

Nama           : ${doc.directorName || "[Nama Direktur]"}
Jabatan        : Direktur
Perusahaan     : ${doc.companyName || "[Nama Perusahaan]"}
Alamat         : ${doc.companyAddress || "[Alamat]"}

Dengan ini memberikan kuasa kepada:

Nama           : [Nama Penerima Kuasa]
Jabatan        : [Jabatan]
No. KTP        : [Nomor KTP]

Untuk menghadiri dan menandatangani dokumen yang diperlukan sehubungan 
dengan proses pengadaan ${doc.projectName}.

Kuasa ini diberikan untuk digunakan sebagaimana mestinya.
`,

    "SURAT PERNYATAAN": `
SURAT PERNYATAAN

Yang bertanda tangan di bawah ini:

Nama           : ${doc.directorName || "[Nama Direktur]"}
Jabatan        : Direktur
Perusahaan     : ${doc.companyName || "[Nama Perusahaan]"}
Alamat         : ${doc.companyAddress || "[Alamat]"}
NPWP           : ${doc.npwp || "[NPWP]"}

Dengan ini menyatakan bahwa:

1. Badan usaha yang kami wakili tidak dalam pengawasan pengadilan
2. Kegiatan usaha badan usaha tidak sedang dihentikan
3. Badan usaha tidak sedang menjalani sanksi pidana
4. Badan usaha dan pengurus tidak dalam daftar hitam
5. Data-data yang disampaikan adalah benar dan dapat dipertanggungjawabkan

Apabila dikemudian hari ditemui bahwa pernyataan ini tidak benar, kami 
bersedia dituntut sesuai peraturan yang berlaku.

Demikian surat pernyataan ini dibuat dengan sebenarnya.
`,
  };

  return templates[section] || `\n[Isi dokumen ${section} akan dilengkapi sesuai kebutuhan proyek]\n`;
}
