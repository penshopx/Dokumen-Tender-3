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
      badge: "Platform Layanan Dokumen & Konsultasi Usaha #1",
      title: "Jasa & Konsultasi Dokumen Legalitas, Perizinan, Sertifikasi & Tender",
      subtitle: "Kami membantu badan usaha dan tenaga ahli dalam pengurusan dokumen legalitas usaha, perizinan, sertifikasi SBU & SKK, dokumen tender, hingga dokumen proyek — cepat, tepat, dan terverifikasi.",
      primaryButtonText: "Lihat Layanan Kami",
      secondaryButtonText: "Konsultasi Gratis",
      backgroundImage: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=2070&auto=format&fit=crop",
      isActive: true,
    });
  }

  // Seed Modules — 6 Layanan Inti
  const existingModules = await storage.getModules();
  if (existingModules.length === 0) {
    const modulesData = [
      {
        icon: "Building2",
        title: "Legalitas Usaha",
        description: "Pengurusan dokumen pendirian dan legalitas badan usaha secara lengkap dan terverifikasi.",
        features: ["Pendirian PT, CV, & Firma", "Pengurusan NIB melalui OSS", "NPWP Badan Usaha", "Akta notaris & pengesahan Kemenkumham", "Perubahan anggaran dasar"],
        type: "featured",
        featuredLabel: "WAJIB",
        anchorId: "mod-legalitas",
        sortOrder: 1,
      },
      {
        icon: "ShieldCheck",
        title: "Perizinan Usaha",
        description: "Pengurusan izin operasional, izin lingkungan, dan perizinan sektor khusus jasa konstruksi.",
        features: ["SIUJK & IUJK Konstruksi", "Izin lingkungan & AMDAL", "Izin operasional daerah", "OSS — sistem perizinan online", "Pembaruan & perpanjangan izin"],
        type: "featured",
        featuredLabel: "PRIORITAS",
        anchorId: "mod-perizinan",
        sortOrder: 2,
      },
      {
        icon: "Award",
        title: "Sertifikasi Badan Usaha (SBU)",
        description: "Pengurusan SBU konstruksi di LPJK untuk kontraktor, konsultan, dan spesialis.",
        features: ["SBU Kontraktor (Sipil, Arsitektur, ME)", "SBU Konsultan Perencana & Pengawas", "Grading & klasifikasi kualifikasi", "Renewal & upgrade SBU", "Integrasi data SIKI LPJK"],
        type: "featured",
        featuredLabel: "UNGGULAN",
        anchorId: "mod-sbu",
        sortOrder: 3,
      },
      {
        icon: "GraduationCap",
        title: "Sertifikasi Kompetensi (SKK)",
        description: "Pengurusan Sertifikat Kompetensi Kerja (SKK) untuk tenaga ahli dan tenaga terampil konstruksi.",
        features: ["SKK Tenaga Ahli (SKA)", "SKK Tenaga Terampil (SKT)", "Uji kompetensi LSP", "Perpanjangan & upgrade SKK", "Integrasi SIKI & portal LPJK"],
        type: "default",
        anchorId: "mod-skk",
        sortOrder: 4,
      },
      {
        icon: "FileText",
        title: "Dokumen Tender",
        description: "Generate dan review dokumen penawaran tender secara otomatis sesuai regulasi pengadaan.",
        features: ["Dokumen administrasi penawaran", "Spesifikasi teknis & metodologi", "Daftar kuantitas & harga (BOQ)", "RAB & analisis harga satuan", "Checklist kepatuhan Perpres 46/2025"],
        type: "featured",
        featuredLabel: "AI-POWERED",
        anchorId: "mod-tender",
        sortOrder: 5,
      },
      {
        icon: "FolderOpen",
        title: "Dokumen Proyek",
        description: "Penyiapan dan pengelolaan dokumen proyek dari kontrak hingga laporan akhir.",
        features: ["Kontrak kerja & addendum", "Berita acara kemajuan pekerjaan", "Laporan harian, mingguan, & bulanan", "As-built drawing & dokumen serah terima", "Klaim dan dokumen sengketa proyek"],
        type: "default",
        anchorId: "mod-proyek",
        sortOrder: 6,
      },
    ];
    for (const mod of modulesData) {
      await storage.createModule({ ...mod, isActive: true });
    }
  }

  // Seed User Roles — klien yang dilayani
  const existingRoles = await storage.getUserRoles();
  if (existingRoles.length === 0) {
    const rolesData = [
      { icon: "Building2", title: "BUJK / Kontraktor", subtitle: "Badan Usaha Jasa Konstruksi", sortOrder: 1 },
      { icon: "UserCheck", title: "Konsultan & Perencana", subtitle: "Pengawas & Perencana Proyek", sortOrder: 2 },
      { icon: "GraduationCap", title: "Tenaga Ahli", subtitle: "Profesional Bersertifikat", sortOrder: 3 },
      { icon: "Landmark", title: "Instansi Pemerintah", subtitle: "Owner & Pemberi Tugas", sortOrder: 4 },
      { icon: "Briefcase", title: "Developer / Swasta", subtitle: "Pengembang & Investor", sortOrder: 5 },
    ];
    for (const role of rolesData) {
      await storage.createUserRole({ ...role, isActive: true });
    }
  }

  // Seed Benefits
  const existingBenefits = await storage.getBenefits();
  if (existingBenefits.length === 0) {
    const benefitsData = [
      { text: "Tim konsultan berpengalaman di bidang hukum konstruksi & perizinan.", sortOrder: 1 },
      { text: "Proses terdigitalisasi — pantau status dokumen secara real-time.", sortOrder: 2 },
      { text: "Jaminan dokumen sesuai regulasi terbaru (UUJK, Perpres, Permen PUPR).", sortOrder: 3 },
      { text: "AI-powered: generate draft dokumen lebih cepat dengan OpenClaw.", sortOrder: 4 },
      { text: "Layanan end-to-end: dari pengumpulan data hingga dokumen jadi & terverifikasi.", sortOrder: 5 },
      { text: "Reminder otomatis masa berlaku sertifikat dan izin usaha.", sortOrder: 6 },
    ];
    for (const benefit of benefitsData) {
      await storage.createBenefit({ ...benefit, isActive: true });
    }
  }

  // Seed CTA Content
  const existingCta = await storage.getCtaContent();
  if (!existingCta) {
    await storage.createCtaContent({
      title: "Butuh Bantuan Dokumen Usaha Konstruksi?",
      subtitle: "Kami siap membantu dari legalitas, perizinan, SBU, SKK, hingga dokumen tender dan proyek. Konsultasi awal gratis.",
      primaryButtonText: "Mulai Konsultasi Gratis",
      secondaryButtonText: "Lihat Semua Layanan",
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

  // ─── CHAT AI ─────────────────────────────────────────────────────────────────

  app.post("/api/chat", async (req: any, res) => {
    try {
      const { message, history = [] } = req.body;
      if (!message || typeof message !== "string") {
        return res.status(400).json({ message: "Pesan tidak boleh kosong" });
      }

      const q = message.toLowerCase().trim();
      const rawMsg = message.trim();

      // ─── Konteks dari riwayat percakapan ───────────────────────────────
      const lastAssistant = [...history].reverse().find((h: any) => h.role === "assistant")?.content || "";
      const lastUser = [...history].reverse().find((h: any) => h.role === "user")?.content?.toLowerCase() || "";
      const historyTopics = (lastAssistant + " " + lastUser).toLowerCase();

      // ─── Deteksi Intent Pembuatan Dokumen (TASK) ───────────────────────
      const draftTriggers = ["buatkan", "bikinkan", "tolong buat", "tolong buatkan", "draft", "generate", "bisa buat", "bisa buatkan", "coba buat", "tulis", "tuliskan", "contoh surat", "contoh dokumen", "template", "format dokumen", "addendum", "surat kuasa", "kuasa direktur"];
      const isDraftIntent = draftTriggers.some(t => q.includes(t));

      // ─── Koreksi Umum (Misconception) ─────────────────────────────────
      const corrections: Array<{ trigger: string[]; response: string }> = [
        {
          trigger: ["ska ", "perpanjang ska", "buat ska", "urus ska", "daftar ska"],
          response: `Boleh saya luruskan sedikit, dengan hormat — istilah **SKA (Sertifikat Keahlian)** sudah tidak berlaku sejak diterbitkannya SK Dirjen Bina Konstruksi No. 114 Tahun 2024. Sekarang semua sertifikasi tenaga kerja konstruksi menggunakan satu nomenklatur saja, yaitu **SKK (Sertifikat Kompetensi Kerja)**.

Jadi kalau yang dimaksud adalah sertifikasi untuk tenaga ahli (S1/D4 ke atas), itu sekarang disebut **SKK Tenaga Ahli** dengan jenjang 6 (Ahli Muda), 7 (Ahli Madya), atau 8 (Ahli Utama) — tergantung pendidikan dan pengalaman kerja.

Apakah yang ingin diurus itu SKK untuk diri sendiri, atau SKK untuk kebutuhan pengurusan SBU perusahaan?`
        },
        {
          trigger: ["skt ", "perpanjang skt", "buat skt", "urus skt", "daftar skt"],
          response: `Izinkan saya meluruskan — istilah **SKT (Sertifikat Keterampilan)** sudah tidak berlaku lagi. Berdasarkan SK Dirjen Bina Konstruksi No. 114 Tahun 2024, semuanya kini menggunakan **SKK (Sertifikat Kompetensi Kerja)**.

Untuk tenaga terampil (lulusan SMK/SMA), sekarang disebut **SKK Tenaga Terampil** dengan jenjang 1 sampai 5, tergantung bidang dan tingkat keahliannya — mulai dari operator dasar hingga supervisor lapangan.

Bidang atau jabatan kerja apa yang ingin disertifikasi?`
        },
        {
          trigger: ["tender di bawah 200", "tender 200 juta", "tender 150 juta", "tender 100 juta", "tender 50 juta", "tender di bawah 400", "tender 300 juta", "tender 350 juta", "tender 400 juta"],
          response: `Perlu saya luruskan — berdasarkan **Perpres 46/2025** yang berlaku sejak 30 April 2025, batas **Pengadaan Langsung untuk pekerjaan konstruksi** adalah **Rp 400 juta** (naik dari sebelumnya Rp 200 juta).

Ini berarti:
- **Pekerjaan konstruksi ≤ Rp 400 juta** → Pengadaan Langsung (PL) — tanpa lelang formal
- **Pekerjaan konstruksi > Rp 400 juta** → Tender / Lelang resmi
- **Non-konstruksi** → PL tetap Rp 200 juta

Pengadaan Langsung cukup meminta penawaran dari 1–3 penyedia yang dianggap mampu, prosesnya jauh lebih sederhana dibanding tender formal.

Apakah proyek yang sedang dikejar masuk kategori PL atau sudah di atas Rp 400 juta?`
        },
        {
          trigger: ["perpres 16", "perpres 12/2021", "perpres 12 2021"],
          response: `Sedikit catatan — **Perpres 16/2018** dan **Perpres 12/2021** sudah tidak berlaku lagi. Regulasi pengadaan yang saat ini berlaku adalah **Perpres 46/2025**, yang resmi menggantikan keduanya (berlaku sejak April 2025).

Beberapa perubahan penting di Perpres 46/2025:
- Batas **Pengadaan Langsung konstruksi naik ke Rp 400 juta** (non-konstruksi tetap Rp 200 juta)
- Penguatan e-purchasing via katalog elektronik LKPP
- Penyederhanaan prosedur administrasi kualifikasi
- Penguatan peran e-procurement (SPSE/LPSE)

Apakah ada ketentuan spesifik dari Perpres lama yang ingin dicek apakah masih berlaku atau sudah berubah?`
        },
        {
          trigger: ["permen pupr 8/2022", "permen pupr no 8", "sbu permen pupr 8"],
          response: `Perlu diinformasikan bahwa **Permen PUPR No. 8/2022** tentang SBU sudah digantikan oleh **Permen PU No. 6 Tahun 2025**. Regulasi inilah yang sekarang menjadi acuan untuk proses sertifikasi, klasifikasi, dan penerbitan SBU oleh LSBU — yang dilisensi LPJK dan diakreditasi KAN.

Jika ada dokumen atau proses yang masih mengacu ke Permen PUPR 8/2022, sebaiknya segera disesuaikan karena beberapa persyaratan teknis berubah.

Ada hal spesifik terkait SBU yang ingin ditanyakan lebih lanjut?`
        },
        {
          trigger: ["izin lingkungan", "izin amdal", "izin ukl upl", "izin pplh", "surat izin lingkungan"],
          response: `Perlu saya luruskan — sejak **UU Cipta Kerja (UU No. 11 Tahun 2020)** dan **PP No. 22 Tahun 2021**, istilah "Izin Lingkungan" sudah tidak ada lagi.

Sebagai gantinya, sekarang sistemnya adalah:

- **Persetujuan Lingkungan** (bukan Izin Lingkungan) — merupakan bagian dari Perizinan Berusaha (NIB) via OSS, bukan produk tersendiri
- **AMDAL/UKL-UPL/SPPL** masih tetap ada sebagai dokumen kajian lingkungan, tapi hasilnya berupa **Persetujuan Lingkungan** yang terintegrasi di NIB

Jadi kalau ada pihak yang masih menyebut "Izin Lingkungan", itu mengacu ke regulasi lama (sebelum 2021). Regulasi yang berlaku sekarang adalah PP 22/2021.

Yang sedang diproses untuk kegiatan/proyek apa?`
        },
        {
          trigger: ["amdal tidak perlu", "amdal opsional", "proyek kecil tidak amdal", "konstruksi tanpa amdal"],
          response: `Perlu dicermati — tidak semua proyek butuh AMDAL, tapi **semua kegiatan usaha wajib memiliki dokumen lingkungan** dalam salah satu dari 3 tingkatan berdasarkan **PermenLHK No. 4 Tahun 2021**:

- **AMDAL** → dampak penting (proyek besar, berisiko tinggi)
- **UKL-UPL** → dampak menengah
- **SPPL (Surat Pernyataan Pengelolaan Lingkungan)** → skala sangat kecil

Jadi "tidak perlu AMDAL" bukan berarti bebas dari kewajiban dokumen lingkungan. Yang benar adalah "cukup UKL-UPL" atau "cukup SPPL" — tergantung skala dan jenis kegiatannya.

Jenis proyek atau kegiatan yang sedang direncanakan?`
        },
        {
          trigger: ["skk untuk listrik", "skk ketenagalistrikan", "skk untuk kontraktor listrik", "pakai skk untuk pekerjaan listrik"],
          response: `Perlu saya luruskan — untuk pekerjaan di **sektor ketenagalistrikan (ESDM)**, sertifikasi yang dibutuhkan bukan SKK, melainkan **SKTTK (Sertifikat Kompetensi Tenaga Teknik Ketenagalistrikan)**.

Perbedaannya:
- **SKK** (Sertifikat Kompetensi Kerja) → domain **Kementerian PUPR/LPJK**, untuk tenaga konstruksi umum (sipil, arsitektur, mekanikal gedung, dll). Diterbitkan LSP, dilisensi BNSP.
- **SKTTK** → domain **Kementerian ESDM / Ditjen Gatrik**, untuk tenaga teknik ketenagalistrikan (pembangkit, transmisi, distribusi, instalasi listrik). Diterbitkan LSK, dilisensi ESDM.

Badan usaha yang mengerjakan instalasi ketenagalistrikan perlu **SBUJPTL** (bukan SBU PUPR) dan tenaga tekniknya harus punya **SKTTK** (bukan SKK).

Bidang pekerjaan listrik yang sedang dijalani apa? Pembangkitan, distribusi, atau instalasi pemanfaatan?`
        },
        {
          trigger: ["sbu untuk listrik", "sbu untuk ketenagalistrikan", "sbu lpjk untuk pekerjaan listrik"],
          response: `Ada hal penting yang perlu diluruskan — untuk pekerjaan di **sektor ketenagalistrikan**, sertifikat badan usaha yang dibutuhkan bukan SBU LPJK (PUPR), melainkan **SBUJPTL (Sertifikat Badan Usaha Jasa Penunjang Tenaga Listrik)** yang diterbitkan di bawah regulasi **Kementerian ESDM**.

Pengajuan SBUJPTL dilakukan lewat portal **SIUJANG GATRIK** (siujang.esdm.go.id), dan tenaga tekniknya wajib punya **SKTTK** (bukan SKK).

Kecuali — kalau pekerjaan listriknya adalah bagian dari konstruksi bangunan gedung (misalnya instalasi listrik dalam gedung yang disubkontrakan), maka SBU PUPR dengan subklasifikasi ME (Mekanikal-Elektrikal) bisa relevan juga.

Jenis pekerjaan listrik yang dimaksud seperti apa?`
        },
        {
          trigger: ["sbu dari lpjk", "lpjk terbitkan sbu", "lpjk keluarkan sbu", "sbu dikeluarkan lpjk", "diterbitkan lpjk"],
          response: `Perlu saya luruskan dengan hormat — **LPJK tidak langsung menerbitkan SBU**.

Yang menerbitkan SBU adalah **LSBU (Lembaga Sertifikasi Badan Usaha)**. LPJK berperan sebagai **pemberi lisensi** kepada LSBU, bukan sebagai penerbit SBU-nya.

Rantai kelembagaan yang benar:
- **KAN** (Komite Akreditasi Nasional) → mengakreditasi LSBU
- **LPJK** (di bawah Kementerian PUPR) → melisensikan LSBU
- **Asosiasi BUJK Terakreditasi** → membentuk LSBU
- **LSBU** → menerbitkan SBU kepada badan usaha

LPJK juga mengelola portal **SIKI** sebagai sistem informasi sertifikasi, sehingga SBU terbit terintegrasi ke dalam ekosistem data LPJK — yang mungkin menimbulkan kesan bahwa LPJK-lah yang menerbitkan.

Ada pertanyaan lain seputar SBU?`
        },
        {
          trigger: ["sbu dari asosiasi", "sbu dikeluarkan asosiasi", "sbu dari gapensi", "sbu dari inkindo"],
          response: `Informasi ini perlu diluruskan agar tidak keliru — rantai kelembagaan SBU itu cukup spesifik.

**SBU diterbitkan oleh LSBU** (Lembaga Sertifikasi Badan Usaha), bukan langsung oleh asosiasi dan bukan langsung oleh LPJK. LSBU ini dibentuk oleh **Asosiasi Badan Usaha yang Terakreditasi**, kemudian mendapat **lisensi dari LPJK** (di bawah Kementerian PUPR), dan **diakreditasi oleh KAN** (Komite Akreditasi Nasional).

Jadi rantainya: **KAN** (akreditasi LSBU) → **LPJK** (lisensi LSBU) → **Asosiasi BUJK** (membentuk LSBU) → **LSBU** (menerbitkan SBU ke badan usaha).

Peran badan usaha? Mendaftar ke asosiasi, lalu mengajukan ke LSBU yang terafiliasi asosiasi tersebut, dengan portal administrasi terintegrasi ke sistem SIKI LPJK.

Apakah sudah terdaftar di asosiasi BUJK yang terakreditasi?`
        },
      ];

      // ─── Template Dokumen untuk Draft Intent ──────────────────────────
      const draftTemplates: Record<string, { trigger: string[]; answer: string }> = {
        surat_penawaran: {
          trigger: ["surat penawaran", "penawaran harga", "draft penawaran", "template penawaran"],
          answer: `Tentu, berikut **draft kerangka Surat Penawaran** yang bisa Anda sesuaikan:

---
**KOP SURAT PERUSAHAAN**

*[Kota], [Tanggal]*

Kepada Yth.
**Kelompok Kerja Pengadaan / Panitia Tender**
*[Nama Instansi/Proyek]*

Perihal: **Penawaran Harga Pekerjaan [Nama Pekerjaan]**

Dengan hormat,

Yang bertanda tangan di bawah ini:
- **Nama** : [Nama Direktur]
- **Jabatan** : Direktur / Kuasa Direktur
- **Perusahaan** : [Nama PT/CV]
- **Alamat** : [Alamat Lengkap]
- **No. Telp** : [Nomor]
- **NPWP** : [Nomor NPWP]

Dengan ini mengajukan penawaran untuk pekerjaan **[Nama Pekerjaan]** sebesar:

> **Rp [Jumlah] ([Terbilang])**
> *Sudah termasuk PPN 11%*

Penawaran ini berlaku selama **[30/45/60] hari kalender** sejak tanggal pembukaan penawaran.

Bersama surat ini kami lampirkan:
1. Jaminan Penawaran dari [Nama Bank/Asuransi]
2. Dokumen administrasi sesuai persyaratan
3. Dokumen teknis (Metode Pelaksanaan, RK3K, Jadwal)
4. Dokumen kualifikasi (SBU, NPWP, NIB, dll)

Demikian penawaran ini kami sampaikan. Atas perhatian Bapak/Ibu, kami ucapkan terima kasih.

Hormat kami,
**[Nama Perusahaan]**

*[Tanda Tangan & Stempel]*

**[Nama Direktur]**
Direktur Utama
---

Silakan isi bagian dalam tanda kurung siku [ ] dengan data yang sesuai. Butuh bagian tertentu yang diperjelas atau dimodifikasi?`
        },
        pakta_integritas: {
          trigger: ["pakta integritas", "draft pakta", "template pakta"],
          answer: `Berikut **draft Pakta Integritas** sesuai ketentuan Perpres 46/2025:

---
**PAKTA INTEGRITAS**

Saya yang bertanda tangan di bawah ini:
- **Nama** : [Nama Lengkap]
- **Jabatan** : [Jabatan dalam Perusahaan]
- **Bertindak untuk dan atas nama** : [Nama Perusahaan]

Dalam rangka pengadaan **[Nama Pekerjaan/Paket]** pada **[Nama Satuan Kerja/Instansi]**, dengan ini menyatakan bahwa saya:

1. **Tidak akan** melakukan praktik korupsi, kolusi, dan nepotisme (KKN);
2. **Tidak akan** menawarkan, menerima, atau menjanjikan untuk memberi atau menerima hadiah, imbalan, komisi, rabat, dan berupa apa pun dari atau kepada siapapun yang diketahui atau patut diduga berkaitan dengan pengadaan ini;
3. **Tidak akan** melakukan kecurangan dan/atau pemalsuan dokumen dalam proses pengadaan;
4. **Tidak akan** melakukan praktik persaingan tidak sehat yang merugikan pihak lain;
5. **Bersedia dikenakan sanksi** administratif, sanksi pencantuman dalam Daftar Hitam, gugatan secara perdata, dan/atau pelaporan secara pidana kepada pihak berwenang jika terbukti melanggar pernyataan ini.

*[Kota], [Tanggal]*

Yang membuat pernyataan,

*(Materai Rp 10.000)*

**[Nama Direktur]**
[Jabatan]
---

Dokumen ini ditandatangani di atas materai Rp 10.000 oleh direktur atau penerima kuasa. Ada yang perlu disesuaikan?`
        },
        surat_pernyataan: {
          trigger: ["surat pernyataan", "pernyataan tidak pailit", "pernyataan tidak blacklist", "pernyataan sanggup"],
          answer: `Berikut **draft Surat Pernyataan** yang umum dibutuhkan dalam dokumen tender:

---
**SURAT PERNYATAAN**

Yang bertanda tangan di bawah ini:
- **Nama** : [Nama Direktur/Kuasa]
- **Jabatan** : Direktur Utama / Direktur
- **Perusahaan** : [Nama PT/CV]
- **Alamat** : [Alamat Perusahaan]
- **NPWP** : [Nomor NPWP]

Dengan ini menyatakan dengan sesungguhnya bahwa perusahaan kami:

1. ☑ **Tidak sedang dalam proses pailit** atau dalam pengawasan pengadilan;
2. ☑ **Tidak sedang dihukum berdasarkan putusan pengadilan** yang berkekuatan hukum tetap;
3. ☑ **Tidak masuk dalam Daftar Hitam** (blacklist) LKPP maupun instansi pemerintah manapun;
4. ☑ **Tidak sedang dalam sengketa** hukum yang dapat mempengaruhi kemampuan usaha;
5. ☑ **Seluruh dokumen dan data** yang kami sampaikan adalah benar dan dapat dipertanggungjawabkan;
6. ☑ **Sanggup menyelesaikan pekerjaan** sesuai spesifikasi, waktu, dan nilai yang tertera dalam dokumen penawaran.

Apabila pernyataan di atas terbukti tidak benar, kami bersedia menerima sanksi sesuai ketentuan yang berlaku.

*[Kota], [Tanggal]*

Yang membuat pernyataan,

*(Materai Rp 10.000)*

**[Nama Direktur]**
Direktur Utama
---

Apakah perlu ditambahkan poin pernyataan lainnya sesuai syarat dokumen tender yang diikuti?`
        },
        metode_pelaksanaan: {
          trigger: ["metode pelaksanaan", "draft metode", "template metode"],
          answer: `Berikut **kerangka Metode Pelaksanaan** untuk pekerjaan konstruksi:

---
**METODE PELAKSANAAN PEKERJAAN**
**[Nama Pekerjaan] — [Nama Perusahaan]**

**1. PEMAHAMAN TERHADAP PEKERJAAN**
Kami telah memahami ruang lingkup pekerjaan [nama pekerjaan] yang meliputi [uraian singkat]. Pekerjaan akan dilaksanakan di [lokasi] selama [durasi] hari kalender.

**2. TAHAPAN PELAKSANAAN**

*A. Persiapan (Minggu 1–2):*
- Mobilisasi personel inti dan peralatan utama
- Pemasangan papan nama proyek dan direksi keet
- Pengukuran dan pematokan (setting out)
- Pembuatan shop drawing

*B. Pekerjaan Utama (Minggu 3–[X]):*
- [Tahap 1]: [Uraian]
- [Tahap 2]: [Uraian]
- [Tahap 3]: [Uraian]

*C. Finishing & Pembersihan (Minggu [X–Y]):*
- Pekerjaan perapian dan finishing
- Uji coba dan komisioning (jika ada)
- Pembersihan lokasi

**3. PERSONEL KUNCI**
| Jabatan | Nama | SKK | Pengalaman |
|---------|------|-----|------------|
| PM | [Nama] | SKK Jenjang 7 | [X] tahun |
| Site Manager | [Nama] | SKK Jenjang 6 | [X] tahun |
| Ahli K3 | [Nama] | SKK K3 Jenjang 6 | [X] tahun |

**4. PERALATAN UTAMA**
- [Nama alat] — [jumlah] unit — [status: milik/sewa]

**5. RENCANA K3**
Akan mengacu pada RK3K yang terlampir. APD wajib digunakan seluruh pekerja. Safety briefing dilakukan setiap hari sebelum kerja dimulai.

**6. PENGENDALIAN MUTU**
Inspeksi pekerjaan dilakukan per tahap sesuai QA/QC plan. Material diuji sebelum digunakan.
---

Ingin saya bantu kembangkan salah satu bagiannya lebih detail?`
        },
        rk3k: {
          trigger: ["rk3k", "rencana k3k", "rencana k3 kontrak", "draft rk3k", "template rk3k"],
          answer: `Berikut **kerangka RK3K (Rencana Keselamatan Konstruksi Kontrak)** sesuai Permen PUPR 10/2021:

---
**RENCANA KESELAMATAN KONSTRUKSI KONTRAK (RK3K)**
**Pekerjaan: [Nama Pekerjaan]**
**Perusahaan: [Nama PT/CV]**

**BAB I — KEBIJAKAN K3**
Kami berkomitmen untuk melaksanakan pekerjaan dengan mengutamakan Keselamatan dan Kesehatan Kerja (K3) sesuai peraturan yang berlaku. Tidak ada pekerjaan yang begitu penting sehingga harus mengorbankan keselamatan.

**BAB II — IDENTIFIKASI BAHAYA, PENILAIAN RISIKO & PENGENDALIAN**
| No | Uraian Pekerjaan | Identifikasi Bahaya | Tingkat Risiko | Pengendalian |
|----|-----------------|-------------------|----------------|--------------|
| 1 | [Pekerjaan galian] | Longsor, tertimbun | Tinggi | Turap, SOP galian |
| 2 | [Pekerjaan beton] | Terjatuh, terkena percikan | Sedang | APD, pengaman |
| 3 | [Pekerjaan rangka baja] | Jatuh dari ketinggian | Tinggi | Harness, safety net |

**BAB III — RENCANA TINDAK K3**
- Safety briefing: setiap hari, pukul 07.00 sebelum mulai kerja
- Inspeksi K3: mingguan oleh Ahli K3
- Pelatihan K3: dilaksanakan di awal proyek

**BAB IV — APD WAJIB**
Helm ✓ | Sepatu safety ✓ | Rompi ✓ | Sarung tangan ✓ | Kacamata ✓

**BAB V — PENANGANAN DARURAT**
RS terdekat: [Nama RS] — [Jarak/waktu tempuh]
Nomor darurat: [No. Polisi, Pemadam, RS]
Koordinator K3: [Nama] — [No. HP]

**BAB VI — PEMANTAUAN & EVALUASI**
Laporan K3 dibuat mingguan. Near miss wajib dilaporkan dalam 24 jam.
---

Template ini bisa dikembangkan sesuai jenis dan risiko pekerjaan spesifik. Mau saya bantu lengkapi bagian risiko untuk pekerjaan tertentu?`
        },
        berita_acara: {
          trigger: ["berita acara", "ba serah terima", "bast", "ba pho", "ba kemajuan", "draft berita acara"],
          answer: `Berikut **draft Berita Acara Serah Terima Pertama (PHO)**:

---
**BERITA ACARA SERAH TERIMA PERTAMA (PHO)**
**Nomor: [No. BA] / [Tahun]**

Pada hari ini, **[Hari], [Tanggal]**, kami yang bertanda tangan di bawah ini:

**Pihak Pertama (Pengguna Jasa / PPK):**
- Nama : [Nama PPK]
- Jabatan : Pejabat Pembuat Komitmen
- Satuan Kerja : [Nama Satker]

**Pihak Kedua (Penyedia Jasa / Kontraktor):**
- Nama : [Nama Direktur]
- Jabatan : Direktur Utama
- Perusahaan : [Nama PT]

Menyatakan bahwa **Pihak Kedua** telah menyelesaikan pekerjaan:

> **Nama Pekerjaan** : [Nama Pekerjaan]
> **Nomor Kontrak** : [No. Kontrak] tanggal [Tanggal]
> **Nilai Kontrak** : Rp [Nilai] ([Terbilang])
> **Tanggal Mulai** : [Tanggal SPMK]
> **Tanggal Selesai** : [Tanggal Penyelesaian]

Setelah dilakukan pemeriksaan bersama oleh Panitia Penerima Hasil Pekerjaan (PPHP), dinyatakan bahwa pekerjaan telah selesai **[100% / sesuai kontrak]** dan dapat diserahterimakan dengan catatan:
- [Catatan jika ada, atau tulis "Tidak ada catatan"]

Dengan ditandatanganinya berita acara ini, dimulailah **masa pemeliharaan** selama **[180/365] hari kalender** terhitung sejak tanggal ini.

Demikian berita acara ini dibuat untuk dipergunakan sebagaimana mestinya.

**Pihak Pertama,** &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **Pihak Kedua,**

*(Tanda tangan & Stempel)* &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; *(Tanda tangan & Stempel)*

[Nama PPK] &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; [Nama Direktur]
---

Perlu draft Berita Acara jenis lain — seperti BA Kemajuan Pekerjaan atau BA FHO (serah terima akhir)?`
        },
        spmk: {
          trigger: ["spmk", "surat perintah mulai kerja", "draft spmk", "template spmk"],
          answer: `Berikut **draft SPMK (Surat Perintah Mulai Kerja)**:

---
**SURAT PERINTAH MULAI KERJA (SPMK)**
**Nomor: [No. SPMK] / [Kode Satker] / [Tahun]**

Yang bertanda tangan di bawah ini:
- **Nama** : [Nama PPK]
- **NIP** : [NIP]
- **Jabatan** : Pejabat Pembuat Komitmen
- **Satuan Kerja** : [Nama Satker]

Dengan ini memerintahkan kepada:
- **Nama** : [Nama Direktur]
- **Jabatan** : Direktur Utama
- **Perusahaan** : [Nama PT]
- **Alamat** : [Alamat]

Untuk segera melaksanakan pekerjaan:

> **Nama Pekerjaan** : [Nama Pekerjaan Lengkap]
> **Nomor Kontrak** : [No. Kontrak] tanggal [Tanggal]
> **Nilai Kontrak** : Rp [Nilai]
> **Waktu Pelaksanaan** : **[X] hari kalender**
> **Tanggal Mulai** : **[Tanggal]**
> **Tanggal Selesai** : **[Tanggal]**

Pelaksanaan pekerjaan agar mengacu pada:
1. Dokumen kontrak dan lampirannya
2. Spesifikasi teknis yang telah disepakati
3. RK3K (Rencana K3 Kontrak) yang telah disetujui
4. Peraturan perundang-undangan yang berlaku

*[Kota], [Tanggal SPMK]*

**Pejabat Pembuat Komitmen,**

*(Tanda tangan & Stempel)*

**[Nama PPK]**
NIP. [NIP]

Tembusan:
1. Atasan PPK
2. Bendahara Pengeluaran
3. Arsip
---

SPMK ditandatangani PPK dan diserahkan kepada kontraktor sebelum mobilisasi dimulai. Ada pertanyaan lain soal dokumen kontrak?`
        },
        addendum_kontrak: {
          trigger: ["addendum", "addendum kontrak", "draft addendum", "template addendum", "perubahan kontrak", "amandemen kontrak"],
          answer: `Berikut **draft Addendum Kontrak** (perubahan kontrak) yang bisa disesuaikan:

---
**ADDENDUM KONTRAK**
**Nomor: [No. Addendum] / [Kode Satker] / [Tahun]**

Pada hari ini, **[Hari], tanggal [Tanggal]**, kami yang bertanda tangan di bawah ini:

**Pihak Pertama (PPK):**
- Nama : [Nama PPK]
- Jabatan : Pejabat Pembuat Komitmen
- Satuan Kerja : [Nama Satker/Instansi]

**Pihak Kedua (Kontraktor):**
- Nama : [Nama Direktur]
- Jabatan : Direktur Utama
- Perusahaan : [Nama PT/CV]

Berdasarkan:
1. Kontrak asal No. [No. Kontrak] tanggal [Tanggal Kontrak]
2. [Dasar hukum addendum: force majeure / perubahan desain / addendum sebelumnya]

Sepakat untuk melakukan perubahan kontrak sebagai berikut:

**Pasal yang Diubah:**

| No | Uraian | Semula | Menjadi |
|----|--------|--------|---------|
| 1 | Nilai Kontrak | Rp [Nilai Awal] | Rp [Nilai Baru] |
| 2 | Waktu Pelaksanaan | [X] hari kalender | [Y] hari kalender |
| 3 | Tanggal Selesai | [Tanggal Asal] | [Tanggal Baru] |

**Alasan Perubahan:**
[Uraikan alasan teknis/non-teknis: perubahan volume pekerjaan / force majeure / perubahan desain / dll]

Ketentuan lain yang tidak berubah tetap mengacu pada kontrak asal dan adendum sebelumnya (jika ada).

Demikian addendum ini dibuat untuk dipergunakan sebagaimana mestinya.

**Pihak Pertama,** &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **Pihak Kedua,**

*(Tanda tangan & Stempel)* &nbsp; *(Tanda tangan & Stempel)*

**[Nama PPK]** &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **[Nama Direktur]**
---

Perlu saya bantu sesuaikan isi addendum sesuai situasi spesifik yang dihadapi?`
        },
        surat_kuasa: {
          trigger: ["surat kuasa", "draft surat kuasa", "template surat kuasa", "kuasa direktur", "penerima kuasa tender", "surat kuasa penandatanganan"],
          answer: `Berikut **draft Surat Kuasa** untuk keperluan tender atau penandatanganan dokumen:

---
**SURAT KUASA**
**No. [Nomor] / [Nama Perusahaan] / [Tahun]**

Yang bertanda tangan di bawah ini:

**Pemberi Kuasa:**
- Nama : [Nama Direktur Utama]
- Jabatan : Direktur Utama
- Perusahaan : [Nama PT/CV]
- Alamat : [Alamat Perusahaan]
- No. KTP : [Nomor KTP]

Dengan ini memberikan kuasa penuh kepada:

**Penerima Kuasa:**
- Nama : [Nama Penerima Kuasa]
- Jabatan : [Jabatan dalam Perusahaan]
- No. KTP : [Nomor KTP]

Untuk dan atas nama **[Nama Perusahaan]**, melakukan tindakan-tindakan berikut:

1. Menandatangani dokumen penawaran dan seluruh lampirannya dalam rangka pengadaan **[Nama Pekerjaan/Paket]** pada **[Nama Instansi]**
2. Mengikuti proses aanwijzing, pembukaan penawaran, dan klarifikasi teknis
3. Menandatangani kontrak apabila dinyatakan sebagai pemenang pengadaan
4. [Tambahkan kewenangan lain jika diperlukan]

Surat kuasa ini berlaku sejak ditandatangani sampai dengan selesainya proses pengadaan tersebut.

Demikian surat kuasa ini dibuat dengan sebenarnya untuk dipergunakan sebagaimana mestinya.

*[Kota], [Tanggal]*

| **Pemberi Kuasa,** | **Penerima Kuasa,** |
|---|---|
| *(Materai Rp 10.000)* | |
| **[Nama Direktur Utama]** | **[Nama Penerima Kuasa]** |
| Direktur Utama | [Jabatan] |
---

Perlu disesuaikan untuk keperluan spesifik — misalnya kuasa untuk LPSE, kuasa pembukaan rekening, atau kuasa ke notaris?`
        },
      };

      // ─── Knowledge Base Komprehensif DokumenTender ────────────────────
      const kb: Record<string, { keywords: string[]; answer: string }> = {
        sbu_gred: {
          keywords: ["gred sbu", "kualifikasi sbu", "k1 k2", "m1 m2", "b1 b2", "kecil menengah besar", "gred", "grednya", "sbu kontraktor", "klasifikasi sbu", "nilai paket sbu", "batas nilai proyek", "ekuitas sbu", "modal sbu"],
          answer: `SBU kontraktor punya **7 gred kualifikasi** (K1, K2, K3, M1, M2, B1, B2) berdasarkan **Permen PU No. 6 Tahun 2025**:

**KUALIFIKASI KECIL**
| Gred | Min. Ekuitas | Batas Nilai 1 Paket | Persyaratan SKK |
|------|-------------|---------------------|-----------------|
| **K1** | > Rp 300 juta | Maks Rp 1 miliar | PJT: Jenjang 6 (Ahli Muda); PJSK: Jenjang 6 per subklasifikasi |
| **K2** | > Rp 300 juta | Maks Rp 2,5 miliar | PJT: Jenjang 6; PJSK: Jenjang 6 per subklasifikasi |
| **K3** | > Rp 300 juta | Maks Rp 2,5 miliar | PJT: Jenjang 6; PJSK: Jenjang 6 per subklasifikasi |

**KUALIFIKASI MENENGAH**
| Gred | Min. Ekuitas | Batas Nilai 1 Paket | Persyaratan SKK |
|------|-------------|---------------------|-----------------|
| **M1** | > Rp 2 miliar | Maks Rp 10 miliar | PJT: Jenjang 7 (Ahli Madya); PJSK: Jenjang 7 per subklasifikasi |
| **M2** | > Rp 2 miliar | Maks Rp 50 miliar | PJT: Jenjang 7; PJSK: Jenjang 7–8 per subklasifikasi |

**KUALIFIKASI BESAR**
| Gred | Min. Ekuitas | Batas Nilai 1 Paket | Persyaratan SKK |
|------|-------------|---------------------|-----------------|
| **B1** | > Rp 25 miliar | Maks Rp 250 miliar | PJT: Jenjang 8 (Ahli Utama); PJSK: Jenjang 8 per subklasifikasi |
| **B2** | > Rp 25 miliar | Tak terbatas | PJT: Jenjang 8–9; PJSK: Jenjang 8–9; laporan keuangan audit KAP |

**Catatan penting:**
- Laporan keuangan Kecil: tidak wajib audit. Menengah–Besar: wajib diaudit KAP teregistrasi
- PJT dan PJSK **dilarang merangkap jabatan** di perusahaan lain pada subklasifikasi yang sama
- Untuk K1, boleh merangkap PJBU + PJT + PJSK dalam satu orang
- Satu SBU dapat memuat **lebih dari satu subklasifikasi** asal tersedia SKK untuk masing-masing

Gred berapa yang sedang ditarget? Saya bisa bantu elaborasi persyaratan lengkapnya.`,
        },
        sbu_proses: {
          keywords: ["proses sbu", "cara daftar sbu", "pengajuan sbu", "alur sbu", "tahapan sbu", "berapa lama sbu"],
          answer: `Proses pengajuan SBU melibatkan beberapa lembaga yang perlu dipahami dulu rantainya.

**Lembaga yang terlibat:**
- **LSBU** (Lembaga Sertifikasi Badan Usaha) — yang menerbitkan SBU. LSBU dibentuk oleh Asosiasi Badan Usaha Terakreditasi, mendapat lisensi dari LPJK, dan diakreditasi oleh KAN.
- **LPJK** — melisensikan LSBU dan mengelola portal SIKI sebagai sistem informasinya.
- **KAN** — mengakreditasi LSBU.

**Alur pengajuan (8 tahap):**
1. Daftar ke Asosiasi BUJK terakreditasi
2. Registrasi akun di portal SIKI LPJK
3. Input data badan usaha dan upload dokumen
4. Masukkan data SKK tenaga ahli (PJT/PJB)
5. Verifikasi oleh asosiasi
6. Proses sertifikasi di LSBU
7. Bayar PNBP
8. SBU terbit dan terintegrasi ke sistem OSS

Kalau dokumen sudah lengkap, estimasinya **14–21 hari kerja**. Yang paling sering jadi kendala: SKK tenaga ahli belum ada atau dokumen keuangan kurang.

Mau saya cek dulu kondisi dokumen yang sudah disiapkan?`,
        },
        sbu_dokumen: {
          keywords: ["dokumen sbu", "syarat sbu", "persyaratan sbu", "upload sbu", "checklist sbu", "berkas sbu", "dokumen legalitas sbu"],
          answer: `Berikut checklist lengkap dokumen SBU Konstruksi sesuai **Permen PU No. 6 Tahun 2025**:

**A. DOKUMEN LEGALITAS PERUSAHAAN**
| No | Dokumen | Keterangan |
|----|---------|-----------|
| 1 | Akta Pendirian + semua Akta Perubahan | Beserta SK pengesahan Kemenkumham |
| 2 | SK Pengesahan Badan Hukum (Kemenkumham) | Untuk PT/CV |
| 3 | NPWP Badan Usaha | Aktif, tidak status non-efektif |
| 4 | NIB (Nomor Induk Berusaha) | Via OSS-RBA, KBLI sesuai bidang konstruksi |
| 5 | Akun OSS-RBA aktif | Dapat diakses oleh pengurus |
| 6 | KTP + NPWP Direksi / PJBU | Seluruh pengurus aktif |

> ⚠️ **PT Perseorangan tidak dapat mengajukan SBU Konstruksi.**

**B. DOKUMEN KEUANGAN**
| Kualifikasi | Jenis Laporan Keuangan |
|-------------|----------------------|
| Kecil (K1–K3) | Laporan keuangan internal + rekening koran 3 bulan terakhir |
| Menengah (M1–M2) | Laporan keuangan yang diaudit oleh KAP teregistrasi |
| Besar (B1–B2) | Laporan keuangan audit KAP, menunjukkan ekuitas > Rp 25 miliar |

**C. DOKUMEN TENAGA AHLI (PJT & PJSK)**
| No | Dokumen | Keterangan |
|----|---------|-----------|
| 1 | SKK Konstruksi (aktif, tidak kadaluarsa) | Sesuai jabatan kerja & jenjang yang dipersyaratkan |
| 2 | KTP Tenaga Ahli | Identitas resmi |
| 3 | NPWP Tenaga Ahli | Aktif |
| 4 | Ijazah pendidikan terakhir | Dilegalisir |
| 5 | Surat Penugasan / Kontrak Kerja | Bukti terikat dengan perusahaan |
| 6 | Surat Pernyataan tidak merangkap jabatan | Bermaterai |
| 7 | Bukti BPJS Ketenagakerjaan | Dari perusahaan pengusul |
| 8 | Akun SIMPAN/SIKI LPJK aktif | Untuk proses verifikasi online |

**D. ALUR PENGAJUAN**
1. Daftar ke **Asosiasi BUJK** terakreditasi (Gapensi, GAPEKSINDO, dll)
2. Registrasi & input data di **portal SIKI LPJK**
3. Upload seluruh dokumen di atas
4. Proses verifikasi oleh asosiasi & **LSBU**
5. Bayar **PNBP** (Penerimaan Negara Bukan Pajak)
6. SBU terbit, terintegrasi ke **OSS-RBA**

**Estimasi waktu:** 14–21 hari kerja jika dokumen lengkap
**Masa berlaku SBU:** 3 tahun, dapat diperpanjang

Bagian mana yang ingin diperjelas?`,
        },
        skk_jabatan_kerja: {
          keywords: ["jabatan kerja skk", "daftar jabatan kerja", "jabatan konstruksi", "ahli teknik jalan", "ahli teknik jembatan", "ahli sumber daya air", "ahli geoteknik", "ahli bangunan gedung", "arsitek skk", "ahli mekanikal", "ahli elektrikal", "ahli k3", "ahli manajemen konstruksi", "ahli manajemen mutu", "operator alat berat", "mandor", "tukang", "surveyor", "juru gambar", "drafter", "pelaksana bangunan", "skk teknik sipil", "skk arsitektur", "skk mekanikal", "skk elektrikal", "skk k3 konstruksi"],
          answer: `Berikut daftar jabatan kerja SKK konstruksi sesuai **SK Dirjen Bina Konstruksi No. 114 Tahun 2024**:

**BIDANG TEKNIK SIPIL (Tenaga Ahli)**
| Kode | Jabatan Kerja | Jenjang | Relevansi SBU |
|------|--------------|---------|---------------|
| SKK-S-001 | Ahli Teknik Jalan | 6–8 | BS001, BS002 |
| SKK-S-002 | Ahli Teknik Jembatan | 7–8 | BS002 |
| SKK-S-003 | Ahli Teknik Sumber Daya Air | 6–8 | BS004, BS005 |
| SKK-S-004 | Ahli Teknik Geoteknik | 7–8 | KK001 (Spesialis) |
| SKK-S-005 | Ahli Teknik Bangunan Gedung | 6–8 | BG001–BG009 |

**BIDANG ARSITEKTUR (Tenaga Ahli)**
| Kode | Jabatan Kerja | Jenjang |
|------|--------------|---------|
| SKK-A-001 | Arsitek | 6–8 |
| SKK-A-002 | Ahli Desain Interior | 6–7 |
| SKK-A-003 | Ahli Teknik Lanskap | 6–7 |

**BIDANG MEKANIKAL-ELEKTRIKAL (Tenaga Ahli)**
| Kode | Jabatan Kerja | Jenjang |
|------|--------------|---------|
| SKK-ME-001 | Ahli Teknik Tenaga Listrik | 6–8 |
| SKK-ME-002 | Ahli Teknik Mekanikal | 6–8 |
| SKK-ME-003 | Ahli Teknik Sistem Proteksi Kebakaran | 6–7 |

**BIDANG MANAJEMEN & K3 (Tenaga Ahli)**
| Kode | Jabatan Kerja | Jenjang | Catatan |
|------|--------------|---------|---------|
| SKK-M-001 | Ahli Manajemen Konstruksi | 6–8 | Wajib sebagai PM proyek |
| SKK-M-002 | Ahli K3 Konstruksi | 6–8 | Wajib di setiap proyek risiko tinggi |
| SKK-M-003 | Ahli Manajemen Mutu Konstruksi | 6–7 | Untuk sistem ISO 9001 |

**TENAGA TERAMPIL (Jenjang 1–5)**
| Kode | Jabatan Kerja | Jenjang |
|------|--------------|---------|
| SKK-T-001 | Pelaksana Bangunan Gedung/Penyelia | 4–5 |
| SKK-T-002 | Tukang Batu/Beton | 3–4 |
| SKK-T-003 | Operator Alat Berat | 3–5 |
| SKK-T-004 | Mandor Konstruksi Bangunan | 4–5 |
| SKK-T-005 | Juru Gambar / Drafter | 4–5 |
| SKK-T-006 | Surveyor Pemetaan Konstruksi | 4–5 |

Ada 600+ skema sertifikasi SKK di BNSP — daftar di atas adalah yang paling umum dibutuhkan. Jabatan kerja dan jenjang apa yang sedang dicari?`,
        },
        skk_jenjang: {
          keywords: ["jenjang skk", "jenjang kkni", "jenjang 6", "jenjang 7", "jenjang 8", "jenjang 9", "ahli muda", "ahli madya", "ahli utama", "jenjang 1", "jenjang 2", "jenjang 3", "jenjang 4", "jenjang 5", "operator", "pelaksana terampil", "perbedaan jenjang", "syarat jenjang skk", "kkni konstruksi"],
          answer: `SKK konstruksi mengikuti **9 jenjang KKNI** sesuai PP No. 28 Tahun 2025 dan SK Dirjen Bina Konstruksi No. 114 Tahun 2024:

**KUALIFIKASI OPERATOR / TENAGA TERAMPIL (Jenjang 1–3)**
| Jenjang | Sebutan | Pendidikan Minimal | Pengalaman Minimal |
|---------|---------|-------------------|-------------------|
| 1 | Operator Pemula | SD | – |
| 2 | Operator | SMP | – |
| 3 | Operator Mahir / Terampil Muda | SMP + pelatihan / SMK | Min. 1–2 tahun |

**KUALIFIKASI TEKNISI / ANALIS (Jenjang 4–6)**
| Jenjang | Sebutan | Pendidikan Minimal | Pengalaman Minimal |
|---------|---------|-------------------|-------------------|
| 4 | Teknisi Muda / Analis Muda | SMK / D1 | Min. 2 tahun |
| 5 | Teknisi Madya | D1–D3 | Min. 4 tahun |
| 6 | Teknisi Senior / Analis | D3 + 4 thn / S1 baru | Min. 6 tahun (D3) |

**KUALIFIKASI AHLI (Jenjang 7–9)**
| Jenjang | Sebutan | Pendidikan + Pengalaman Minimal |
|---------|---------|--------------------------------|
| 7 | **Ahli Muda** | S1/D4 fresh grad* atau S1 + 2 tahun pengalaman |
| 8 | **Ahli Madya** | S1 + 6 tahun; atau S2 + 3 tahun; atau Profesi + 5 tahun |
| 9 | **Ahli Utama** | S1 + 10 tahun; atau S2 + 7 tahun; atau S3 + 4 tahun |

> *Fresh graduate S1/D4 dapat langsung Jenjang 7, namun SKK berlaku hanya **1 tahun** dan harus diperpanjang dengan portofolio.

**Relasi Jenjang SKK → Gred SBU:**
| Gred SBU | PJT (min.) | PJSK (min.) |
|----------|-----------|------------|
| K1, K2, K3 | Jenjang 7 (Ahli Muda) | Jenjang 6 |
| M1 | Jenjang 8 (Ahli Madya) | Jenjang 7 |
| M2 | Jenjang 8 | Jenjang 7–8 |
| B1 | Jenjang 9 (Ahli Utama) | Jenjang 8 |
| B2 | Jenjang 9 | Jenjang 8–9 |

**Larangan rangkap jabatan:** Satu SKK **tidak boleh** terdaftar sebagai PJT/PJSK di dua BUJK berbeda pada subklasifikasi yang sama. Ini penyebab paling umum SBU ditolak.

Jenjang dan jabatan apa yang sedang ingin dikejar?`,
        },
        skk_persyaratan: {
          keywords: ["syarat skk", "dokumen skk", "persyaratan skk", "berkas skk", "daftar skk", "pendaftaran skk", "asesmen skk", "uji kompetensi", "portofolio skk", "cv skk", "ijazah skk", "biaya skk", "lama proses skk"],
          answer: `Persyaratan SKK dibagi berdasarkan kategori:

**TENAGA TERAMPIL (Jenjang 1–5)**
Dokumen yang diperlukan:
- KTP yang masih berlaku
- Ijazah SD/SMP/SMK sesuai jenjang
- Pas foto 4×6 latar merah (4 lembar)
- CV / Daftar Riwayat Hidup
- Surat keterangan pengalaman kerja (jika ada)
- Portofolio / foto dokumentasi pekerjaan lapangan
- Sertifikat pelatihan BLK/BPVP (jika ada — sangat membantu)

Estimasi waktu: **3–7 hari kerja** | Biaya LSP: **Rp 300.000 – Rp 800.000**

---
**TENAGA AHLI (Jenjang 6–8)**
Dokumen yang diperlukan:
- KTP yang masih berlaku
- Ijazah D4/S1/S2/S3 yang dilegalisir
- Transkrip nilai akademis
- Pas foto 4×6 latar merah (4 lembar)
- CV lengkap dengan rincian pengalaman proyek
- Surat keterangan pengalaman kerja + Surat Referensi dari pemberi kerja
- Portofolio minimal 3–5 proyek (dokumen kontrak/SPK/BAST)
- NPWP pribadi aktif
- STR/izin profesi jika berlaku (Arsitek: IAI, dll)

Estimasi waktu: **7–14 hari kerja** | Biaya LSP: **Rp 1.500.000 – Rp 4.000.000**

---
**PJT / PJB untuk SBU (Tambahan setelah SKK terbit)**
- SKK Tenaga Ahli yang masih berlaku (sesuai jenjang gred SBU)
- Surat pernyataan menjabat PJT/PJB di BUJK (bermaterai)
- Tidak boleh double jabatan di perusahaan lain
- SK pengangkatan dari Direktur Utama
- Kontrak kerja aktif dengan BUJK
- Bukti BPJS Ketenagakerjaan dari BUJK

**Alur proses SKK:** Identifikasi jabatan & jenjang → Pilih LSP terakreditasi BNSP → Daftar & submit dokumen → Verifikasi portofolio → Uji kompetensi → Pleno LSP → SKK terbit → Integrasi ke SIKI LPJK.

SKK berlaku **3 tahun**, dapat diperpanjang berbasis CPD (min. 40 SKS/tahun untuk Tenaga Ahli).

Ada yang ingin diperjelas lebih lanjut?`,
        },
        skk_info: {
          keywords: ["skk", "ska", "skt", "sertifikat kompetensi", "tenaga ahli", "tenaga terampil"],
          answer: `SKK (Sertifikat Kompetensi Kerja) adalah sertifikasi wajib setiap tenaga kerja konstruksi sesuai UU Jasa Konstruksi. Istilah SKA dan SKT sudah tidak berlaku sejak SK Dirjen Bina Konstruksi No. 114 Tahun 2024 — semuanya SKK.

**Lembaga yang terlibat dalam penerbitan SKK:**
- **LSP** (Lembaga Sertifikasi Profesi) — yang menerbitkan SKK. LSP dibentuk oleh Asosiasi Profesi Terakreditasi, mendapat **lisensi dari BNSP**, dan **diakreditasi oleh KAN**.
- **LPJK** — memberikan rekomendasi dan integrasi data ke sistem konstruksi nasional.
- **BNSP** (Badan Nasional Sertifikasi Profesi) — melisensikan LSP.
- **KAN** (Komite Akreditasi Nasional) — mengakreditasi LSP.

**Dua kategori SKK:**

Untuk **tenaga ahli** (min. D4/S1):
- Jenjang 6 — Ahli Muda (S1 + min. 2 tahun pengalaman)
- Jenjang 7 — Ahli Madya (S1 + 5 tahun, atau S2 + 2 tahun)
- Jenjang 8 — Ahli Utama (S1 + 10 tahun)
Ini yang disyaratkan sebagai PJT/PJB untuk pengurusan SBU.

Untuk **tenaga terampil** (lulusan SMK/SMA): jenjang 1–5, mencakup operator, teknisi, mandor, hingga supervisor lapangan.

**Proses:** Daftar ke LSP → submit portofolio → uji kompetensi → SKK terbit. Estimasi 2–4 minggu. Masa berlaku 3 tahun, diperpanjang berbasis portofolio dan CPD.

Bidang atau jabatan kerja apa yang sedang dicari?`,
        },
        legalitas: {
          keywords: ["legalitas", "pendirian pt", "buat pt", "buat cv", "nib", "npwp badan usaha", "akta notaris", "kemenkumham"],
          answer: `Untuk usaha konstruksi, legalitas yang paling umum adalah PT atau CV. Bedanya cukup signifikan — PT lebih formal dan cocok kalau mau ikut tender atau punya lebih dari satu pemilik, sementara CV lebih fleksibel dan biaya pendiriannya lebih ringan.

Dokumen yang perlu diurus biasanya akta notaris, pengesahan AHU dari Kemenkumham (sekarang bisa online dan cepat), NIB lewat OSS, lalu NPWP badan usaha. KBLI juga perlu dipilih dengan tepat karena ini yang menentukan jenis usaha apa yang bisa dijalankan.

Estimasi waktu kalau diurus menyeluruh sekitar 7–14 hari kerja untuk PT. Kami membantu pengurusan end-to-end termasuk konsultasi struktur usaha yang tepat sesuai kebutuhan.

Untuk PT atau CV? Dan sudah punya gambaran bidang usahanya belum?`,
        },
        perizinan: {
          keywords: ["perizinan", "siujk", "iujk", "izin usaha konstruksi", "oss rba", "oss-rba", "izin operasional"],
          answer: `Perizinan untuk usaha konstruksi ada dua jalur yang perlu diperhatikan.

Pertama, SIUJK atau Izin Usaha Jasa Konstruksi — ini diurus di Dinas PUPR setempat dan syarat utamanya adalah SBU yang aktif, NPWP, dan NIB. Berlaku 3 tahun dan bisa diperpanjang.

Kedua, lewat sistem OSS-RBA sesuai PP 28/2025. Izin sekarang berbasis risiko — kalau risiko rendah cukup NIB saja, tapi untuk kebanyakan kegiatan konstruksi masuk kategori risiko menengah tinggi yang butuh verifikasi teknis lebih lanjut.

Yang sering membingungkan itu menentukan KBLI yang tepat karena berpengaruh ke level risiko dan jenis izin yang diperlukan.

Apakah Anda sudah punya NIB, atau ini dari nol? Itu bisa menentukan langkah mana yang harus dikerjakan duluan.`,
        },
        iso_smk3: {
          keywords: ["iso", "smk3", "iso 9001", "iso 14001", "iso 45001", "ohsas", "sistem manajemen", "k3", "urus iso", "daftar iso", "sertifikasi iso", "iso buat", "butuh iso", "syarat iso", "manajemen mutu", "manajemen lingkungan", "pp 50 2012", "k3 konstruksi", "smk3 konstruksi", "biaya iso", "proses iso"],
          answer: `ISO dan SMK3 adalah **sertifikasi sistem manajemen** — bukan sekadar dokumen, melainkan implementasi nyata dalam operasional perusahaan.

**Perbedaan ISO vs SMK3:**
| Aspek | ISO 9001 | ISO 14001 | ISO 45001 | SMK3 |
|-------|---------|----------|----------|------|
| Fokus | Mutu / Quality | Lingkungan | K3 Internasional | K3 Nasional |
| Sifat | Sukarela (tapi wajib tender) | Sukarela | Sukarela | **Wajib** untuk ≥100 karyawan |
| Penerbit | Badan Sertifikasi Internasional | Idem | Idem | Kemnaker RI |
| Dasar hukum | ISO Standard 2015 | ISO Standard 2015 | ISO Standard 2018 | **PP No. 50 Tahun 2012** |
| Masa berlaku | 3 tahun (re-audit tahunan) | 3 tahun | 3 tahun | 3 tahun |

**Siapa yang WAJIB punya SMK3?**
- Perusahaan dengan **≥ 100 karyawan**, atau
- Perusahaan dengan **risiko kecelakaan kerja tinggi** (konstruksi, tambang, energi), atau
- Kontraktor dengan **nilai kontrak > Rp 100 miliar** di proyek pemerintah/BUMN

**Tahapan Sertifikasi (ISO 9001 atau SMK3):**
1. Gap Analysis — identifikasi kesenjangan sistem saat ini
2. Penyusunan dokumentasi (Manual Mutu/K3, SOP, prosedur)
3. Implementasi sistem (3–6 bulan)
4. Internal Audit
5. Pre-assessment (opsional)
6. Audit Sertifikasi oleh Lembaga Sertifikasi (LS/Auditor Kemnaker)
7. Penerbitan Sertifikat

**Estimasi Waktu & Biaya (2024):**
| Sertifikasi | Durasi Proses | Estimasi Biaya |
|-------------|--------------|----------------|
| ISO 9001 saja | 3–4 bulan | Rp 15–45 juta |
| SMK3 saja | 3–6 bulan | Rp 20–60 juta |
| ISO 14001 saja | 3–4 bulan | Rp 18–50 juta |
| ISO 45001 saja | 3–5 bulan | Rp 20–55 juta |
| ISO 9001 + SMK3 (paket) | 4–6 bulan | Rp 30–80 juta |
| ISO 9001 + 14001 + 45001 (IMS) | 5–8 bulan | Rp 50–120 juta |

> Biaya bervariasi tergantung jumlah karyawan, jumlah lokasi/site, dan lembaga sertifikasi yang dipilih.

**Regulasi Konstruksi Khusus:**
- Permen PUPR No. 10/2021 tentang SMKK (Sistem Manajemen Keselamatan Konstruksi) — wajib di semua proyek konstruksi
- Permen PU No. 05/2014 tentang Pedoman SMK3 Konstruksi Bidang PU

Mana yang paling dibutuhkan sekarang? Saya bisa bantu arahkan lembaga sertifikasi yang tepat.`,
        },
        tender: {
          keywords: ["tender", "dokumen tender", "pengadaan", "penawaran", "boq", "rab", "e-purchasing", "perpres 46", "perpres 16", "lelang", "spse", "inaproc", "lpse", "evaluasi penawaran", "hps", "aanwijzing", "rks", "ssuk", "sskk", "ikp", "pakta integritas", "metode pelaksanaan", "rkk", "rk3k", "jaminan penawaran", "jaminan pelaksanaan", "jaminan uang muka", "jaminan pemeliharaan", "penunjukan langsung", "pengadaan langsung"],
          answer: `**Pengadaan Barang/Jasa Pemerintah** diatur dalam **Perpres No. 46 Tahun 2025** (perubahan kedua Perpres 16/2018), berlaku sejak 30 April 2025.

**Perubahan Kunci Perpres 46/2025:**
| Aspek | Sebelumnya (Perpres 12/2021) | Sesudah (Perpres 46/2025) |
|-------|----------------------------|--------------------------|
| Penunjukan Langsung Konstruksi | Maks. Rp 200 juta | **Maks. Rp 400 juta** |
| Penunjukan Langsung Non-Konstruksi | Maks. Rp 200 juta | Tetap Rp 200 juta |
| Program Prioritas Presiden | Tidak ada klausul khusus | PL diperluas (Pasal 38 & 41) |
| Fokus pengadaan | Umum | + produk dalam negeri & TKDN |

**Metode Pengadaan Berdasarkan Nilai (Konstruksi):**
| Nilai Paket | Metode |
|------------|--------|
| s/d Rp 400 juta | Penunjukan Langsung (PL) |
| > Rp 400 juta – Rp 200 miliar | Tender/Lelang |
| > Rp 200 miliar | Tender Internasional |

---

**Dokumen Penawaran Tender — 3 Amplop/Bagian:**

**A. Dokumen Administrasi (Kelayakan Perusahaan)**
| No | Dokumen | Keterangan |
|----|---------|-----------|
| 1 | Surat Penawaran Harga | Berkop, bermeterai Rp 10.000, TTD Direktur |
| 2 | Pakta Integritas | Pernyataan bebas KKN |
| 3 | Akta Pendirian PT + SK Kemenkumham | + semua akta perubahan |
| 4 | NIB (Nomor Induk Berusaha) | Sesuai KBLI pekerjaan |
| 5 | NPWP Perusahaan | Aktif |
| 6 | KTP Direktur Utama | |
| 7 | SBU (Sertifikat Badan Usaha) | Sesuai gred & sub-bidang paket |
| 8 | Surat Pernyataan Tidak Pailit | |
| 9 | Surat Pernyataan Tidak Masuk Daftar Hitam | |
| 10 | Surat Pernyataan Tidak Terafiliasi | |
| 11 | Data Pengalaman Perusahaan | Kontrak 3–5 tahun terakhir |

**B. Dokumen Teknis**
| No | Dokumen | Keterangan |
|----|---------|-----------|
| 1 | Metode Pelaksanaan Pekerjaan | Wajib untuk paket kompleks/kualifikasi besar |
| 2 | Jadwal Pelaksanaan (Time Schedule / Kurva-S) | |
| 3 | Daftar Personel Inti + SKK | Minimal PJT & PJSK sesuai gred SBU |
| 4 | Daftar Peralatan Utama | Kepemilikan / sewa |
| 5 | RKK (Rencana Keselamatan Konstruksi) | Permen PUPR 10/2021, ganti RK3K lama |
| 6 | Spesifikasi Teknis Material | |

**C. Dokumen Harga**
| No | Dokumen | Keterangan |
|----|---------|-----------|
| 1 | RAB (Rencana Anggaran Biaya) | Total nilai penawaran |
| 2 | BOQ (Bill of Quantity) | Rincian volume × harga satuan |
| 3 | Analisa Harga Satuan Pekerjaan (AHSP) | Untuk paket tertentu |
| 4 | Jaminan Penawaran | Untuk nilai kontrak > Rp 10 miliar |

---

**RKK (Rencana Keselamatan Konstruksi) — Pengganti RK3K:**
RKK adalah nama baru untuk RK3K berdasarkan **Permen PUPR No. 10/2021**. Struktur 5 elemen SMKK:
1. Kepemimpinan & partisipasi tenaga kerja dalam K3
2. Perencanaan (IBPRP: Identifikasi Bahaya, Penilaian Risiko, Pengendalian)
3. Dukungan K3 (sumber daya, kompetensi, komunikasi)
4. Operasi K3 (SOP, APD, tanggap darurat)
5. Evaluasi kinerja K3

---

**Metode Pelaksanaan Pekerjaan — Isi Wajib:**
1. Uraian pekerjaan utama (berdasarkan bobot biaya tertinggi)
2. Mobilisasi alat, material, dan personel
3. Metode teknis per item pekerjaan (galian, pondasi, struktur, finishing)
4. Jadwal pelaksanaan & Kurva-S
5. Pengendalian mutu (QC & pengujian material)
6. Network Planning/CPM untuk pengendalian waktu
7. Demobilisasi & rencana serah terima

---

**4 Jaminan dalam Pengadaan Pemerintah:**
| Jenis | Nilai | Berlaku | Fungsi |
|-------|-------|---------|--------|
| **Jaminan Penawaran** (Bid Bond) | 1–3% dari HPS | Selama proses tender | Jaminan keseriusan peserta; wajib jika nilai > Rp 10 M |
| **Jaminan Pelaksanaan** (Performance Bond) | 5–10% dari nilai kontrak | Hingga pekerjaan selesai | Jaminan penyelesaian pekerjaan sesuai kontrak |
| **Jaminan Uang Muka** (Advance Payment Bond) | Senilai uang muka (20–30%) | Hingga uang muka terserap | Jaminan pengembalian uang muka |
| **Jaminan Pemeliharaan** (Maintenance Bond) | 5% dari nilai kontrak | 3–12 bulan masa pemeliharaan | Jaminan perbaikan kerusakan pasca PHO |

> Jaminan dapat berupa **Bank Garansi** (dari bank umum) atau **Surety Bond** (dari perusahaan asuransi penjaminan yang disetujui LKPP).

---

**Pakta Integritas:**
Pernyataan komitmen bebas KKN yang ditandatangani peserta tender. Isi pokok: tidak menerima/memberi suap, tidak mengikat perjanjian dengan peserta lain, siap dilaporkan jika melanggar.

Platform kami punya Generator Dokumen untuk semua template di atas — surat penawaran, pakta integritas, RKK, metode pelaksanaan, dan surat pernyataan. Tinggal isi data, langsung jadi.

Sedang persiapan tender paket apa? Saya bisa bantu cek kesiapan dokumennya.`,
        },
        proyek: {
          keywords: ["dokumen proyek", "kontrak", "berita acara", "bast", "spmk", "laporan harian", "addendum", "pho", "fho", "serah terima", "kontrak konstruksi", "surat perjanjian", "masa pemeliharaan", "laporan mingguan", "laporan bulanan", "mutual check", "mc0", "cco"],
          answer: `**Dokumen Proyek Konstruksi** adalah seluruh dokumen yang harus disiapkan, dibuat, dan dikelola dari awal penandatanganan kontrak hingga serah terima akhir (FHO).

**Alur Dokumen Proyek:**
\`\`\`
KONTRAK → SPMK → MC-0 → Laporan Harian/Mingguan/Bulanan
    ↓
ADDENDUM (jika ada perubahan)
    ↓
BAKP (Berita Acara Kemajuan Pekerjaan) → Pencairan Termin
    ↓
PHO (Serah Terima Pertama) → Masa Pemeliharaan
    ↓
FHO (Serah Terima Akhir) → Proyek Selesai
\`\`\`

**1. Jenis Kontrak Konstruksi:**
| Jenis | Karakteristik | Cocok Untuk |
|-------|--------------|------------|
| **Harga Satuan** | Pembayaran per volume pekerjaan aktual | Pekerjaan dengan volume belum pasti |
| **Lump Sum** | Harga tetap, semua risiko ke kontraktor | Gambar & spec sudah 100% selesai |
| **Gabungan** | Kombinasi harga satuan + lump sum | Pekerjaan campuran |
| **EPC (Terima Jadi)** | Kontraktor tanggung jawab penuh desain-bangun | Proyek industri/pembangkit besar |

**2. SPMK — Surat Perintah Mulai Kerja**
Diterbitkan PPK setelah penandatanganan kontrak. Isi: tanggal mulai, lokasi, nama paket, periode pelaksanaan. Mobilisasi harus dimulai **paling lambat 14 hari** setelah SPMK.

**3. MC-0 (Mutual Check Awal)**
Pengukuran & pemeriksaan bersama kondisi lapangan sebelum pekerjaan dimulai. Hasil MC-0 menjadi acuan volume pekerjaan untuk penagihan.

**4. Laporan Pelaksanaan (wajib rutin):**
| Jenis | Frekuensi | Isi Pokok |
|-------|----------|-----------|
| **Laporan Harian** | Setiap hari kerja | Volume pekerjaan, tenaga kerja, material, cuaca, hambatan |
| **Laporan Mingguan** | Setiap akhir pekan | Rekapitulasi harian, progres kumulatif vs rencana, Kurva-S |
| **Laporan Bulanan** | Setiap akhir bulan | Progres fisik & keuangan, deviasi jadwal, foto dokumentasi |

> Laporan harian → direkap menjadi mingguan → direkap menjadi bulanan. Laporan harian adalah fondasi semua laporan proyek.

**5. BAKP — Berita Acara Kemajuan Pekerjaan (Opname / Termin)**
Dokumen pencairan pembayaran. Dibuat bersama konsultan pengawas saat progress mencapai batas termin (misal: 30%, 60%, 100%). Isi: volume pekerjaan terlaksana, nilai tagihan, laporan foto, tanda tangan PPK & Kontraktor.

**6. Addendum Kontrak**
Perubahan kontrak yang harus dilakukan **sebelum masa kontrak berakhir**. Jenis addendum yang diizinkan:
| Alasan Addendum | Batasan |
|----------------|---------|
| Perubahan volume/CCO (Contract Change Order) | Maks. ±10% dari nilai kontrak |
| Perpanjangan waktu | Karena keadaan kahar / kesalahan PPK |
| Perubahan spesifikasi teknis | Berdasarkan kondisi lapangan |
| Penambahan item pekerjaan baru | Dengan negosiasi harga baru |

**7. PHO — Provisional Hand Over (Serah Terima Pertama)**
Dilakukan saat pekerjaan **100% selesai**. Proses: pemeriksaan oleh Panitia Penerima Hasil Pekerjaan → identifikasi cacat/kekurangan → perbaikan → tandatangan BAST-1. Setelah PHO: **Jaminan Pemeliharaan mulai berlaku**.

**8. Masa Pemeliharaan (Warranty Period)**
| Jenis Pekerjaan | Durasi |
|----------------|--------|
| Pekerjaan Gedung | 6 bulan |
| Pekerjaan Jalan/Jembatan | 12 bulan |
| Pekerjaan Konstruksi Lainnya | 3–12 bulan (sesuai kontrak) |

Selama masa ini, kontraktor wajib memperbaiki kerusakan yang bukan akibat kelalaian pemilik.

**9. FHO — Final Hand Over (Serah Terima Akhir)**
Serah terima setelah masa pemeliharaan selesai. Setelah FHO: tanggung jawab penuh beralih ke pemilik. Jaminan Pemeliharaan dikembalikan.

Semua template dokumen proyek (SPMK, BAKP, PHO, FHO, Addendum) tersedia di Generator Dokumen platform kami — tinggal isi data dan langsung cetak.

Sedang di fase mana proyeknya sekarang?`,
        },
        jaminan_kontrak: {
          keywords: ["jaminan kontrak", "jaminan penawaran", "jaminan pelaksanaan", "jaminan uang muka", "jaminan pemeliharaan", "bid bond", "performance bond", "bank garansi", "surety bond", "jaminan tender", "jaminan proyek", "besaran jaminan", "nilai jaminan"],
          answer: `**Jaminan Pengadaan Barang/Jasa Pemerintah** adalah instrumen mitigasi risiko yang wajib disertakan dalam proses tender dan pelaksanaan proyek. Ada 4 jenis jaminan dengan fungsi, nilai, dan waktu berlaku yang berbeda.

**Pihak-Pihak dalam Jaminan:**
| Peran | Siapa |
|-------|-------|
| **Principal** | Kontraktor / Peserta Tender |
| **Obligee** | Pemilik Proyek / PPK / Pemberi Kerja |
| **Surety / Penjamin** | Bank Umum (Bank Garansi) atau Perusahaan Asuransi Penjaminan (Surety Bond) |

**Tabel Lengkap 4 Jenis Jaminan:**
| No | Jenis Jaminan | Nilai | Masa Berlaku | Fungsi |
|----|--------------|-------|-------------|--------|
| 1 | **Jaminan Penawaran** (Bid Bond / Tender Bond) | 1–3% dari nilai HPS/Penawaran | Selama proses tender | Menjamin peserta tidak mundur setelah dinyatakan menang. **Wajib hanya jika nilai kontrak > Rp 10 miliar** |
| 2 | **Jaminan Pelaksanaan** (Performance Bond) | 5–10% dari nilai kontrak | Hingga PHO (pekerjaan 100%) | Menjamin kontraktor menyelesaikan pekerjaan sesuai kontrak |
| 3 | **Jaminan Uang Muka** (Advance Payment Bond) | Senilai uang muka yg diterima (20–30%) | Hingga uang muka terserap habis di progres | Menjamin pengembalian uang muka jika kontrak gagal |
| 4 | **Jaminan Pemeliharaan** (Maintenance Bond) | 5% dari nilai kontrak | 3–12 bulan (masa pemeliharaan) | Menjamin perbaikan kerusakan pasca PHO sampai FHO |

**Alur Jaminan dalam Proyek:**
\`\`\`
[TENDER] → Jaminan Penawaran → Kontrak Ditandatangani
    ↓
[KONTRAK] → Jaminan Penawaran dikembalikan → Jaminan Pelaksanaan diserahkan
    ↓
[UANG MUKA] → Jaminan Uang Muka diserahkan (senilai uang muka)
    ↓
[PHO] → Jaminan Pelaksanaan & Uang Muka dikembalikan → Jaminan Pemeliharaan diserahkan
    ↓
[FHO] → Jaminan Pemeliharaan dikembalikan
\`\`\`

**Bank Garansi vs Surety Bond:**
| Aspek | Bank Garansi | Surety Bond |
|-------|-------------|-------------|
| Penerbit | Bank Umum | Perusahaan Asuransi Penjaminan |
| Pencairan | On demand (lebih mudah dicairkan) | Verifikasi klaim lebih ketat |
| Biaya premi | 0,5–2% per tahun | 0,3–1% per tahun (lebih murah) |
| Jaminan aset | Diperlukan (agunan bank) | Tidak selalu diperlukan |
| Regulasi LKPP | Keduanya diterima |

**Pencairan Jaminan (oleh Obligee) terjadi jika:**
- Peserta tender menang tapi mengundurkan diri (Jaminan Penawaran)
- Pekerjaan tidak selesai sesuai kontrak (Jaminan Pelaksanaan)
- Uang muka tidak diserap / kontrak gagal (Jaminan Uang Muka)
- Kontraktor tidak memperbaiki kerusakan di masa pemeliharaan (Jaminan Pemeliharaan)

Nilai jaminan yang ingin dihitung? Gunakan Mini Apps Kalkulator Jaminan di platform kami — langsung otomatis tanpa perlu menghitung manual.`,
        },
        metode_pelaksanaan: {
          keywords: ["metode pelaksanaan", "isi metode pelaksanaan", "metode kerja", "cara pengerjaan", "sistematika metode", "metode konstruksi", "network planning", "kurva s", "cpm konstruksi", "mobilisasi demobilisasi"],
          answer: `**Metode Pelaksanaan Pekerjaan** adalah dokumen teknis yang menjelaskan bagaimana kontraktor akan melaksanakan pekerjaan — mulai dari persiapan, mobilisasi, urutan pekerjaan utama, hingga serah terima.

**Kapan Metode Pelaksanaan Wajib Disertakan?**
Berdasarkan Dokumen Pemilihan LKPP: **wajib untuk pekerjaan bersifat kompleks dan/atau paket dengan kualifikasi usaha besar (M1, M2, B1, B2)**. Untuk paket kecil biasanya tidak diwajibkan, tapi tetap dinilai secara teknis jika dilampirkan.

**Sistematika Standar Metode Pelaksanaan:**

**BAB I — PENDAHULUAN**
- Latar Belakang & Maksud-Tujuan
- Data Proyek (nama paket, lokasi, nilai, durasi)
- Peta Lokasi Pekerjaan

**BAB II — LINGKUP PEKERJAAN**
- Uraian Pekerjaan Utama (berdasarkan item dengan bobot biaya tertinggi)
- Uraian Pekerjaan Penunjang
- Volume & Satuan Pekerjaan

**BAB III — METODE PENYELESAIAN PEKERJAAN**
| Tahap | Uraian |
|-------|--------|
| **Persiapan** | Mobilisasi alat & personel, direksi keet, papan nama proyek, pengukuran MC-0 |
| **Pekerjaan Sipil/Struktur** | Galian, pondasi, bekisting, pengecoran, curing beton |
| **Pekerjaan Arsitektur** | Pasangan bata, plesteran, acian, kusen, finishing |
| **Pekerjaan MEP** | Instalasi mekanikal, elektrikal, perpipaan |
| **Pengendalian Mutu** | Pengujian material (slump test, uji tekan beton, CBR tanah) |
| **Pengendalian K3** | Penggunaan APD, safety briefing, UKK (Unit Keselamatan Konstruksi) |
| **Demobilisasi** | Pembersihan lapangan, pengangkutan sisa material |

**BAB IV — JADWAL PELAKSANAAN**
- Time Schedule (Bar Chart)
- Kurva-S (rencana progres kumulatif vs aktual)
- Network Planning / CPM (untuk paket kompleks)
- Jadwal Penggunaan Alat
- Jadwal Penggunaan Material
- Jadwal Personel

**BAB V — ORGANISASI PROYEK**
- Struktur Organisasi Pelaksanaan
- Tugas & Tanggung Jawab per Jabatan
- Daftar Personel Inti + Sertifikat SKK

**Pengendalian Waktu dengan Kurva-S:**
Kurva-S menggambarkan progress pekerjaan kumulatif vs waktu. Jika grafik realisasi berada di atas kurva rencana = ahead (lebih cepat dari target). Jika di bawah = behind (terlambat). Digunakan setiap minggu untuk laporan kemajuan.

Perlu template metode pelaksanaan untuk jenis pekerjaan tertentu? Generator Dokumen kami bisa membantu menyusunnya berdasarkan data paket Anda.`,
        },
        rkk_smkk: {
          keywords: ["rkk", "smkk", "rk3k", "rencana keselamatan konstruksi", "ibprp", "k3 konstruksi", "keselamatan konstruksi", "permen pupr 10 2021", "ukk", "unit keselamatan konstruksi", "sistematika rkk", "isi rkk"],
          answer: `**RKK (Rencana Keselamatan Konstruksi)** adalah dokumen wajib yang harus dilampirkan dalam dokumen penawaran teknis setiap tender pekerjaan konstruksi, berdasarkan **Permen PUPR No. 10 Tahun 2021** tentang SMKK.

> RKK adalah nama baru dari RK3K (Rencana Keselamatan dan Kesehatan Kerja Kontrak). Sejak Permen PUPR 10/2021 berlaku, istilah RK3K **sudah tidak digunakan lagi**.

**Struktur Dokumen SMKK secara keseluruhan:**
- Rancangan Konseptual SMKK
- **RKK (Rencana Keselamatan Konstruksi)** ← dokumen untuk tender
- RMPK (Rencana Mutu Pelaksanaan Konstruksi)
- Program Mutu
- RKPPL (Rencana Kerja Pengelolaan Pemantauan Lingkungan)
- RMLLP (Rencana Manajemen Lalu Lintas Pekerjaan)

**Format RKK — 5 Elemen SMKK:**

**ELEMEN 1 — Kepemimpinan & Partisipasi Tenaga Kerja**
- Kebijakan K3 perusahaan (ditandatangani pimpinan)
- Struktur Organisasi UKK (Unit Keselamatan Konstruksi)
- Pakta Komitmen Keselamatan Konstruksi

**ELEMEN 2 — Perencanaan Keselamatan Konstruksi**
| Sub-Elemen | Isi |
|-----------|-----|
| **IBPRP** | Tabel Identifikasi Bahaya, Penilaian Risiko & Pengendalian per aktivitas pekerjaan |
| Rencana Tindakan | Sasaran K3, program K3, penanggung jawab per risiko |
| Pemenuhan Peraturan | Daftar regulasi K3 yang berlaku di proyek |

**Cara Mengisi Tabel IBPRP:**
| No | Aktivitas | Bahaya yang Teridentifikasi | Risiko | Tingkat Risiko | Pengendalian | Penanggung Jawab |
|----|-----------|--------------------------|--------|---------------|--------------|-----------------|
| 1 | Pekerjaan galian | Longsor, pekerja terjatuh | Cedera/kematian | Tinggi | Pengamanan tepi, rambu K3, APD lengkap | Pelaksana |

**ELEMEN 3 — Dukungan Keselamatan Konstruksi**
- Sumber daya K3 (anggaran, SDM, peralatan safety)
- Kompetensi personel K3 (SKK Keselamatan Konstruksi)
- Komunikasi K3 (safety briefing, toolbox meeting)
- Dokumentasi K3

**ELEMEN 4 — Operasi Keselamatan Konstruksi**
- SOP & Instruksi Kerja per jenis pekerjaan berisiko
- Daftar APD (Alat Pelindung Diri) yang diperlukan
- Izin Kerja (Work Permit) untuk pekerjaan berbahaya
- Rencana Tanggap Darurat (termasuk jalur evakuasi, kotak P3K, petugas P3K)

**ELEMEN 5 — Evaluasi Kinerja SMKK**
- Inspeksi K3 berkala
- Pelaporan & investigasi kecelakaan
- Tinjauan manajemen K3

**Tingkat Risiko Proyek (Permen PUPR 10/2021):**
| Risiko | Kriteria | Kewajiban |
|--------|---------|-----------|
| **Kecil** | Pekerjaan sederhana, tidak melibatkan pekerjaan berbahaya | RKK ringkas |
| **Sedang** | Ada pekerjaan ketinggian / ruang terbatas | RKK lengkap |
| **Besar** | Ada pekerjaan sprialatan berat, pembongkaran, terowongan, kelistrikan | RKK lengkap + Ahli K3 Konstruksi bersertifikat |

Template RKK siap pakai tersedia di Generator Dokumen platform kami — diisi sesuai data paket pekerjaan Anda.`,
        },
        mini_apps: {
          keywords: ["mini apps", "kalkulator", "tools", "hitung", "analisis tender", "go no go", "jaminan", "denda"],
          answer: `Ada delapan mini apps yang bisa langsung dipakai tanpa perlu login, semuanya berjalan di browser.

Yang paling sering dipakai adalah kalkulator jaminan kontrak (menghitung jaminan penawaran, pelaksanaan, dan uang muka secara otomatis), kalkulator denda keterlambatan, dan Go/No-Go Tender Analyzer yang menilai apakah sebuah tender worth untuk diikuti dari 7 dimensi.

Ada juga estimasi biaya SBU dan SKK, checker compliance tender (checklist 30+ poin kesiapan dokumen), kalkulator HPP material, dan progress tracker proyek.

Bisa diakses lewat menu Mini Apps di platform. Kalau sudah login, hasil kalkulasi bisa disimpan ke akun Anda.

Ada tool yang ingin Anda coba atau perlu penjelasan cara pakainya?`,
        },
        doc_generator: {
          keywords: ["generator dokumen", "template", "surat penawaran", "pakta integritas", "metode pelaksanaan", "generate doc"],
          answer: `Generator Dokumen menyediakan 9 template yang paling sering dibutuhkan untuk keperluan tender dan proyek.

Dari sisi tender ada: surat penawaran, pakta integritas, surat pernyataan (tidak pailit, tidak blacklist, dll), metode pelaksanaan, dan RK3K. Dari sisi proyek ada: SPMK, berita acara kemajuan pekerjaan, BAST-1/PHO, dan addendum kontrak.

Cara pakainya sederhana — isi data proyek di form, klik generate, dan dokumen langsung terbentuk dengan format yang sudah sesuai regulasi. Kalau sudah login, dokumen tersimpan otomatis ke akun Anda.

Dokumen apa yang sedang Anda butuhkan?`,
        },
        agent_hub: {
          keywords: ["openclaw", "agent hub", "ai agent", "11 agen", "agen spesialis", "agent"],
          answer: `OpenClaw Agent Hub adalah sistem multi-agent AI yang kami bangun khusus untuk kebutuhan dokumen konstruksi Indonesia. Ada 11 agen spesialis yang masing-masing ahli di bidangnya — dari legalitas, perizinan, SBU, SKK, ISO/SMK3, tender, proyek, review dokumen, sampai draft dokumen otomatis.

Cara kerjanya: Anda cukup ketik pertanyaan natural, lalu Orchestrator yang akan menentukan agen mana yang paling tepat untuk menjawab. Tidak perlu pilih agen dulu.

Bedanya dengan chat biasa ini — Agent Hub lebih cocok untuk konsultasi mendalam yang butuh analisis dokumen, strategi tender, atau penjelasan regulasi yang detail.

Coba buka halaman Agent Hub, ketik saja kebutuhan Anda secara bebas.`,
        },
        harga: {
          keywords: ["harga", "biaya", "tarif", "berapa", "cost", "fee", "bayar"],
          answer: `Biaya layanan kami memang bervariasi tergantung jenis pekerjaan, kompleksitas dokumen, dan lokasi. Tapi secara umum begini gambarannya:

Untuk legalitas, pendirian PT all-in (termasuk AHU, NIB, NPWP) sekitar Rp 3–7 juta. CV lebih ringan, sekitar Rp 1,5–3 juta.

SBU tergantung grednya — K1 sekitar Rp 5–8 juta, K2 Rp 7–12 juta, naik ke M1-M2 antara Rp 12–25 juta, dan untuk gred Besar (B1/B2) mulai Rp 25 juta ke atas. Angka ini sudah termasuk pendampingan dan pengurusan, tapi belum termasuk PNBP ke LPJK.

SKK per orang sekitar Rp 3–10 juta tergantung jenjang. Sementara ISO 9001 saja mulai Rp 15 juta, dan paket ISO + SMK3 sekitar Rp 25–45 juta.

Untuk estimasi yang lebih akurat sesuai kondisi perusahaan Anda, lebih baik konsultasi dulu — gratis dan tanpa komitmen.`,
        },
        registrasi: {
          keywords: ["daftar", "registrasi", "login", "masuk", "akun", "sign up", "cara mulai"],
          answer: `Untuk mulai menggunakan platform, klik tombol "Masuk / Daftar" di pojok kanan atas, lalu login lewat akun yang tersedia. Setelah itu pilih jenis akun — ada pilihan Kontraktor, Konsultan, Vendor, Supplier, Tenaga Kerja, atau Masyarakat.

Setelah itu isi profil perusahaan atau personal, dan semua fitur langsung bisa diakses.

Tapi kalau sekadar ingin cek-cek dulu, banyak juga yang bisa dilakukan tanpa login — lihat semua halaman layanan, pakai Mini Apps dan kalkulator, generate dokumen dasar, atau ajukan pertanyaan konsultasi.

Ada yang perlu dibantu dengan akunnya?`,
        },
        kontak: {
          keywords: ["kontak", "hubungi", "telepon", "email", "whatsapp", "wa", "cs", "customer service"],
          answer: `Cara paling langsung untuk menghubungi tim kami adalah lewat tombol "Konsultasi Gratis" yang ada di setiap halaman layanan. Isi nama, email, nomor HP, dan ceritakan kebutuhannya — tim kami akan follow up dalam 1×24 jam, biasanya lewat WhatsApp.

Kalau mau diskusi lebih dalam soal teknis, bisa juga lewat OpenClaw Agent Hub di /agent-hub yang aktif 24/7.

Ada yang ingin segera Anda konsultasikan?`,
        },
        skup_migas: {
          keywords: ["skup migas", "skup", "sbu migas", "usaha penunjang migas", "usaha penunjang minyak gas", "kontraktor migas", "jasa migas", "jasa penunjang migas", "permen esdm 14 2018", "skt migas", "klasifikasi migas", "bintang skup", "migas esdm", "sertifikat migas", "dokumen skup", "persyaratan skup", "proses skup", "biaya skup"],
          answer: `**SKUP Migas (Surat Kemampuan Usaha Penunjang Minyak dan Gas Bumi)** adalah sertifikat legalitas bagi perusahaan jasa penunjang di sektor migas, berdasarkan **Permen ESDM No. 14 Tahun 2018**. SKUP Migas menggantikan SKT (Surat Keterangan Terdaftar) yang sudah tidak berlaku.

**3 Klasifikasi Usaha Penunjang Migas:**

**1. Jasa Konstruksi Migas**
| Sub-Bidang | Keterangan |
|-----------|-----------|
| Jasa Konsultansi Konstruksi | Perencanaan & pengawasan konstruksi fasilitas migas |
| Jasa Pekerjaan Konstruksi | Mekanikal, elektrikal, sipil, gedung penunjang migas |
| Jasa Konstruksi Terintegrasi | EPC (Engineering, Procurement & Construction) migas |

**2. Jasa Non-Konstruksi Migas**
- Jasa Geologi & Geofisika (eksplorasi, survei seismik)
- Jasa Pemboran (pengeboran sumur migas)
- Jasa Reservoir (manajemen sumur produksi)
- Jasa Produksi (pengelolaan fasilitas produksi)
- Jasa Pengolahan (kilang, pemurnian, LNG)
- Jasa Operasi & Pemeliharaan
- Jasa Inspeksi Teknis & Pengujian
- Jasa Lingkungan
- Jasa Keselamatan Migas

**3. Usaha Industri Penunjang Migas**
Perusahaan manufaktur dalam negeri yang memproduksi peralatan/material untuk industri migas.

**Sistem Kualifikasi SKUP (Bintang):**
| Bintang | Nilai Penilaian | Keterangan |
|---------|----------------|-----------|
| Bintang 1 | 41–60 | Perusahaan baru / awal daftar — semua pengajuan pertama otomatis Bintang 1 |
| Bintang 2 | 61–80 | Naik setelah survei lapangan & memenuhi kriteria tambahan |
| Bintang 3 | 81–100 | Level tertinggi — kemampuan penuh & track record solid |

> Nilai minimum untuk terbitnya SKUP adalah **41**. Nilai di bawah 41 = tidak mampu / ditolak.

**4 Aspek Penilaian SKUP:**
1. **Aspek Legal** — status badan usaha, dokumen izin, kondisi keuangan
2. **Aspek Teknis** — kapasitas produksi/jasa, sistem manajemen mutu
3. **Aspek Jaringan Pemasaran** — distribusi, pangsa pasar
4. **Aspek Purna Jual** — layanan purnajual, garansi, dukungan teknis

**Keunggulan SKUP Migas (Permen ESDM 14/2018 vs sebelumnya):**
- Persyaratan disederhanakan dari **31 menjadi 5 dokumen utama**
- Berlaku **seumur hidup** (tidak perlu perpanjangan berkala seperti SBU)
- Proses penerbitan **10 hari kerja**
- **Tidak dipungut biaya** (GRATIS)

**Checklist 5 Dokumen Utama SKUP Migas:**
1. Akta Pendirian PT + SK Kemenkumham (+ semua akta perubahan)
2. NIB (Nomor Induk Berusaha) dari OSS-RBA
3. NPWP Badan Usaha (aktif)
4. KTP Direktur Utama / penanggung jawab
5. Profil Perusahaan (company profile, daftar peralatan/SDM, pengalaman kerja)

**Alur Pengajuan:**
1. Persiapkan 5 dokumen di atas
2. Akses portal: **perizinan.migas.esdm.go.id** atau melalui **OSS-RBA**
3. Isi formulir permohonan online
4. Submit + verifikasi dokumen oleh Ditjen Migas
5. Survei lapangan (untuk kenaikan bintang ke 2–3)
6. SKUP terbit dalam 10 hari kerja

**Portal:** perizinan.migas.esdm.go.id

Jenis usaha migas yang ingin diproses? Saya bisa bantu arahkan klasifikasi yang tepat.`,
        },
        iujp_minerba: {
          keywords: ["iujp", "sbu minerba", "sbu tambang", "izin usaha jasa pertambangan", "kontraktor tambang", "jasa pertambangan", "skt pertambangan", "permen esdm 34 2017", "pp 96 2021", "batubara jasa", "tambang jasa penunjang", "inti pertambangan", "non inti pertambangan", "minerba esdm", "kbli 09900", "dokumen iujp", "persyaratan iujp"],
          answer: `**IUJP (Izin Usaha Jasa Pertambangan)** adalah perizinan wajib bagi perusahaan jasa yang terlibat langsung dalam kegiatan inti pertambangan mineral dan batubara, diterbitkan oleh **Ditjen Minerba ESDM** atau Gubernur (untuk lingkup provinsi).

**Dasar Hukum:**
- UU No. 3 Tahun 2020 tentang Pertambangan Minerba
- PP No. 96 Tahun 2021 (Pelaksanaan Usaha Pertambangan Minerba)
- PP No. 25 Tahun 2024 (perubahan PP 96/2021)
- Permen ESDM No. 5 Tahun 2021 (Standar Perizinan Berbasis Risiko Sektor ESDM)

**Dua Jenis Izin:**
| Jenis | Untuk Kegiatan | Penerbit |
|-------|---------------|---------|
| **IUJP** | Kegiatan INTI (langsung terkait penambangan) | Menteri ESDM / Gubernur |
| **SKT Pertambangan** | Kegiatan NON-INTI (pendukung tidak langsung) | Menteri ESDM / Gubernur |

**Klasifikasi Kegiatan INTI (IUJP):**
| Bidang | Sub-Bidang/Kegiatan |
|--------|---------------------|
| Konsultasi & Perencanaan | Studi kelayakan, perencanaan tambang, eksplorasi geologi |
| Penambangan | Pembongkaran, penggalian, pemuatan, pengangkutan (hauling), land clearing, pengupasan overburden |
| Pengangkutan & Penjualan | Hauling road, conveyor belt, tongkang batubara |
| Reklamasi & Pascatambang | Revegetasi, penataan lahan, pemantauan lingkungan |
| Teknologi Informasi | Sistem monitoring tambang, telemetri, fleet management |

**Kegiatan NON-INTI (SKT):** Catering, penyediaan alat berat (rental), keamanan, medis, transportasi umum karyawan, laundry, dll.

**KBLI:** KBLI **09900** — Aktivitas Penunjang Pertambangan & Penggalian
> ⚠️ KBLI 09900 **tidak dapat digabung** dengan KBLI pertambangan (05xxx, 07xxx, 08xxx), perdagangan mineral (46610, 46620), atau pengolahan (19xxx, 2xxxx)

**Kewenangan Penerbit IUJP:**
- **Menteri ESDM**: untuk usaha nasional (seluruh Indonesia) atau PT PMA
- **Gubernur**: untuk usaha dalam 1 provinsi atau perseorangan (terbatas pada konsultasi/perencanaan)

**Checklist Dokumen IUJP:**

*A. Dokumen Administratif:*
- Surat Permohonan (ditandatangani direksi, bermaterai, stempel basah)
- SPTJM (Surat Pernyataan Tanggung Jawab Mutlak, bermaterai)
- NIB KBLI 09900 (dari OSS-RBA)
- Akta Pendirian + Akta Perubahan terakhir + SK Kemenkumham
- KTP + NPWP seluruh Direksi
- NPWP Perusahaan

*B. Dokumen Teknis:*
- Profil perusahaan (company profile, pengalaman, portofolio)
- Daftar peralatan & sarana yang dimiliki
- Daftar tenaga ahli + CV + sertifikat kompetensi
- Rencana kerja dan anggaran (jika dipersyaratkan)

*C. Dokumen Keuangan:*
- Laporan keuangan terakhir (atau rekening koran 3 bulan)

**Portal Pengajuan:** OSS-RBA (oss.go.id), kemudian diproses ke sistem Minerba

**Estimasi Waktu:** 14–30 hari kerja

**Catatan:** Untuk pekerjaan **konstruksi infrastruktur tambang** (jalan hauling permanen, pelabuhan, gedung kantor tambang), kontraktor biasanya perlu **SBU PUPR/LPJK** sekaligus dengan IUJP.

Kegiatan pertambangan yang sedang ditekuni di bidang apa?`,
        },
        ebtke: {
          keywords: ["ebtke", "energi baru terbarukan", "energi terbarukan", "konservasi energi", "plts", "plta", "pltb", "pltbm", "bioenergi", "surya", "angin", "tenaga air", "geothermal", "panas bumi", "energi surya", "solar panel", "panel surya"],
          answer: `**EBTKE (Energi Baru Terbarukan dan Konservasi Energi)** adalah subdirektorat ESDM yang menangani seluruh sumber energi terbarukan dan efisiensi energi di Indonesia.

**Klasifikasi Pembangkit EBT (Energi Baru Terbarukan):**
| Jenis Pembangkit | Singkatan | Sumber Energi |
|-----------------|-----------|---------------|
| Pembangkit Listrik Tenaga Surya | PLTS | Panel fotovoltaik |
| Pembangkit Listrik Tenaga Bayu | PLTB | Angin (wind turbine) |
| Pembangkit Listrik Tenaga Air | PLTA/PLTMH | Air (skala besar & mikro-hidro) |
| Pembangkit Listrik Tenaga Panas Bumi | PLTP | Geothermal |
| Pembangkit Listrik Tenaga Biomassa | PLTBm | Kayu, sekam padi, dll |
| Pembangkit Listrik Tenaga Biogas | PLTBg | Biogas dari limbah organik |
| Pembangkit Listrik Tenaga Sampah | PLTSa | Waste-to-Energy |
| Battery Energy Storage System | BESS | Penyimpan energi |

**Relevansi untuk Kontraktor/Usaha:**
- Perusahaan yang mengerjakan proyek **pembangunan/pemasangan PLTS, PLTA, PLTB, dll** → butuh **SBUJPTL** bidang Pembangkitan, subklasifikasi sesuai jenis pembangkit (lihat daftar di SBUJPTL)
- Pekerja teknisnya wajib punya **SKTTK** (level sesuai skala proyek)
- Untuk proyek pembangkit skala besar, perlu juga **AMDAL/UKL-UPL** dan **Persetujuan Teknis** dari KLHK

**Regulasi kunci EBTKE:**
- Permen ESDM No. 26 Tahun 2021 (PLTS Atap)
- Permen ESDM No. 4 Tahun 2020 (pengembangan EBT)
- UU No. 30 Tahun 2007 tentang Energi
- Perpres No. 112 Tahun 2022 (percepatan EBT)

Portal: ebtke.esdm.go.id

Jenis proyek energi terbarukan yang sedang direncanakan atau dijalani?`,
        },
        amdal_lingkungan: {
          keywords: ["amdal", "upaya pengelolaan lingkungan", "ukl upl", "sppl", "dokumen lingkungan", "analisis dampak lingkungan", "kajian lingkungan", "izin lingkungan", "persetujuan lingkungan", "permen lhk 18 2021", "pp 22 2021", "sertifikasi amdal", "ktpa", "atpa", "penyusun amdal", "lpjp amdal", "klhk", "biaya amdal", "proses amdal", "tahapan amdal", "dokumen amdal"],
          answer: `**AMDAL (Analisis Mengenai Dampak Lingkungan Hidup)** adalah kajian wajib bagi proyek yang berpotensi berdampak penting terhadap lingkungan, berdasarkan **PP No. 22 Tahun 2021** dan **PermenLHK No. 4 Tahun 2021**.

**Tiga Jenis Dokumen Lingkungan:**
| Dokumen | Untuk Kegiatan | Tingkat Dampak | Waktu Proses |
|---------|---------------|---------------|-------------|
| **AMDAL** | Proyek besar: tambang, pabrik kimia, pembangkit, jalan tol, bandara | Tinggi / Penting | 6–12 bulan |
| **UKL-UPL** | Proyek menengah: hotel, RS, gudang, industri ringan, PLTS skala menengah | Menengah | 1–3 bulan |
| **SPPL** | Usaha kecil: kafe, toko, kantor kecil | Rendah | Beberapa hari |

> Sejak **PP 22/2021**, dokumen lingkungan menghasilkan **Persetujuan Lingkungan** (bukan Izin Lingkungan lagi), yang terintegrasi ke NIB via OSS.

**Dokumen AMDAL terdiri dari 3 bagian:**
1. **KA (Kerangka Acuan)** — ruang lingkup studi dampak
2. **ANDAL (Analisis Dampak Lingkungan)** — kajian detail dampak penting
3. **RKL-RPL (Rencana Pengelolaan & Pemantauan Lingkungan)** — rencana mitigasi

**Tahapan Proses AMDAL:**
| No | Tahap | Estimasi Waktu |
|----|-------|---------------|
| 1 | Penapisan (screening): tentukan wajib AMDAL/UKL-UPL/SPPL | 3–7 hari |
| 2 | Pengumuman & Konsultasi Publik | 10–14 hari |
| 3 | Penyusunan & pengajuan KA | 30–60 hari |
| 4 | Pemeriksaan KA oleh Tim Teknis KLHK | 30 hari kerja |
| 5 | Penyusunan ANDAL & RKL-RPL + pemenuhan PERTEK | 60–120 hari |
| 6 | Penilaian ANDAL & RKL-RPL | 75 hari kerja |
| 7 | Penerbitan Persetujuan Lingkungan | 10 hari kerja |
| **Total** | **Ideal lengkap** | **6–12 bulan** |

**Estimasi Biaya Konsultan AMDAL (2024):**
| Skala Proyek | Jenis Dokumen | Estimasi Biaya |
|-------------|--------------|----------------|
| Kecil (industri ringan) | UKL-UPL | Rp 15–70 juta |
| Menengah | UKL-UPL | Rp 70–300 juta |
| Besar (pabrik, tambang) | AMDAL | Rp 150 juta – Rp 500 juta |
| Sangat besar (infrastruktur nasional) | AMDAL | > Rp 500 juta – Rp 1 miliar+ |

> Belum termasuk PPN 11%, biaya akomodasi survei, dan biaya sidang komisi.

**Sertifikasi Penyusun AMDAL (PermenLHK No. 18/2021):**
| Jabatan | Kode | Kewajiban |
|---------|------|-----------|
| **KTPA** — Ketua Tim Penyusun AMDAL | KTPA | Wajib lulus uji kompetensi (Lampiran I PermenLHK 18/2021) |
| **ATPA** — Anggota Tim Penyusun AMDAL | ATPA | Wajib lulus uji kompetensi (Lampiran II PermenLHK 18/2021) |

**LPJP-AMDAL** = Lembaga Penyedia Jasa Penyusun AMDAL — konsultan lingkungan yang teregistrasi resmi di KLHK.

Proyek apa yang memerlukan dokumen lingkungan? Saya bisa bantu tentukan jenis dokumen dan estimasi biaya yang dibutuhkan.`,
        },
        pertek_slo: {
          keywords: ["persetujuan teknis", "pertek", "slo", "sertifikat laik operasi", "izin lingkungan", "baku mutu emisi", "baku mutu air limbah", "pengendalian pencemaran", "permen lhk 5 2021", "pp 22 2021 lingkungan", "pengelolaan limbah b3", "limbah b3", "laik operasi"],
          answer: `**Persetujuan Teknis (PERTEK)** dan **Sertifikat Laik Operasi (SLO)** adalah dua instrumen baru dalam sistem perizinan lingkungan hidup pasca-UU Cipta Kerja, berdasarkan **PP No. 22 Tahun 2021** dan **PermenLHK No. 5 Tahun 2021**.

**Definisi Kunci:**

**Persetujuan Teknis (PERTEK)**
Persetujuan pemerintah berupa ketentuan teknis standar perlindungan dan pengelolaan lingkungan hidup, diberikan **sebelum** usaha/kegiatan beroperasi. Merupakan bagian dari proses penerbitan Persetujuan Lingkungan.

Contoh PERTEK yang umum diperlukan:
- PERTEK Pengendalian Pencemaran Air (air limbah)
- PERTEK Pengendalian Pencemaran Udara (emisi)
- PERTEK Pengelolaan Limbah B3

**Sertifikat Laik Operasi (SLO)**
Surat pernyataan pemenuhan standar lingkungan, diterbitkan **setelah** fasilitas pengelolaan lingkungan terbangun dan terverifikasi. SLO diintegrasikan ke dalam **Perizinan Berusaha** via OSS.

**Regulasi Utama:**
| Regulasi | Perihal |
|---------|---------|
| PP No. 22 Tahun 2021 | Penyelenggaraan Perlindungan & Pengelolaan Lingkungan Hidup |
| PermenLHK No. 5 Tahun 2021 | Tata cara penerbitan PERTEK dan SLO pengendalian pencemaran |
| PermenLHK No. 6 Tahun 2021 | Tata cara pengelolaan Limbah B3 |
| PermenLHK No. 4 Tahun 2021 | Daftar usaha/kegiatan wajib AMDAL, UKL-UPL, atau SPPL |

**Alur Singkat:**
1. Tentukan dokumen lingkungan (AMDAL/UKL-UPL/SPPL)
2. Proses **PERTEK** untuk setiap aspek teknis lingkungan yang diperlukan
3. Bangun fasilitas pengelolaan lingkungan (IPAL, cerobong, TPS Limbah B3, dll)
4. Verifikasi lapangan → terbitkan **SLO**
5. SLO terintegrasi ke Persetujuan Lingkungan dan NIB

Jenis industri atau proyek yang sedang membutuhkan PERTEK/SLO ini?`,
        },
        sbujptl: {
          keywords: ["sbujptl", "sbu esdm", "sbu ketenagalistrikan", "sbu listrik", "jasa penunjang tenaga listrik", "jptl", "kontraktor listrik", "izin usaha listrik", "sertifikat badan usaha listrik", "sbujptl kecil", "sbujptl menengah", "sbujptl besar", "siujang", "siujang esdm", "siujang gatrik", "permen esdm 12", "uu 30 2009", "iujptl", "dokumen sbujptl", "persyaratan sbujptl"],
          answer: `**SBUJPTL (Sertifikat Badan Usaha Jasa Penunjang Tenaga Listrik)** adalah sertifikat legalitas usaha bagi perusahaan yang bergerak di bidang ketenagalistrikan — diterbitkan di bawah regulasi **Kementerian ESDM**, berbeda dari SBU konstruksi yang di bawah PUPR/LPJK.

**Dasar Hukum:**
- UU No. 30 Tahun 2009 tentang Ketenagalistrikan
- PP No. 25 Tahun 2021 (Penyelenggaraan Bidang ESDM)
- Permen ESDM No. 12 Tahun 2021 tentang Klasifikasi, Kualifikasi, Akreditasi, dan Sertifikasi

**5 Jenis Usaha JPTL:**
1. Jasa Konsultansi Instalasi Tenaga Listrik
2. Jasa Pembangunan & Pemasangan Instalasi Tenaga Listrik
3. Jasa Pemeriksaan & Pengujian Instalasi Tenaga Listrik
4. Jasa Pengoperasian Instalasi Tenaga Listrik
5. Jasa Pemeliharaan Instalasi Tenaga Listrik

**Klasifikasi & Subklasifikasi Bidang Usaha:**
| Bidang | Sub Bidang |
|--------|-----------|
| **Pembangkitan** | PLTU, PLTG, PLTGU, PLTP, PLTA (Kecil & Menengah), PLTD, PLTS, PLTB, PLTBiomassa, PLTBiogas, PLTSa, BESS, EBT lainnya |
| **Transmisi** | Jaringan TT (Tegangan Tinggi), ETT (Ekstra Tinggi), UTT (Ultra Tinggi), Gardu Induk |
| **Distribusi** | Jaringan Tegangan Menengah (TM), Jaringan Tegangan Rendah (TR) |
| **Pemanfaatan** | Instalasi Tegangan Tinggi, Tegangan Menengah, Tegangan Rendah |

**Kualifikasi & Persyaratan SKTTK:**
| Kualifikasi | Modal Bersih | Batas Nilai Pekerjaan | PJT | Tenaga Teknik |
|-------------|-------------|----------------------|-----|---------------|
| Kecil | Rp 50–250 juta | Maks Rp 1 miliar | 1 orang SKTTK Level 6 | 1 orang SKTTK Level 4 |
| Menengah | Rp 250–500 juta | Maks Rp 2,5 miliar | 1 orang SKTTK Level 6 | 2 orang SKTTK Level 4 |
| Besar | > Rp 500 juta | Tak terbatas | 1 orang SKTTK Level 6 | 3 orang SKTTK Level 4 |

**Penting:** PJT dan Tenaga Teknik **dilarang rangkap jabatan** pada bidang & sub bidang yang sama di badan usaha lain.

**Checklist Dokumen Pengajuan SBUJPTL:**

*A. Dokumen Perusahaan:*
- Akta Pendirian + semua Akta Perubahan + SK Kemenkumham
- NIB (KBLI sesuai jenis usaha JPTL)
- NPWP Badan Usaha
- KTP + NPWP seluruh Direksi & Pemegang Saham
- Rekening koran / laporan keuangan (sesuai kualifikasi)
- Struktur organisasi perusahaan

*B. Dokumen Tenaga Teknik:*
- SKTTK aktif (Level 6 untuk PJT, Level 4 untuk Tenaga Teknik)
- KTP + NPWP setiap tenaga teknik
- Surat Penugasan resmi dari perusahaan (bermaterai)
- Surat Pernyataan tidak merangkap jabatan (bermaterai)
- CV + portofolio pengalaman kerja ketenagalistrikan
- Ijazah pendidikan terakhir

*C. Setelah SBUJPTL terbit:*
- Ajukan **IUJPTL (Izin Usaha Jasa Penunjang Tenaga Listrik)** via OSS-RBA
- SBUJPTL adalah syarat wajib sebelum IUJPTL dapat diterbitkan

**Portal pengajuan:** SIUJANG GATRIK — siujang.esdm.go.id
**Estimasi proses:** 14–30 hari kerja

Jenis usaha atau bidang mana yang sedang ingin diurus?`,
        },
        skttk: {
          keywords: ["skttk", "skt tkdjk", "sertifikat kompetensi tenaga teknik ketenagalistrikan", "tenaga teknik listrik", "kompetensi listrik", "sertifikasi listrik", "level skttk", "skttk level 6", "skttk level 4", "pjt listrik", "tenaga teknik listrik", "lsk listrik", "permen esdm 6 2021", "uu 30 2009 ketenagalistrikan", "dokumen skttk", "persyaratan skttk", "proses skttk", "biaya skttk"],
          answer: `**SKTTK (Sertifikat Kompetensi Tenaga Teknik Ketenagalistrikan)** adalah sertifikasi wajib bagi setiap tenaga teknik yang bekerja di sektor ketenagalistrikan, berdasarkan **UU No. 30 Tahun 2009 Pasal 44 ayat 6** dan **Permen ESDM No. 6 Tahun 2021**.

> SKTTK berbeda dari SKK konstruksi (PUPR): SKTTK adalah ranah **Kementerian ESDM / Ditjen Gatrik**, diterbitkan LSK berlisensi ESDM. Berlaku **5 tahun** (SKK konstruksi hanya 3 tahun).

**Jenjang SKTTK (Level 1–9) & Relasi ke SBUJPTL:**
| Level | Sebutan | Keterangan & Peran di SBUJPTL |
|-------|---------|-------------------------------|
| 1–2 | Operator Dasar | Pekerjaan lapangan dasar, perawatan rutin |
| 3 | Operator Mahir | Pengoperasian mandiri |
| 4 | Teknisi Muda | **Wajib sebagai Tenaga Teknik (TT)** di SBUJPTL |
| 5 | Teknisi Madya | TT senior / pengawas lapangan |
| 6 | Ahli Muda | **Wajib sebagai PJT (Penanggung Jawab Teknik)** SBUJPTL |
| 7 | Ahli Madya | Pengambil keputusan teknis, perencana |
| 8–9 | Ahli Utama/Senior | Pakar, konsultan senior ketenagalistrikan |

**Bidang & Sub Bidang SKTTK:**
- **Pembangkit Tenaga Listrik**: Konsultansi, Pembangunan/Pemasangan, Pengoperasian, Pemeliharaan — untuk PLTU, PLTS, PLTA, PLTB, PLTP, PLTD, dll
- **Transmisi Tenaga Listrik**: idem (jaringan TT/ETT/UTT, gardu induk)
- **Distribusi Tenaga Listrik**: idem (jaringan TM dan TR)
- **Instalasi Pemanfaatan**: idem (TT, TM, TR)
- **Pemeriksaan & Pengujian Instalasi**: komisioning, inspeksi, SLO

**Dokumen Persyaratan SKTTK:**
| No | Dokumen |
|----|---------|
| 1 | KTP yang masih berlaku |
| 2 | Ijazah pendidikan terakhir (dilegalisir) |
| 3 | Pas foto terbaru |
| 4 | CV + riwayat pengalaman kerja di bidang ketenagalistrikan |
| 5 | Portofolio proyek / referensi kerja (surat dari pemberi kerja) |
| 6 | Sertifikat pelatihan ketenagalistrikan (jika ada) |

**Alur Proses SKTTK:**
1. Daftar ke **LSK (Lembaga Sertifikasi Kompetensi)** berlisensi ESDM
2. Submit dokumen & portofolio
3. Verifikasi dokumen oleh LSK
4. **Uji Kompetensi** oleh Asesor bersertifikat DJK/ESDM
5. Hasil diplenokan, SKTTK diterbitkan
6. Data terintegrasi ke portal **skttkdjk.esdm.go.id**

**Estimasi waktu:** 7–21 hari kerja
**Biaya:** Rp 2–8 juta tergantung level dan LSK
**Portal:** skttkdjk.esdm.go.id

Bidang ketenagalistrikan atau level SKTTK yang sedang dicari?`,
        },
        sbu_perbedaan: {
          keywords: ["perbedaan sbu", "sbu pupr vs esdm", "sbu konstruksi vs listrik", "sbu lpjk vs esdm", "dua jenis sbu", "sbu mana yang diperlukan", "sbu untuk kontraktor listrik"],
          answer: `Ini pertanyaan penting yang sering membingungkan. Ada **dua jenis SBU yang berbeda sistem dan lembaganya**:

**SBU Konstruksi (di bawah PUPR/LPJK)**
- Nama resmi: SBU (Sertifikat Badan Usaha Jasa Konstruksi)
- Diterbitkan oleh: **LSBU** (dibentuk Asosiasi BUJK, dilisensi LPJK, diakreditasi KAN)
- Klasifikasi: BG, BS, IN, KK, KP, PA, PB, PL
- Tenaga ahli: Butuh **SKK** (Sertifikat Kompetensi Kerja) dari LSP berlisensi BNSP
- Portal: SIKI LPJK
- Regulasi: Permen PU No. 6/2025

**SBUJPTL (di bawah ESDM/Gatrik)**
- Nama resmi: SBUJPTL (Sertifikat Badan Usaha Jasa Penunjang Tenaga Listrik)
- Diterbitkan oleh: Lembaga Sertifikasi Badan Usaha ESDM (PT SKI, dll)
- Klasifikasi: Pembangkitan, Transmisi, Distribusi, Instalasi Pemanfaatan
- Tenaga ahli: Butuh **SKTTK** (Sertifikat Kompetensi Tenaga Teknik Ketenagalistrikan)
- Portal: SIUJANG Gatrik (siujang.esdm.go.id)
- Regulasi: Permen ESDM No. 12 Tahun 2021

**Kapan perlu keduanya?**
Kontraktor yang mengerjakan proyek bangunan gedung sekaligus instalasi listrik di dalamnya — bisa jadi perlu SBU PUPR (untuk konstruksi gedungnya) DAN SBUJPTL (untuk instalasi listriknya).

Bidang usaha yang Anda jalankan apa? Saya bisa bantu tentukan mana yang diperlukan.`,
        },
        sbu_subklasifikasi: {
          keywords: ["subklasifikasi sbu", "sub klasifikasi", "kode sbu", "bg001", "bg002", "bs001", "bs002", "bangunan gedung sbu", "bangunan sipil sbu", "instalasi sbu", "konstruksi khusus sbu", "kk001", "in001", "pb001", "pl001", "kp001", "pa001", "daftar subklasifikasi", "kode klasifikasi", "klasifikasi sbu", "spesialis sbu", "sbu spesialis", "sbu umum"],
          answer: `Berikut daftar lengkap klasifikasi dan subklasifikasi SBU berdasarkan PP No. 5 Tahun 2021 (berlaku untuk BUJKN & BUJKA):

---
**SIFAT UMUM**

**BG — Bangunan Gedung** (Kualifikasi: Kecil, Menengah, Besar)
| Kode | Subklasifikasi |
|------|----------------|
| BG001 | Konstruksi Gedung Hunian |
| BG002 | Konstruksi Gedung Perkantoran |
| BG003 | Konstruksi Gedung Industri |
| BG004 | Konstruksi Gedung Perbelanjaan |
| BG005 | Konstruksi Gedung Kesehatan |
| BG006 | Konstruksi Gedung Pendidikan |
| BG007 | Konstruksi Gedung Penginapan |
| BG008 | Konstruksi Gedung Tempat Hiburan dan Olahraga |
| BG009 | Konstruksi Gedung Lainnya |

**BS — Bangunan Sipil**
| Kode | Subklasifikasi | Kualifikasi |
|------|----------------|-------------|
| BS001 | Konstruksi Bangunan Sipil Jalan | Kecil, Menengah, Besar |
| BS002 | Bangunan Sipil Jembatan, Jalan Layang, Fly Over, dan Underpass | Kecil, Menengah, Besar |
| BS003 | Konstruksi Jalan Rel | Kecil, Menengah, Besar |
| BS004 | Konstruksi Jaringan Irigasi dan Drainase | Kecil, Menengah, Besar |
| BS005 | Konstruksi Bangunan Sipil Pengolahan Air Bersih | Kecil, Menengah, Besar |
| BS006 | Konstruksi Bangunan Sipil Prasarana Pengolahan Limbah Padat, Cair, dan Gas | Kecil, Menengah, Besar |
| BS007 | Konstruksi Bangunan Sipil Elektrikal | Kecil, Menengah, Besar |
| BS008 | Konstruksi Bangunan Sipil Telekomunikasi untuk Prasarana Transportasi | Kecil, Menengah, Besar |
| BS009 | Konstruksi Sentral Telekomunikasi | Kecil, Menengah, Besar |
| BS010 | Konstruksi Bangunan Prasarana Sumber Daya Air | Kecil, Menengah, Besar |
| BS011 | Konstruksi Bangunan Pelabuhan Bukan Perikanan | Kecil, Menengah, Besar |
| BS012 | Konstruksi Bangunan Pelabuhan Perikanan | Kecil, Menengah, Besar |
| BS013 | Konstruksi Bangunan Sipil Minyak dan Gas Bumi | Menengah, Besar |
| BS014 | Konstruksi Bangunan Sipil Pertambangan | Menengah, Besar |
| BS015 | Konstruksi Bangunan Sipil Panas Bumi | Menengah, Besar |
| BS016 | Konstruksi Bangunan Sipil Fasilitas Olah Raga | Kecil, Menengah, Besar |
| BS017 | Konstruksi Bangunan Sipil Lainnya (Ytdl) | Kecil, Menengah, Besar |
| BS018 | Konstruksi Bangunan Sipil Fasilitas Pengolahan Produk Kimia, Petrokimia, Farmasi | Menengah, Besar |
| BS019 | Konstruksi Bangunan Sipil Fasilitas Militer dan Peluncuran Satelit | Menengah, Besar |
| BS020 | Konstruksi Jaringan Irigasi, Komunikasi, dan Limbah Lainnya | Kecil, Menengah, Besar |

---
**SIFAT SPESIALIS** (tidak ada batasan kualifikasi gred)

**IN — Instalasi:** IN001 Mekanikal · IN002 Telekomunikasi · IN003 Peralatan Infrastruktur Pertambangan & Manufaktur · IN004 Minyak dan Gas · IN005 Navigasi Laut, Sungai, dan Udara · IN006 Elektronika · IN007 Saluran Air (Plumbing) · IN008 Pendingin dan Ventilasi Udara · IN010 Pengolahan Air untuk PLTA

**KK — Konstruksi Khusus:** KK001 Pondasi · KK002 Reservoir PLTA · KK003 Intake/Control Gate/Penstock PLTA · KK004 Pelindung Pantai · KK005 Lapis Perkerasan Beton · KK006 Kedap Air, Minyak, Gas · KK007 Kedap Suara · KK008 Perkerasan Aspal · KK009 Perkerasan Berbutir · KK010 Drilling & Grouting · KK011 Rangka dan Atap · KK012 Struktur Beton · KK013 Beton Pascatarik (Post Tensioned) · KK014 Terowongan · KK015 Konstruksi Tahan Api · KK016 Kerangka Baja

**KP — Konstruksi Prapabrikasi:** KP001 Gedung · KP002 Bangunan Sipil

**PA — Penyewaan Peralatan:** PA001 Penyewaan Peralatan Konstruksi

**PB — Penyelesaian Bangunan:** PB001 Kaca & Aluminium · PB003 Lantai, Dinding, Saniter, Plafon · PB004 Dekorasi Interior · PB005 Ornamen & Pekerjaan Seni · PB007 Pengecatan · PB009 Pembersihan & Perapihan · PB010 Lanskap & Pertamanan · PB011 Pemulihan Lahan

**PL — Persiapan:** PL001 Pembongkaran · PL002 Pengerukan · PL003 Penyiapan Lahan · PL004 Pekerjaan Tanah · PL005 Pengeboran Sumur Air Tanah · PL006 Pekerjaan Utilitas · PL007 Survei Penyelidikan Lapangan · PL008 Pemasangan Perancah (Steiger)

---
Catatan penting untuk BS013, BS014, BS015, BS018, BS019 — **hanya tersedia untuk kualifikasi Menengah dan Besar** (tidak ada kualifikasi Kecil).

Subklasifikasi mana yang sedang Anda cari atau ingin diajukan?`,
        },
        kelembagaan: {
          keywords: ["lsbu", "lsp", "lpjk", "bnsp", "kan", "komite akreditasi", "lembaga sertifikasi", "siapa yang menerbitkan sbu", "siapa yang terbitkan sbu", "siapa yang terbitkan skk", "penerbit sbu", "penerbit skk", "kelembagaan sbu", "kelembagaan skk", "rantai sbu", "rantai skk"],
          answer: `Pertanyaan yang tepat — rantai kelembagaan SBU dan SKK sering disalahpahami. Ini penjelasan yang benar:

**RANTAI KELEMBAGAAN SBU:**
| Peran | Lembaga |
|-------|---------|
| Penerbit SBU | **LSBU** (Lembaga Sertifikasi Badan Usaha) |
| Pembentuk LSBU | Asosiasi Badan Usaha Terakreditasi (GAPENSI, INKINDO, dll) |
| Pemberi Lisensi LSBU | **LPJK** (Kementerian PUPR) |
| Pengakreditasi LSBU | **KAN** (Komite Akreditasi Nasional) |

**RANTAI KELEMBAGAAN SKK:**
| Peran | Lembaga |
|-------|---------|
| Penerbit SKK | **LSP** (Lembaga Sertifikasi Profesi) |
| Pembentuk LSP | Asosiasi Profesi Terakreditasi |
| Rekomendator | **LPJK** |
| Pemberi Lisensi LSP | **BNSP** (Badan Nasional Sertifikasi Profesi) |
| Pengakreditasi LSP | **KAN** (Komite Akreditasi Nasional) |

Jadi KAN ada di puncak akreditasi untuk keduanya. LPJK berperan berbeda: melisensikan LSBU (untuk SBU) dan merekomendasikan ke LSP (untuk SKK). Portal SIKI LPJK tetap digunakan sebagai sistem administrasi terintegrasi.

Ada yang ingin diperjelas dari rantai ini?`,
        },
        regulasi: {
          keywords: ["regulasi", "peraturan", "pp 28", "perpres 46", "permen pu", "permen pupr", "uujk", "hukum konstruksi", "sk dirjen", "114/2024", "regulasi terbaru", "peraturan baru konstruksi", "peraturan 2025"],
          answer: `Regulasi konstruksi Indonesia cukup dinamis — ini ringkasan perubahan penting 2024–2025:

---
**PENGADAAN BARANG/JASA:**
- **Perpres 46/2025** → berlaku April 2025, menggantikan Perpres 16/2018
  - Batas Pengadaan Langsung **konstruksi naik ke Rp 400 juta** (non-konstruksi tetap Rp 200 juta)
  - Penguatan e-procurement dan katalog elektronik
  - Penyederhanaan prosedur kualifikasi

**PERIZINAN USAHA:**
- **PP 28/2025** → pembaruan sistem OSS-RBA (Berbasis Risiko), lebih terintegrasi dan digital
- NIB via OSS mencakup seluruh perizinan dasar termasuk Persetujuan Lingkungan

**SERTIFIKASI BADAN USAHA (SBU):**
- **Permen PU No. 6/2025** → menggantikan Permen PUPR 8/2022
  - Perubahan struktur klasifikasi dan subklasifikasi
  - Ketentuan gred, ekuitas, dan persyaratan SKK diperketat

**SERTIFIKASI TENAGA KERJA (SKK):**
- **SK Dirjen Bina Konstruksi No. 114/2024** → daftar jabatan kerja terbaru
  - SKA dan SKT sudah tidak berlaku → semua pakai **SKK** (jenjang 1–9)

**K3 / KESELAMATAN KONSTRUKSI:**
- **Permen PUPR 10/2021** → RK3K wajib di semua proyek konstruksi
- **PP 50/2012** → SMK3 wajib untuk perusahaan dengan ≥100 karyawan atau risiko tinggi
- **ISO 45001:2018** → standar internasional K3, diakui KAN

**LINGKUNGAN:**
- **PP 22/2021** → Persetujuan Lingkungan (bukan lagi "Izin Lingkungan")
- **PermenLHK 4/2021** → penetapan jenis kegiatan yang wajib AMDAL / UKL-UPL / SPPL

**KETENAGALISTRIKAN:**
- **Permen ESDM 12/2021** → SBUJPTL untuk kontraktor ketenagalistrikan
- **Permen ESDM 6/2022** → SKTTK untuk tenaga teknik ketenagalistrikan

---
Ada regulasi tertentu yang ingin didalami lebih lanjut? Atau ingin tahu implikasinya untuk bisnis Anda?`,
        },
        strategi_tender: {
          keywords: ["strategi tender", "tips tender", "menang tender", "evaluasi tender", "go no go", "analisis tender", "peluang tender", "persiapan tender"],
          answer: `Menang tender itu bukan soal keberuntungan — ada strategi yang bisa dipelajari dan dilatih.

**Pertama, analisis Go/No-Go dulu.** Sebelum memutuskan ikut, evaluasi 7 faktor: kesesuaian kualifikasi, ketersediaan tenaga ahli, lokasi proyek, persaingan, harga perkiraan vs kemampuan, track record, dan risiko teknis. Platform kami punya **Mini App Go/No-Go Analyzer** yang bisa membantu ini secara terstruktur.

**Kedua, harga penawaran yang kompetitif tapi realistis.** Harga terlalu rendah berisiko merugi, terlalu tinggi kalah. Gunakan kalkulator HPP kami untuk estimasi yang akurat.

**Ketiga, kelengkapan dan kualitas dokumen.** Banyak peserta gugur di tahap administrasi. Checklist compliance 30+ poin tersedia di Mini Apps.

**Keempat, teknis yang kuat.** Metode Pelaksanaan dan RK3K yang detail dan realistis bisa jadi pembeda di evaluasi teknis.

**Kelima, pahami aturan evaluasi.** Apakah paket ini sistem gugur, sistem nilai, atau EBLUP? Ini menentukan strategi harga.

Di bagian mana yang paling ingin Anda perdalam?`
        },
        jaminan: {
          keywords: ["jaminan", "jaminan penawaran", "jaminan pelaksanaan", "jaminan uang muka", "jaminan pemeliharaan", "bank garansi", "surety bond", "hitung jaminan"],
          answer: `Jaminan dalam tender ada empat jenis yang berbeda fungsi dan besarannya.

**Jaminan Penawaran**: 1–3% dari HPS, berlaku 60–90 hari. Wajib diserahkan bersama dokumen penawaran.

**Jaminan Pelaksanaan**: 5% dari nilai kontrak (kalau harga penawaran lebih dari 80% HPS) atau 5% dari HPS (kalau harga di bawah 80% HPS). Diserahkan saat penandatanganan kontrak.

**Jaminan Uang Muka**: Sama dengan nilai uang muka yang diterima — biasanya 20–30% dari nilai kontrak. Berlaku sampai uang muka lunas diperhitungkan.

**Jaminan Pemeliharaan**: 5% dari nilai pekerjaan. Diserahkan saat PHO sebagai pengganti retensi.

Jaminan bisa berupa Bank Garansi atau Surety Bond. Keduanya sah secara hukum, tapi beberapa instansi tertentu hanya menerima Bank Garansi — perlu dicek di dokumen lelang.

Platform kami punya **Kalkulator Jaminan** di Mini Apps yang bisa menghitung otomatis keempat jenis jaminan sekaligus. Mau saya bantu hitung untuk kasus spesifik Anda?`
        },
        denda_keterlambatan: {
          keywords: ["denda", "denda keterlambatan", "hitung denda", "denda kontrak", "keterlambatan proyek", "perhitungan denda"],
          answer: `Denda keterlambatan diatur dalam dokumen kontrak, mengacu pada Permen PUPR 22/2023. Besarannya adalah **1/1000 (satu permil) per hari** dari nilai bagian pekerjaan yang terlambat — atau dari nilai kontrak keseluruhan, tergantung formulasi kontrak.

Contoh sederhana: kalau nilai kontrak Rp 1 miliar dan terlambat 10 hari, dendanya = 1/1000 × Rp 1 M × 10 = Rp 10 juta.

Denda maksimal biasanya 5% dari nilai kontrak. Setelah itu PPK bisa mempertimbangkan pemutusan kontrak.

Ada perbedaan penting antara keterlambatan yang bisa diklaim sebagai **force majeure** (bencana alam, dll) dan yang tidak. Kalau ada kondisi force majeure, kontraktor bisa mengajukan addendum perpanjangan waktu tanpa denda.

Platform kami punya **Kalkulator Denda** di Mini Apps — bisa menghitung secara otomatis dengan memasukkan nilai kontrak dan jumlah hari keterlambatan. Apakah ada kasus spesifik yang perlu dihitung?`
        },
        asosiasi: {
          keywords: ["asosiasi", "gapensi", "inkindo", "gapeksindo", "kadin", "asosiasi bujk", "daftar asosiasi", "manfaat asosiasi"],
          answer: `Keanggotaan asosiasi BUJK sangat penting — karena **LSBU yang menerbitkan SBU dibentuk oleh asosiasi-asosiasi ini**. Tanpa keanggotaan aktif, pengajuan SBU tidak bisa diproses.

**Rantai kelembagaan yang perlu dipahami:**
Asosiasi BUJK Terakreditasi → membentuk **LSBU** → LSBU dilisensi **LPJK** & diakreditasi **KAN** → LSBU menerbitkan SBU.

**Asosiasi terakreditasi yang umum dikenal:**

*Kontraktor (Pelaksana):* GAPENSI (sipil umum), GAPEKSINDO (elektrikal/mekanikal), ABGRI (bangunan gedung), APAKSINDO, dan lainnya.

*Konsultan (Perencana & Pengawas):* INKINDO, ASPEKINDO, PERKINDO.

*Spesialis:* AKLINDO (listrik), ASPADIN (drainase), dan berbagai asosiasi bidang khusus.

Proses keanggotaan: isi formulir anggota, bayar iuran, dapat kartu anggota — ini jadi dasar pengajuan SBU ke LSBU yang terafiliasi asosiasi tersebut.

Pilihan asosiasi berpengaruh ke subklasifikasi SBU yang bisa diambil. Bidang usahanya apa? Saya bisa bantu tentukan asosiasi yang paling sesuai.`
        },
        kbli: {
          keywords: ["kbli", "kode kbli", "kbli konstruksi", "klasifikasi usaha", "pilih kbli", "kbli 41", "kbli 42", "kbli 43", "kbli 2025", "kbli 2020", "kbli terbaru"],
          answer: `KBLI (Klasifikasi Baku Lapangan Usaha Indonesia) untuk sektor konstruksi ada di kelompok 41, 42, dan 43. Penting dicatat: **KBLI 2025 sudah menggantikan KBLI 2020** — pastikan menggunakan kode KBLI yang sesuai versi terbaru saat mendaftar di OSS.

**KBLI 41**: Konstruksi Gedung — bangunan residensial, komersial, perkantoran, dan fasilitas umum.

**KBLI 42**: Konstruksi Bangunan Sipil — jalan, jembatan, rel, jaringan pipa, saluran irigasi, pelabuhan, bandara.

**KBLI 43**: Konstruksi Khusus — instalasi listrik, mekanikal, HVAC, pekerjaan finishing, demolisi.

Pemilihan KBLI sangat penting karena menentukan:
- Jenis izin yang diperlukan dari OSS-RBA
- Subklasifikasi SBU yang bisa diambil
- Tender yang bisa diikuti

Kalau KBLI tidak sesuai dengan pekerjaan yang diikuti tender, bisa kena gugur di tahap kualifikasi. Ada baiknya juga cek apakah kode KBLI yang sudah tercantum di NIB Anda sudah mengacu ke KBLI 2025 — jika belum, perlu diperbarui lewat OSS.

Bidang pekerjaan yang digeluti apa? Saya bisa bantu tentukan KBLI yang paling tepat.`
        },
        perpanjangan_sbu: {
          keywords: ["perpanjang sbu", "perpanjangan sbu", "sbu mau habis", "sbu kadaluarsa", "renewal sbu", "masa berlaku sbu"],
          answer: `SBU berlaku **3 tahun** dan wajib diperpanjang sebelum habis masa berlakunya. Kalau sampai kedaluwarsa, SBU otomatis tidak aktif dan perusahaan tidak bisa ikut tender.

Proses perpanjangan SBU serupa dengan pengajuan baru — tetap lewat LSBU yang terafiliasi asosiasi, dengan administrasi melalui portal SIKI LPJK. Perlu verifikasi asosiasi dan bayar PNBP. Yang berbeda, perusahaan sudah punya data historis di sistem jadi prosesnya sedikit lebih cepat.

**Yang perlu disiapkan untuk perpanjangan:**
- Dokumen perusahaan terbaru (akta perubahan jika ada, NIB, NPWP)
- SKK tenaga ahli yang masih berlaku — ini sering jadi hambatan karena SKK juga punya masa berlaku 3 tahun
- Laporan keuangan terbaru
- Bukti anggota asosiasi yang masih aktif

**Saran penting:** Mulai proses perpanjangan minimal 3 bulan sebelum SBU berakhir. Jangan tunggu mepet, karena kalau ada kendala dokumen, prosesnya bisa lebih lama.

Kapan SBU yang sekarang habis masa berlakunya?`
        },
        laporan_proyek: {
          keywords: ["laporan harian", "laporan mingguan", "laporan bulanan", "laporan proyek", "progress proyek", "dokumentasi proyek", "mutual check"],
          answer: `Laporan proyek adalah kewajiban kontraktual yang juga jadi bukti hukum kemajuan pekerjaan.

**Laporan Harian** dibuat setiap hari kerja, mencakup: cuaca, jumlah pekerja, material masuk, peralatan yang digunakan, pekerjaan yang dilakukan, dan dokumentasi foto. Ditandatangani Site Manager dan Direksi Lapangan.

**Laporan Mingguan** merangkum kemajuan 7 hari — berapa persen yang sudah tercapai vs rencana. Jika ada deviasi, perlu ada penjelasan dan rencana kejar.

**Laporan Bulanan** lebih komprehensif — termasuk kurva S, foto dokumentasi per item pekerjaan, realisasi vs rencana, isu dan risiko, rencana bulan berikutnya.

**Berita Acara Kemajuan (Mutual Check)** adalah dasar pencairan termin pembayaran — biasanya dibuat per 25–30% kemajuan pekerjaan.

Semua template laporan ini tersedia di **Generator Dokumen** platform kami. Apakah ada format laporan tertentu yang ingin dibuat atau ingin saya bantu draftkan?`
        },
        platform_fitur: {
          keywords: ["fitur platform", "fitur dokumender", "apa saja fitur", "bisa apa", "platform ini bisa", "layanan platform", "apa yang ada di platform", "cara pakai platform"],
          answer: `DokumenTender.com menyediakan ekosistem lengkap untuk kebutuhan dokumen dan sertifikasi konstruksi. Ini gambaran fitur utamanya:

**1. Layanan Konsultasi & Pengurusan**
Legalitas (PT/CV), Perizinan (OSS-RBA), SBU (K1–B2), SKK, ISO/SMK3, Tender, dan Proyek. Masing-masing ada halaman detail dengan konsultasi gratis.

**2. OpenClaw Agent Hub**
11 agen AI spesialis — dari legalitas, SBU, SKK, ISO, tender, proyek, sampai review dokumen. Akses di /agent-hub.

**3. Generator Dokumen**
9 template siap pakai: surat penawaran, pakta integritas, metode pelaksanaan, RK3K, SPMK, BAST, addendum kontrak, dll.

**4. Mini Apps & Kalkulator (8 tools)**
- Kalkulator Jaminan (penawaran, pelaksanaan, uang muka, pemeliharaan)
- Kalkulator Denda Keterlambatan
- Go/No-Go Tender Analyzer
- Estimasi Biaya SBU & SKK
- Compliance Checker (30+ poin)
- Kalkulator HPP Material
- Progress Tracker Proyek
- Analisis Anggaran

**5. Chat AI (di sini!)**
Tanya jawab, konsultasi, saran, dan pembuatan draft dokumen langsung.

Ada fitur yang ingin dicoba atau dijelaskan lebih detail?`
        },
        saran_mulai: {
          keywords: ["mulai dari mana", "langkah pertama", "baru mulai", "baru berdiri", "perusahaan baru", "kontraktor baru", "mau jadi kontraktor", "cara jadi kontraktor"],
          answer: `Kalau Anda baru memulai sebagai kontraktor konstruksi, ini urutan langkah yang paling logis dan efisien:

**Langkah 1 — Dirikan Badan Usaha**
PT lebih disarankan kalau mau ikut tender pemerintah. Urus akta notaris, pengesahan AHU, NIB lewat OSS, dan NPWP badan usaha. Estimasi 7–14 hari.

**Langkah 2 — Daftar ke Asosiasi BUJK**
Pilih asosiasi BUJK terakreditasi sesuai bidang pekerjaan. Keanggotaan ini wajib karena **LSBU yang menerbitkan SBU dibentuk oleh asosiasi**.

**Langkah 3 — Siapkan SKK Tenaga Ahli**
Minimal 1 PJT (Penanggung Jawab Teknis) dengan SKK jenjang sesuai gred yang ditarget. SKK diterbitkan oleh **LSP** yang dilisensi BNSP dan diakreditasi KAN. Ini yang sering jadi bottleneck.

**Langkah 4 — Urus SBU lewat LSBU**
Ajukan ke LSBU yang terafiliasi dengan asosiasi Anda. Administrasi melalui portal SIKI LPJK. Estimasi 14–21 hari kerja.

**Langkah 5 — SIUJK (jika diperlukan)**
Di beberapa daerah masih diminta sebagai pelengkap SBU.

**Langkah 6 — Mulai Ikut Tender**
Cek LPSE nasional atau LPSE daerah, analisis dengan Go/No-Go Analyzer, siapkan dokumen.

Kami bisa bantu di setiap tahap. Sekarang posisinya sudah sampai mana?`
        },
        terima_kasih: {
          keywords: ["terima kasih", "makasih", "thanks", "thx", "terimakasih", "tq", "helpful", "membantu"],
          answer: `Sama-sama, senang bisa membantu! Semoga informasinya berguna untuk keperluan Anda.

Kalau nanti ada pertanyaan lagi — soal SBU, SKK, legalitas, tender, atau butuh draft dokumen — jangan ragu untuk tanya kembali. Saya selalu siap.

Semoga urusan bisnis konstruksinya lancar dan proyeknya sukses!`
        },

        tkdn_p3dn: {
          keywords: ["tkdn", "tingkat kandungan dalam negeri", "p3dn", "produk dalam negeri", "kandungan lokal", "komponen lokal", "wajib dalam negeri", "tkdn minimum", "preferensi dalam negeri", "pddn", "penggunaan produk dalam negeri"],
          answer: `**TKDN (Tingkat Kandungan Dalam Negeri)** adalah kebijakan wajib dalam pengadaan pemerintah berdasarkan **PP No. 29 Tahun 2018** tentang Pemberdayaan Industri (P3DN).

**Ketentuan wajib TKDN dalam tender pemerintah:**
- Barang/jasa dengan TKDN + BMP (Bobot Manfaat Perusahaan) ≥ **40%** → **wajib diutamakan**
- Jika ada produk lokal yang memenuhi 40%, tidak boleh menggunakan produk impor
- Wajib mencantumkan nilai TKDN dalam dokumen penawaran

**Cara menghitung dan membuktikan TKDN:**
1. Gunakan **e-TKDN** di portal TKDN Kemenperin (tkdn.kemenperin.go.id) untuk cek produk yang sudah tersertifikasi
2. Kontraktor wajib melampirkan **Sertifikat TKDN** untuk produk bersertifikat
3. Produk belum tersertifikat? Bisa menggunakan **Surat Pernyataan TKDN** (self-declaration) — tapi berisiko digugat pesaing

**BMP (Bobot Manfaat Perusahaan):**
Poin tambahan untuk perusahaan yang memiliki:
- Sertifikasi K3 (ISO 45001/SMK3)
- Standar Mutu (ISO 9001)
- Pemberdayaan UMK/kemitraan
- Bina lingkungan/CSR

**Preferensi harga:** Penawaran produk dalam negeri mendapat preferensi harga **15%** dibanding produk impor — artinya produk lokal boleh 15% lebih mahal dan tetap menang.

**Sanksi ketidakpatuhan TKDN:** Kontrak dapat dibatalkan, penyedia masuk daftar hitam.

Apakah butuh bantuan mengecek TKDN untuk produk tertentu atau menyiapkan dokumen TKDN dalam tender?`
        },

        evaluasi_penawaran: {
          keywords: ["evaluasi penawaran", "sistem gugur", "sistem nilai", "eblup", "penilaian penawaran", "cara evaluasi tender", "metode evaluasi", "kualifikasi teknis", "penilaian teknis", "ambang batas teknis", "nilai teknis", "harga terendah evaluasi", "harga terendah terkoreksi", "afkir penawaran"],
          answer: `Dalam sistem pengadaan pemerintah Indonesia, ada beberapa **metode evaluasi penawaran** yang berbeda tergantung jenis pekerjaan:

---
**1. Sistem Gugur (paling umum untuk konstruksi)**
Penawaran dievaluasi secara berurutan: administrasi → teknis → harga. Kalau gugur di satu tahap, tidak lanjut ke tahap berikutnya.
- Administrasi: kelengkapan dokumen, jaminan penawaran, TKDN
- Teknis: metode pelaksanaan, personel, peralatan, jadwal
- Harga: harga terendah yang responsif

Dalam sistem gugur, **pemenang adalah harga terendah yang memenuhi semua syarat administrasi dan teknis**.

---
**2. Sistem Nilai (Merit Point)**
Evaluasi menggabungkan skor teknis (bobot lebih tinggi) dan harga. Biasanya digunakan untuk:
- Pekerjaan **jasa konsultansi** (kontraktor desain/pengawas)
- Pekerjaan kompleks yang membutuhkan kualitas teknis tinggi

Formula: Nilai Akhir = (Bobot Teknis × Skor Teknis) + (Bobot Harga × Skor Harga)

---
**3. EBLUP (Evaluasi Biaya selama Umur Pakai)**
Untuk pengadaan yang biaya operasional jangka panjangnya signifikan (contoh: genset, kendaraan, peralatan besar). Tidak hanya harga beli, tapi total biaya operasi + pemeliharaan selama masa kontrak.

---
**4. Pagu Anggaran / HPS**
- Penawaran **di atas HPS (Harga Perkiraan Sendiri)** → langsung gugur
- HPS bukan rahasia — bisa dilihat di dokumen pengadaan
- **Koreksi Aritmatika:** jika ada kesalahan hitung di BOQ, dilakukan koreksi dan nilai terkoreksi yang digunakan

**Tips praktis:**
- Cek ambang batas teknis (passing grade) di dokumen — biasanya 70 atau 75
- Pastikan semua personel kunci punya SKK yang sesuai jenjang yang diminta
- Harga penawaran di bawah 80% HPS → wajib klarifikasi kewajaran harga

Mau tanya lebih dalam soal salah satu sistem evaluasi ini?`
        },

        eprocurement_lpse: {
          keywords: ["lpse", "spse", "e-procurement", "sirup", "rup", "daftar lpse", "cara ikut tender online", "portal pengadaan", "inaproc", "inaproc.lkpp", "e tender", "etender", "daftar vendor pemerintah", "cara ikut lelang", "cara ikut tender pemerintah", "registrasi lpse", "verifikasi lpse", "e katalog", "ekatalog", "katalog elektronik", "e-purchasing"],
          answer: `**Ekosistem E-Procurement Pemerintah Indonesia** dikelola oleh **LKPP (Lembaga Kebijakan Pengadaan Barang/Jasa Pemerintah)** dan terintegrasi dalam beberapa platform:

---
**Portal Utama:**
| Platform | URL | Fungsi |
|----------|-----|--------|
| **INAPROC** | inaproc.lkpp.go.id | Portal utama pengadaan nasional |
| **SPSE** | Berbeda tiap instansi | Sistem Pengadaan Secara Elektronik |
| **SIRUP** | sirup.lkpp.go.id | Rencana Umum Pengadaan (RUP) |
| **Katalog Elektronik** | e-katalog.lkpp.go.id | E-purchasing produk terdaftar |
| **SIKaP** | sikap.lkpp.go.id | Data kualifikasi penyedia |

---
**Cara Daftar Menjadi Penyedia di LPSE:**

**Langkah 1 — Daftar di SIKaP (wajib)**
Masuk ke sikap.lkpp.go.id → Daftar → Isi profil perusahaan lengkap → Upload dokumen (NIB, NPWP, SBU, SKK, Akte, dll)

**Langkah 2 — Verifikasi ke LPSE Terdekat**
Datang ke LPSE setempat (biasanya di kantor pemerintah daerah atau K/L) dengan dokumen asli untuk verifikasi. Setelah verifikasi, akun aktif.

**Langkah 3 — Ikuti Tender**
Login ke SPSE instansi yang sedang buka tender. Pantau SIRUP untuk melihat paket pengadaan yang direncanakan sebelum dilelang.

---
**SIRUP — Rencana Umum Pengadaan:**
Setiap instansi pemerintah wajib mengumumkan seluruh rencana pengadaan tahunan di SIRUP. Ini adalah sumber informasi terbaik untuk mencari peluang tender **sebelum dilelang** — bisa digunakan untuk persiapan lebih matang.

Cara filter di SIRUP:
- Pilih K/L atau Pemerintah Daerah
- Filter berdasarkan jenis pekerjaan (konstruksi, konsultansi, barang)
- Cek nilai dan metode pengadaan

---
**Katalog Elektronik (E-Katalog):**
Penyedia bisa mendaftarkan produk ke e-Katalog LKPP. Instansi pemerintah bisa langsung beli (e-purchasing) tanpa proses tender. Syaratnya: produk sudah terstandarisasi, harga kompetitif, TKDN terpenuhi.

Sudah terdaftar di LPSE/SIKaP atau baru akan memulai registrasi?`
        },

        sbu_konsultan: {
          keywords: ["sbu konsultan", "sbu konsultansi", "sbu perencana", "sbu pengawas", "inkindo", "konsultan konstruksi sbu", "sbu jasa konsultansi", "konsultan teknik", "konsultan desain", "konsultan perencanaan", "konsultan pengawasan", "badan usaha konsultan", "sbu kp", "sbu kq", "sbu kr"],
          answer: `**SBU untuk Jasa Konsultansi Konstruksi** berbeda dari SBU kontraktor (jasa pelaksana konstruksi). Ada dua jenis utama:

---
**1. SBU Jasa Konsultansi Konstruksi Perencana (BUJKP)**
Untuk perusahaan yang mengerjakan:
- Perencanaan arsitektur (desain bangunan)
- Perencanaan rekayasa (struktur, ME, sipil)
- Perencanaan tata lingkungan dan kota

**Gred:**
- **Kecil (K)** → Modal usaha > Rp 100 juta, min. 1 tenaga ahli SKK
- **Menengah (M)** → Modal > Rp 500 juta, tenaga ahli lebih banyak
- **Besar (B)** → Modal > Rp 2 miliar, tenaga ahli senior

**2. SBU Jasa Konsultansi Konstruksi Pengawas (BUJKPP)**
Untuk perusahaan yang mengerjakan:
- Pengawasan konstruksi (supervisi/MK)
- Manajemen Konstruksi
- Pengujian dan inspeksi

**Subklasifikasi konsultan** (berbeda dari kontraktor):
- **AR** – Arsitektur
- **SI** – Sipil
- **EL** – Elektrikal
- **ME** – Mekanikal
- **LB** – Lansekap/Lingkungan Binaan
- **LP** – Lingkungan dan Pertambangan
- **KL** – Manajemen Konstruksi

**Asosiasi konsultan yang terakreditasi:**
- **INKINDO** (Ikatan Nasional Konsultan Indonesia) — terbesar
- **PERKINDO** (Persatuan Konsultan Indonesia)

**Persyaratan khusus konsultan:**
- Tenaga ahlinya harus punya **SKK** bidang yang sesuai
- Tidak boleh merangkap sebagai kontraktor pelaksana pada proyek yang sama
- Biasanya diminta dalam tender dengan sistem nilai (merit point)

Apakah perusahaannya bergerak di bidang perencana, pengawas, atau keduanya?`
        },

        pemutusan_kontrak: {
          keywords: ["pemutusan kontrak", "putus kontrak", "terminasi kontrak", "kontrak diputus", "sanksi pemutusan", "wanprestasi", "kontraktor wanprestasi", "blacklist", "daftar hitam", "kontraktor di blacklist", "kontrak diakhiri", "teguran kontrak", "surat teguran ppk"],
          answer: `**Pemutusan Kontrak dalam Pengadaan Pemerintah** diatur dalam Perpres 46/2025 dan berlaku ketentuan berikut:

---
**Alasan PPK dapat memutus kontrak terhadap penyedia:**
1. Kontraktor tidak mulai kerja dalam 14 hari setelah SPMK diterbitkan tanpa alasan sah
2. Kemajuan pekerjaan terlambat lebih dari **kritiskal (50% progress terlambat >15%)**
3. Terbukti melakukan korupsi, kolusi, atau pemalsuan dokumen
4. Penyedia menyerahkan sebagian besar pekerjaan ke subkontraktor tanpa izin
5. Penyedia tidak patuh terhadap perintah PPK atau pengawas
6. Akumulasi denda keterlambatan telah mencapai **5% dari nilai kontrak**

**Alasan penyedia dapat memutus kontrak:**
1. PPK tidak membayar prestasi pekerjaan lebih dari **28 hari kalender** setelah tagihan diajukan
2. Kejadian force majeure berkepanjangan > 90 hari sehingga tidak memungkinkan penyelesaian

---
**Prosedur pemutusan kontrak:**
1. **Surat Peringatan I** → diberi kesempatan perbaikan 14 hari
2. **Surat Peringatan II** → jika tidak ada perbaikan
3. **Surat Peringatan III** → terakhir sebelum pemutusan
4. **Surat Pemutusan Kontrak** → efektif setelah diterima penyedia

---
**Konsekuensi pemutusan kontrak terhadap penyedia:**
- **Jaminan Pelaksanaan dicairkan** (jika pemutus PPK karena wanprestasi penyedia)
- **Daftar Hitam (Blacklist)** — larangan mengikuti pengadaan pemerintah selama **1–2 tahun**
- Penagihan balik atas kerugian negara (jika ada)
- Pekerjaan yang sudah selesai dibayar sesuai volume, yang belum selesai dilanjutkan penyedia baru

---
**Cara penyedia keluar dari Daftar Hitam:**
- Masa sanksi harus habis (tidak bisa dipercepat)
- Pastikan tidak ada kasus hukum yang menggantung
- Setelah masa berakhir, status otomatis terangkat di portal SIRUP/LPSE

Apakah ada situasi kontrak tertentu yang sedang dihadapi?`
        },

        subkontraktor_kontrak: {
          keywords: ["subkontraktor", "sub kontraktor", "subkon", "subkont", "pekerjaan subkont", "penyedia spesialis", "subkontraktor wajib", "daftar subkontraktor", "persetujuan subkont", "penunjukan subkontraktor", "aturan subkont", "boleh subkont", "subkontraktor pemerintah"],
          answer: `**Ketentuan Subkontraktor dalam Kontrak Pemerintah** (Perpres 46/2025):

---
**Batasan umum:**
- Kontraktor utama **tidak boleh menyerahkan seluruh pekerjaan** kepada subkontraktor
- Penyerahan ke subkontraktor harus **seijin tertulis dari PPK**
- Pekerjaan yang disubkontrakkan tetap menjadi **tanggung jawab kontraktor utama**

**Kapan subkontraktor wajib:**
- Untuk pekerjaan **spesialis** yang membutuhkan SBU/kompetensi tertentu yang tidak dimiliki kontraktor utama (contoh: pondasi tiang pancang, instalasi listrik tegangan tinggi, ground anchor)
- Sebagian K/L mensyaratkan subkont UMK/koperasi lokal minimal **30% dari nilai kontrak**

**Ketentuan subkont UMK/koperasi:**
Sejak Perpres 16/2018 (dilanjutkan di Perpres 46/2025), untuk paket pekerjaan konstruksi di atas nilai tertentu, kontraktor besar wajib bermitra atau mensubkontrakkan sebagian pekerjaan kepada **UMK (Usaha Mikro Kecil) atau koperasi** — terutama untuk pekerjaan sederhana yang bisa dikerjakan lokal.

**Cara mendapat persetujuan subkont dari PPK:**
1. Ajukan **Surat Permohonan Subkontrak** ke PPK sebelum pekerjaan dimulai
2. Lampirkan profil subkontraktor (NIB, SBU/sertifikasi relevan, pengalaman)
3. Cantumkan jenis pekerjaan, nilai, dan jadwal yang disubkontrakkan
4. Tunggu persetujuan tertulis — jangan mulai subkont sebelum ada persetujuan

**Risiko jika subkont tanpa izin:**
- Dianggap wanprestasi → bisa jadi alasan pemutusan kontrak
- Masuk Daftar Hitam

---
**Pembayaran subkontraktor:**
Pembayaran ke subkontraktor adalah urusan kontraktor utama dengan subkont-nya. PPK tidak wajib membayar langsung ke subkont, kecuali diperjanjikan dalam kontrak.

Ada yang perlu diklarifikasi soal subkont di proyek tertentu?`
        },

        force_majeure: {
          keywords: ["force majeure", "keadaan memaksa", "bencana alam", "banjir proyek", "gempa di proyek", "covid proyek", "pandemi kontrak", "force majeur", "keadaan kahar", "kahar", "addendum force majeure", "perpanjangan karena bencana", "perpanjangan waktu bencana"],
          answer: `**Force Majeure (Keadaan Kahar)** dalam kontrak konstruksi pemerintah diatur dalam Perpres 46/2025 dan clausul kontrak standar.

---
**Definisi Force Majeure:**
Keadaan di luar kendali para pihak yang tidak dapat diantisipasi dan tidak dapat dihindari, sehingga mengakibatkan kewajiban kontrak tidak dapat dipenuhi.

**Yang termasuk force majeure:**
- Bencana alam (gempa, banjir besar, longsor, tsunami)
- Wabah/pandemi yang dinyatakan resmi
- Kerusuhan/huru-hara berskala luas
- Perang atau konflik bersenjata
- Kebijakan pemerintah yang menghalangi pelaksanaan

**Yang TIDAK termasuk force majeure:**
- Cuaca buruk biasa (hujan, panas)
- Kenaikan harga material (kecuali ada ketentuan eskalasi harga)
- Kesulitan keuangan penyedia
- Keterlambatan pasokan material akibat kelalaian penyedia

---
**Prosedur klaim force majeure:**

**Langkah 1 — Notifikasi segera**
Penyedia wajib memberitahu PPK secara tertulis **dalam 14 hari kalender** sejak terjadinya force majeure. Terlambat notifikasi bisa membatalkan klaim.

**Langkah 2 — Dokumentasi**
Lampirkan: foto/video kejadian, pernyataan pemerintah/BPBD/otoritas terkait, laporan kerugian, dan estimasi dampak waktu.

**Langkah 3 — Addendum Kontrak**
Jika klaim diterima PPK, dibuat addendum berisi:
- Perpanjangan waktu pelaksanaan (tidak terkena denda)
- Kompensasi biaya jika ada (force majeure yang menimbulkan biaya tambahan nyata)

**Langkah 4 — Jika berkepanjangan (> 90 hari)**
Baik PPK maupun penyedia berhak mengajukan pemutusan kontrak atas dasar force majeure. Penyedia berhak atas pembayaran pekerjaan yang sudah selesai, tanpa denda.

---
**Catatan penting:** Force majeure bukan blanket excuse — harus dibuktikan dengan dokumen resmi. PPK punya hak verifikasi dan bisa menolak klaim yang tidak didukung bukti kuat.

Ada kondisi di lapangan yang ingin dikonsultasikan lebih lanjut?`
        },

        oss_rba_detail: {
          keywords: ["oss rba", "pp 28/2025", "pp 28 2025", "perizinan berbasis risiko", "nib risiko", "risiko rendah", "risiko menengah", "risiko tinggi", "perubahan oss", "sistem oss baru", "oss 2025", "perizinan baru 2025", "reformasi perizinan"],
          answer: `**PP 28/2025 — Reformasi Perizinan Berusaha Berbasis Risiko (OSS-RBA)**

PP No. 28 Tahun 2025 merupakan revisi signifikan atas PP 5/2021 tentang Penyelenggaraan Perizinan Berusaha Berbasis Risiko. Regulasi ini mulai berlaku pada pertengahan 2025.

---
**Perubahan utama PP 28/2025:**

**1. Penyederhanaan Klasifikasi Risiko**
- **Risiko Rendah** → NIB sudah cukup, tidak perlu sertifikat standar tambahan
- **Risiko Menengah Rendah** → NIB + Sertifikat Standar (self-declaration)
- **Risiko Menengah Tinggi** → NIB + Sertifikat Standar (verifikasi pemerintah)
- **Risiko Tinggi** → NIB + Izin (perlu persetujuan aktif dari pemerintah)

**2. Integrasi Persetujuan Lingkungan**
Persetujuan lingkungan (AMDAL/UKL-UPL/SPPL) sekarang lebih terintegrasi ke dalam NIB lewat OSS — tidak perlu mengurus secara terpisah untuk sebagian besar usaha risiko rendah-menengah.

**3. Peningkatan Peran Pemda**
Pemerintah daerah mendapat kewenangan lebih besar dalam penerbitan izin sektoral, dengan standar pelayanan yang lebih ketat (SLA 3–5 hari kerja).

**4. Digitalisasi Penuh**
Seluruh proses via **oss.go.id** — tidak ada lagi proses manual di loket untuk kebanyakan jenis usaha.

---
**Untuk bisnis konstruksi, yang perlu diperhatikan:**
- **NIB** (Nomor Induk Berusaha) otomatis mencakup KBLI sesuai bidang usaha
- **Izin Usaha Jasa Konstruksi** lewat OSS terintegrasi, tapi **SBU** masih terpisah melalui LSBU/LPJK
- SIUJK (Surat Izin Usaha Jasa Konstruksi) untuk beberapa daerah masih diminta — cek ketentuan pemda setempat

---
**Cara mengurus perizinan usaha konstruksi via OSS:**
1. Akses oss.go.id → login/daftar
2. Masukkan KBLI sesuai bidang (contoh: 41010 untuk konstruksi bangunan gedung)
3. Sistem otomatis tentukan klasifikasi risiko
4. Ikuti tahapan: NIB → Sertifikat Standar/Izin → Persetujuan Lingkungan
5. Dokumen tambahan diupload sesuai checklist yang muncul

Sedang proses perizinan usaha baru atau perubahan/perpanjangan izin yang sudah ada?`
        },

        surat_dukungan_bank: {
          keywords: ["surat dukungan bank", "kemampuan keuangan", "bukti keuangan tender", "neraca keuangan", "laporan keuangan tender", "kekayaan bersih", "modal kerja tender", "surat referensi bank", "bank garansi kemampuan", "finansial penyedia", "keuangan perusahaan tender"],
          answer: `**Dokumen Kemampuan Keuangan dalam Tender Pemerintah**

Panitia tender sering mensyaratkan bukti kemampuan keuangan untuk memastikan penyedia mampu membiayai pekerjaan sebelum pembayaran dari PPK.

---
**Dokumen yang umum diminta:**

**1. Surat Dukungan Bank / Referensi Bank**
- Diterbitkan oleh bank umum (bukan BPR)
- Nilai dukungan minimal sesuai yang dipersyaratkan dokumen (biasanya 10–15% dari nilai paket)
- Mencantumkan: nama perusahaan, NPWP, plafon kredit yang bisa didukung
- Berlaku: biasanya 30–90 hari
- Biaya: tergantung bank, umumnya Rp 500 ribu–Rp 2 juta

**2. Neraca Keuangan**
- Laporan neraca **2 tahun terakhir** yang sudah diaudit (untuk paket besar)
- Paket menengah: neraca cukup dari akuntan publik bersertifikat
- Paket kecil: neraca internal yang ditandatangani direktur

**3. Nilai Kekayaan Bersih (Net Worth)**
Dalam kualifikasi SBU/tender, kekayaan bersih = Aset − Kewajiban. Minimal kekayaan bersih:
- SBU Gred Kecil K1: > Rp 50 juta
- SBU Gred Kecil K2/K3: > Rp 150–500 juta
- SBU Gred Menengah M1/M2: > Rp 1–10 miliar

**4. SPTS (Surat Pernyataan Tidak dalam Sengketa)**
Beberapa panitia mensyaratkan ini sebagai pelengkap, terutama untuk paket besar.

---
**Tips mengurus Surat Dukungan Bank:**
- Hubungi relationship manager bank rekening utama perusahaan
- Minta diterbitkan dalam **2–3 hari kerja** (bank besar biasanya bisa cepat)
- Pastikan nama perusahaan dan NPWP persis sama dengan di dokumen tender
- Simpan softcopy untuk keperluan mendatang (format sering bisa dipakai berulang dengan pembaruan tanggal)

Butuh panduan lain soal dokumen kualifikasi tender?`
        },
      };

      // ─── Scoring KB ────────────────────────────────────────────────────
      let bestAnswer = "";
      let bestScore = 0;

      // Boost score dengan konteks history — topik yang relevan dapat bonus
      const historyBoostTopics: Record<string, string[]> = {
        sbu_gred: ["sbu", "gred", "kualifikasi"],
        sbu_proses: ["sbu", "lpjk", "siki"],
        skk_info: ["skk", "tenaga ahli", "kompetensi"],
        legalitas: ["pt", "cv", "badan usaha"],
        perizinan: ["oss", "izin", "perizinan"],
        iso_smk3: ["iso", "smk3", "k3"],
        tender: ["tender", "pengadaan", "penawaran"],
        proyek: ["proyek", "kontrak", "pelaksanaan"],
        jaminan: ["jaminan", "bank garansi"],
        denda_keterlambatan: ["denda", "keterlambatan"],
        tkdn_p3dn: ["tkdn", "kandungan dalam negeri", "produk lokal"],
        evaluasi_penawaran: ["evaluasi", "sistem gugur", "penawaran"],
        eprocurement_lpse: ["lpse", "spse", "pengadaan online"],
        sbu_konsultan: ["konsultan", "perencana", "pengawas"],
        pemutusan_kontrak: ["pemutusan", "putus kontrak", "blacklist"],
        subkontraktor_kontrak: ["subkontraktor", "subkont", "subkontrak"],
        force_majeure: ["force majeure", "kahar", "bencana"],
        surat_dukungan_bank: ["dukungan bank", "keuangan", "neraca"],
      };

      for (const [key, item] of Object.entries(kb)) {
        let score = 0;
        for (const kw of item.keywords) {
          if (q.includes(kw)) score += kw.split(" ").length * 5;
        }
        for (const kw of item.keywords) {
          const words = kw.split(" ");
          for (const word of words) {
            if (word.length > 4 && q.includes(word)) score += 1;
          }
        }
        // Bonus jika topik ini relevan dengan history percakapan
        const boostWords = historyBoostTopics[key] || [];
        if (score > 0 && boostWords.some(w => historyTopics.includes(w))) score += 3;

        if (score > bestScore) {
          bestScore = score;
          bestAnswer = item.answer;
        }
      }

      // ─── Greeting detection ────────────────────────────────────────────
      const greetings = ["halo", "hai", "hello", "hi ", "selamat", "pagi", "siang", "malam", "sore", "permisi", "assalam", "hei"];
      const isGreeting = greetings.some(g => q.includes(g)) && q.length < 50;

      // ─── Off-topic detection ───────────────────────────────────────────
      const offTopicPatterns = [
        "resep", "masak", "makanan", "restoran", "film", "musik", "lagu",
        "cuaca", "berita politik", "olahraga", "sepak bola", "basket",
        "crypto", "bitcoin", "saham", "forex", "game", "gaming",
        "artis", "selebritis", "gosip", "drakor", "drama korea", "anime",
        "dokter", "obat", "medis", "rumah sakit", "penyakit",
        "astrologi", "zodiak", "ramalan", "hukum pidana",
        "wisata", "liburan", "hotel", "travel"
      ];
      const isOffTopic = offTopicPatterns.some(p => q.includes(p)) && bestScore < 3;

      // ─── Koreksi Misconception (prioritas tinggi) ──────────────────────
      let correctionAnswer = "";
      for (const c of corrections) {
        if (c.trigger.some(t => q.includes(t))) {
          correctionAnswer = c.response;
          break;
        }
      }

      // ─── Draft/Task Intent ─────────────────────────────────────────────
      let draftAnswer = "";
      if (isDraftIntent) {
        for (const [, tmpl] of Object.entries(draftTemplates)) {
          if (tmpl.trigger.some(t => q.includes(t))) {
            draftAnswer = tmpl.answer;
            break;
          }
        }
        // Kalau draft intent tapi tidak ada template spesifik, bantu arahkan
        if (!draftAnswer) {
          draftAnswer = `Baik, saya siap membantu membuat draft dokumen. Agar hasilnya tepat sasaran, bisa disebutkan lebih spesifik dokumen apa yang dibutuhkan?

Dokumen yang bisa saya bantu draftkan langsung:
- **Surat Penawaran** — untuk pengajuan penawaran tender
- **Pakta Integritas** — dokumen wajib tender
- **Surat Pernyataan** — tidak pailit, tidak blacklist, dll
- **Metode Pelaksanaan** — narasi teknis cara mengerjakan proyek
- **RK3K** — Rencana Keselamatan Konstruksi Kontrak
- **SPMK** — Surat Perintah Mulai Kerja
- **Berita Acara PHO/FHO** — serah terima pekerjaan
- **Addendum Kontrak** — perubahan nilai/waktu/lingkup
- **Surat Kuasa** — kuasa penandatanganan untuk tender

Ketikkan nama dokumen yang dibutuhkan, saya siapkan kerangkanya.`;
        }
      }

      // ─── Konteks lanjutan dari history — pertanyaan pendek tapi relevan ─
      let contextAnswer = "";
      if (!bestAnswer && !correctionAnswer && !draftAnswer && q.length < 30) {
        // Pertanyaan sangat singkat seperti "berapa biayanya?" atau "berapa lama?"
        if ((q.includes("berapa") || q.includes("berapa lama") || q.includes("biaya") || q.includes("harga")) && historyTopics.length > 50) {
          if (historyTopics.includes("sbu")) {
            contextAnswer = kb.harga?.answer || "";
          } else if (historyTopics.includes("skk")) {
            contextAnswer = `Untuk SKK, biaya bervariasi tergantung jenjang dan LSP yang dipilih. Secara umum:

- **SKK Tenaga Terampil (Jenjang 1–5)**: Rp 1,5–4 juta
- **SKK Tenaga Ahli Jenjang 6 (Muda)**: Rp 3–6 juta
- **SKK Tenaga Ahli Jenjang 7 (Madya)**: Rp 5–10 juta
- **SKK Tenaga Ahli Jenjang 8 (Utama)**: Rp 8–15 juta

Biaya sudah termasuk pendampingan portofolio dan biaya LSP. PNBP ke BNSP sekitar Rp 300–500 ribu terpisah.

Berapa orang yang ingin disertifikasi?`;
          }
        }
        if ((q.includes("lama") || q.includes("waktu") || q.includes("proses")) && historyTopics.includes("sbu")) {
          contextAnswer = `Untuk SBU, estimasi waktu dari dokumen lengkap sampai terbit sekitar **14–21 hari kerja**. Yang bisa memperlambat biasanya: SKK yang belum aktif di sistem, dokumen keuangan kurang, atau antrean verifikasi di asosiasi.

Kalau dokumennya sudah rapi semua, bisa lebih cepat.`;
        }
      }

      // ─── Pilih respons terbaik ─────────────────────────────────────────
      let finalAnswer = "";

      if (isGreeting) {
        finalAnswer = `Halo! Senang bisa ngobrol dengan Anda.

Saya asisten AI dari **DokumenTender.com** — platform layanan dokumen dan sertifikasi konstruksi Indonesia. Saya bisa membantu Anda dengan:

- Informasi dan konsultasi seputar **SBU, SKK, Legalitas, Perizinan, ISO/SMK3, SBUJPTL, SKTTK**
- Panduan lengkap **dokumen tender** (TKDN, evaluasi penawaran, LPSE/SPSE, strategi)
- Panduan **dokumen proyek** (kontrak, addendum, force majeure, subkontraktor)
- **Draft dokumen** siap pakai — surat penawaran, pakta integritas, RK3K, SPMK, addendum, surat kuasa, dll
- **Regulasi terkini**: Perpres 46/2025, Permen PU 6/2025, PP 28/2025 OSS-RBA
- Meluruskan informasi yang kurang tepat (perubahan regulasi, istilah usang, dll)

Mau mulai dari mana? Ceritakan kondisi usaha atau kebutuhan yang sedang dihadapi.`;

      } else if (correctionAnswer) {
        finalAnswer = correctionAnswer;

      } else if (draftAnswer) {
        finalAnswer = draftAnswer;

      } else if (contextAnswer) {
        finalAnswer = contextAnswer;

      } else if (isOffTopic) {
        const offTopicReplies = [
          `Pertanyaan yang menarik — tapi jujur saja, itu di luar yang saya kuasai. Saya spesialisasi di dunia dokumen dan sertifikasi konstruksi Indonesia, jadi untuk topik "${rawMsg.slice(0, 40)}" saya tidak ingin memberikan jawaban yang tidak akurat.\n\nKalau ada yang mau ditanyakan seputar SBU, SKK, legalitas, tender, atau proyek konstruksi — saya siap bantu sepenuhnya.`,
          `Hmm, sepertinya pertanyaan itu tidak masuk ke area yang saya tangani. Fokus saya di layanan dokumen konstruksi — SBU, SKK, perizinan, ISO, tender, dan proyek. Di luar itu, saya tidak ingin memberikan informasi yang tidak akurat.\n\nAda yang bisa saya bantu di bidang konstruksi?`,
          `Untuk pertanyaan itu saya tidak bisa membantu dengan baik karena di luar bidang keahlian saya. Saya lebih paham soal dunia dokumen dan sertifikasi konstruksi.\n\nKalau ada pertanyaan seputar SBU, SKK, legalitas PT/CV, perizinan OSS-RBA, atau dokumen tender — itu yang saya suka!`
        ];
        finalAnswer = offTopicReplies[Math.floor(Math.random() * offTopicReplies.length)];

      } else if (bestAnswer && bestScore >= 2) {
        finalAnswer = bestAnswer;

      } else {
        // Fallback dengan konteks dari history jika ada
        const topicHint = historyTopics.includes("sbu") ? " khususnya seputar SBU" 
          : historyTopics.includes("skk") ? " seputar SKK"
          : historyTopics.includes("tender") ? " soal tender"
          : "";
        const fallbackReplies = [
          `Hmm, saya belum bisa menemukan jawaban yang pas untuk pertanyaan itu${topicHint}. Mungkin bisa Anda ceritakan lebih spesifik lagi?\n\nKalau menyangkut SBU, SKK, legalitas, perizinan, ISO/SMK3, tender, atau proyek konstruksi — saya pasti bisa bantu. Atau kalau butuh konsultasi mendalam, coba buka **Agent Hub** di menu utama.`,
          `Pertanyaan Anda menarik, tapi saya butuh konteks lebih untuk bisa menjawab dengan tepat. Bisa diperjelas maksudnya ke arah mana?\n\nTopik yang saya kuasai: SBU, SKK, legalitas PT/CV, perizinan OSS-RBA, ISO/SMK3, dokumen tender, dan dokumen proyek konstruksi. Saya juga bisa **buatkan draft dokumen** kalau diperlukan.`,
          `Saya belum bisa menjawab itu dengan tepat dari informasi yang ada. Apakah pertanyaannya terkait sertifikasi, legalitas, tender, atau proyek konstruksi? Kalau iya, coba tanyakan lebih spesifik — atau kalau perlu **draft dokumen** tertentu, sebutkan saja nama dokumennya.`
        ];
        finalAnswer = fallbackReplies[Math.floor(Math.random() * fallbackReplies.length)];
      }

      await new Promise(r => setTimeout(r, 180));

      const chatFooter = `\n\n---\n*Untuk membuat draft dokumen lebih akurat dan lengkap dengan persona dan knowledge base yang relevan, bisa diakses di **[chat.dokumentender.com](https://chat.dokumentender.com)***`;
      finalAnswer = finalAnswer + chatFooter;

      res.json({ 
        reply: finalAnswer,
        timestamp: new Date().toISOString(),
      });
    } catch (err) {
      res.status(500).json({ message: "Gagal memproses pesan" });
    }
  });

  // ─── CONSULTATIONS ──────────────────────────────────────────────────────────

  // Submit consultation request (public – works with or without login)
  app.post("/api/consultations", async (req: any, res) => {
    try {
      const { serviceType, name, email, phone, companyName, message } = req.body;
      if (!serviceType || !name || !email || !message) {
        return res.status(400).json({ message: "serviceType, name, email, dan message wajib diisi" });
      }
      const validServices = ["legalitas", "perizinan", "sbu", "skk", "iso-smk3", "tender", "proyek", "umum"];
      if (!validServices.includes(serviceType)) {
        return res.status(400).json({ message: "serviceType tidak valid" });
      }
      const userId = req.user?.claims?.sub || null;
      const c = await storage.createConsultation({ serviceType, name, email, phone: phone || null, companyName: companyName || null, message, userId, status: "pending", adminNotes: null });
      res.status(201).json(c);
    } catch (err) {
      res.status(500).json({ message: "Gagal menyimpan permintaan konsultasi" });
    }
  });

  // Get current user's consultations
  app.get("/api/consultations/mine", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const list = await storage.getConsultationsByUser(userId);
      res.json(list);
    } catch (err) {
      res.status(500).json({ message: "Gagal memuat konsultasi" });
    }
  });

  // Get all consultations (admin)
  app.get("/api/consultations", isAuthenticated, async (req: any, res) => {
    try {
      const { serviceType } = req.query;
      const list = serviceType ? await storage.getConsultationsByService(serviceType as string) : await storage.getConsultations();
      res.json(list);
    } catch (err) {
      res.status(500).json({ message: "Gagal memuat konsultasi" });
    }
  });

  // Update consultation status
  app.patch("/api/consultations/:id/status", isAuthenticated, async (req: any, res) => {
    try {
      const id = parseInt(req.params.id);
      const { status, adminNotes } = req.body;
      const validStatuses = ["pending", "contacted", "in_progress", "completed", "cancelled"];
      if (!validStatuses.includes(status)) return res.status(400).json({ message: "Status tidak valid" });
      const updated = await storage.updateConsultationStatus(id, status, adminNotes);
      if (!updated) return res.status(404).json({ message: "Konsultasi tidak ditemukan" });
      res.json(updated);
    } catch (err) {
      res.status(500).json({ message: "Gagal update status konsultasi" });
    }
  });

  // ─── GENERATED DOCUMENTS ────────────────────────────────────────────────────

  app.get("/api/generated-docs", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const docs = await storage.getGeneratedDocumentsByUser(userId);
      res.json(docs);
    } catch (err) {
      res.status(500).json({ message: "Gagal memuat dokumen" });
    }
  });

  app.get("/api/generated-docs/:id", isAuthenticated, async (req: any, res) => {
    try {
      const doc = await storage.getGeneratedDocument(parseInt(req.params.id));
      if (!doc) return res.status(404).json({ message: "Dokumen tidak ditemukan" });
      res.json(doc);
    } catch (err) {
      res.status(500).json({ message: "Gagal memuat dokumen" });
    }
  });

  app.post("/api/generated-docs", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { templateId, templateName, kategori, formData, generatedContent } = req.body;
      if (!templateId || !templateName || !kategori || !generatedContent) {
        return res.status(400).json({ message: "templateId, templateName, kategori, dan generatedContent wajib diisi" });
      }
      const doc = await storage.createGeneratedDocument({
        userId, templateId, templateName, kategori,
        formData: typeof formData === "string" ? formData : JSON.stringify(formData || {}),
        generatedContent,
      });
      res.status(201).json(doc);
    } catch (err) {
      res.status(500).json({ message: "Gagal menyimpan dokumen" });
    }
  });

  app.delete("/api/generated-docs/:id", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const doc = await storage.getGeneratedDocument(parseInt(req.params.id));
      if (!doc) return res.status(404).json({ message: "Dokumen tidak ditemukan" });
      if (doc.userId !== userId) return res.status(403).json({ message: "Tidak diizinkan" });
      await storage.deleteGeneratedDocument(doc.id);
      res.json({ success: true });
    } catch (err) {
      res.status(500).json({ message: "Gagal menghapus dokumen" });
    }
  });

  // ─── NOTIFICATIONS ───────────────────────────────────────────────────────────

  app.get("/api/notifications", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const list = await storage.getNotificationsByUser(userId);
      res.json(list);
    } catch (err) {
      res.status(500).json({ message: "Gagal memuat notifikasi" });
    }
  });

  app.get("/api/notifications/unread-count", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const count = await storage.getUnreadCount(userId);
      res.json({ count });
    } catch (err) {
      res.status(500).json({ message: "Gagal memuat jumlah notifikasi" });
    }
  });

  app.post("/api/notifications", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { title, message, type, link } = req.body;
      if (!title || !message) return res.status(400).json({ message: "title dan message wajib diisi" });
      const n = await storage.createNotification({ userId, title, message, type: type || "info", isRead: false, link: link || null });
      res.status(201).json(n);
    } catch (err) {
      res.status(500).json({ message: "Gagal membuat notifikasi" });
    }
  });

  app.patch("/api/notifications/:id/read", isAuthenticated, async (req: any, res) => {
    try {
      const updated = await storage.markNotificationRead(parseInt(req.params.id));
      if (!updated) return res.status(404).json({ message: "Notifikasi tidak ditemukan" });
      res.json(updated);
    } catch (err) {
      res.status(500).json({ message: "Gagal update notifikasi" });
    }
  });

  app.patch("/api/notifications/read-all", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      await storage.markAllNotificationsRead(userId);
      res.json({ success: true });
    } catch (err) {
      res.status(500).json({ message: "Gagal update notifikasi" });
    }
  });

  app.delete("/api/notifications/:id", isAuthenticated, async (req: any, res) => {
    try {
      await storage.deleteNotification(parseInt(req.params.id));
      res.json({ success: true });
    } catch (err) {
      res.status(500).json({ message: "Gagal menghapus notifikasi" });
    }
  });

  // ─── AGENT SESSIONS & MESSAGES ──────────────────────────────────────────────

  app.get("/api/agent-sessions", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const sessions = await storage.getAgentSessionsByUser(userId);
      res.json(sessions);
    } catch (err) {
      res.status(500).json({ message: "Gagal memuat sesi" });
    }
  });

  app.post("/api/agent-sessions", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { title, activeAgents } = req.body;
      const session = await storage.createAgentSession({
        userId, title: title || "Sesi Konsultasi Baru",
        activeAgents: activeAgents || [],
        status: "active",
      });
      res.status(201).json(session);
    } catch (err) {
      res.status(500).json({ message: "Gagal membuat sesi" });
    }
  });

  app.patch("/api/agent-sessions/:id", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const id = parseInt(req.params.id);
      const session = await storage.getAgentSession(id);
      if (!session) return res.status(404).json({ message: "Sesi tidak ditemukan" });
      if (session.userId !== userId) return res.status(403).json({ message: "Tidak diizinkan" });
      const updated = await storage.updateAgentSession(id, req.body);
      res.json(updated);
    } catch (err) {
      res.status(500).json({ message: "Gagal update sesi" });
    }
  });

  app.delete("/api/agent-sessions/:id", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const id = parseInt(req.params.id);
      const session = await storage.getAgentSession(id);
      if (!session) return res.status(404).json({ message: "Sesi tidak ditemukan" });
      if (session.userId !== userId) return res.status(403).json({ message: "Tidak diizinkan" });
      await storage.deleteAgentSession(id);
      res.json({ success: true });
    } catch (err) {
      res.status(500).json({ message: "Gagal menghapus sesi" });
    }
  });

  app.get("/api/agent-sessions/:id/messages", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const id = parseInt(req.params.id);
      const session = await storage.getAgentSession(id);
      if (!session) return res.status(404).json({ message: "Sesi tidak ditemukan" });
      if (session.userId !== userId) return res.status(403).json({ message: "Tidak diizinkan" });
      const messages = await storage.getAgentMessages(id);
      res.json(messages);
    } catch (err) {
      res.status(500).json({ message: "Gagal memuat pesan" });
    }
  });

  app.post("/api/agent-sessions/:id/messages", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const sessionId = parseInt(req.params.id);
      const session = await storage.getAgentSession(sessionId);
      if (!session) return res.status(404).json({ message: "Sesi tidak ditemukan" });
      if (session.userId !== userId) return res.status(403).json({ message: "Tidak diizinkan" });

      const { role, agentId, content } = req.body;
      if (!role || !content) return res.status(400).json({ message: "role dan content wajib diisi" });

      const msg = await storage.createAgentMessage({ sessionId, role, agentId: agentId || null, content });

      // Update session timestamp
      await storage.updateAgentSession(sessionId, { updatedAt: new Date() } as any);

      res.status(201).json(msg);
    } catch (err) {
      res.status(500).json({ message: "Gagal menyimpan pesan" });
    }
  });

  // ─── DOCUMENT VERIFICATIONS ──────────────────────────────────────────────────

  app.get("/api/verifications", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const list = await storage.getVerificationsByUser(userId);
      res.json(list);
    } catch (err) {
      res.status(500).json({ message: "Gagal memuat verifikasi" });
    }
  });

  app.post("/api/verifications", async (req: any, res) => {
    try {
      const { documentType, documentNumber, holderName, issuerName, requestNotes } = req.body;
      if (!documentType || !documentNumber || !holderName) {
        return res.status(400).json({ message: "documentType, documentNumber, dan holderName wajib diisi" });
      }
      const validTypes = ["sbu", "skk", "nib", "npwp", "kontrak", "lainnya"];
      if (!validTypes.includes(documentType)) {
        return res.status(400).json({ message: "documentType tidak valid" });
      }
      const userId = req.user?.claims?.sub || null;
      const v = await storage.createVerification({
        documentType, documentNumber, holderName,
        issuerName: issuerName || null,
        requestNotes: requestNotes || null,
        userId,
        status: "pending",
        verificationResult: null,
      });

      // Auto-simulate verification after 2s (mock logic for now)
      setTimeout(async () => {
        const mockStatus = ["verified", "not_found", "expired"][Math.floor(Math.random() * 3)];
        const mockResults: Record<string, string> = {
          verified: `Dokumen ${documentType.toUpperCase()} No. ${documentNumber} VALID — terdaftar atas nama ${holderName}. Diterbitkan oleh ${issuerName || "Lembaga terkait"}.`,
          not_found: `Dokumen ${documentType.toUpperCase()} No. ${documentNumber} TIDAK DITEMUKAN dalam database. Pastikan nomor dokumen sudah benar.`,
          expired: `Dokumen ${documentType.toUpperCase()} No. ${documentNumber} KADALUARSA. Masa berlaku telah habis. Silakan perpanjang melalui layanan terkait.`,
        };
        await storage.updateVerificationStatus(v.id, mockStatus, mockResults[mockStatus]);
      }, 3000);

      res.status(201).json(v);
    } catch (err) {
      res.status(500).json({ message: "Gagal membuat permintaan verifikasi" });
    }
  });

  app.get("/api/verifications/:id", async (req: any, res) => {
    try {
      const v = await storage.getVerification(parseInt(req.params.id));
      if (!v) return res.status(404).json({ message: "Verifikasi tidak ditemukan" });
      res.json(v);
    } catch (err) {
      res.status(500).json({ message: "Gagal memuat verifikasi" });
    }
  });

  // ─── SAVED CALCULATIONS ──────────────────────────────────────────────────────

  app.get("/api/saved-calculations", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const list = await storage.getSavedCalculationsByUser(userId);
      res.json(list);
    } catch (err) {
      res.status(500).json({ message: "Gagal memuat kalkulasi" });
    }
  });

  app.post("/api/saved-calculations", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { calcType, title, inputData, resultSummary } = req.body;
      if (!calcType || !title || !resultSummary) {
        return res.status(400).json({ message: "calcType, title, dan resultSummary wajib diisi" });
      }
      const calc = await storage.createSavedCalculation({
        userId, calcType, title, resultSummary,
        inputData: typeof inputData === "string" ? inputData : JSON.stringify(inputData || {}),
      });
      res.status(201).json(calc);
    } catch (err) {
      res.status(500).json({ message: "Gagal menyimpan kalkulasi" });
    }
  });

  app.delete("/api/saved-calculations/:id", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const calcs = await storage.getSavedCalculationsByUser(userId);
      const calc = calcs.find(c => c.id === parseInt(req.params.id));
      if (!calc) return res.status(404).json({ message: "Kalkulasi tidak ditemukan atau bukan milik Anda" });
      await storage.deleteSavedCalculation(calc.id);
      res.json({ success: true });
    } catch (err) {
      res.status(500).json({ message: "Gagal menghapus kalkulasi" });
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
    mekanikal: "Pekerjaan Mekanikal Elektrikal Plumbing (MEP)",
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
      "RENCANA K3 KONSTRUKSI",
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
      "SURAT PERNYATAAN",
      "METODE PELAKSANAAN",
      "JADWAL PELAKSANAAN",
      "DAFTAR PERSONIL",
      "DAFTAR PERALATAN",
      "RENCANA K3 KONSTRUKSI",
      "RINCIAN HARGA PENAWARAN",
      "ANALISA HARGA SATUAN",
      "REKAPITULASI BIAYA",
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
  const today = new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
  const projectTypeMethods: Record<string, string> = {
    gedung: `
A. PEKERJAAN PERSIAPAN
   1. Mobilisasi & Demobilisasi
      - Mobilisasi peralatan berat dan kendaraan proyek ke lokasi
      - Pembangunan barak kerja, kantor lapangan, dan gudang material
      - Pemasangan papan nama proyek sesuai format PPK/owner
      - Pemasangan pagar pengaman proyek (safety fence) sesuai perimeter
      - Pengukuran dan pematokan ulang (setting out) berdasarkan gambar kerja
      - Instalasi sementara listrik, air kerja, dan drainase lapangan
   
   2. K3 & Persiapan Keamanan Kerja
      - Briefing K3 harian (toolbox meeting) sebelum mulai kerja
      - Pemasangan safety sign, jalur evakuasi, APAR, dan P3K
      - APD wajib: helm, rompi, sepatu safety, sarung tangan, kacamata

B. PEKERJAAN SIPIL & STRUKTUR
   1. Pekerjaan Tanah
      - Galian tanah sesuai gambar rencana pondasi
      - Lantai kerja (lean concrete) dengan mutu beton minimal K-100
      - Urugan dan pemadatan tanah kembali sesuai spesifikasi (CBR)
      - Disposal material galian ke lokasi yang disetujui PPK
   
   2. Pekerjaan Pondasi
      - Pemasangan tiang pancang / bored pile sesuai data sondir/boring
      - Pile cap dan tie beam sesuai gambar struktur
      - Pengujian pile load test sesuai spesifikasi teknis
   
   3. Pekerjaan Beton Bertulang
      - Bekisting (formwork) — menggunakan plywood 12mm + rangka besi
      - Pembesian — sesuai gambar tulangan (bar bending schedule)
      - Pengecoran beton readymix mutu K-300/K-350 sesuai spesifikasi
      - Perawatan (curing) beton selama minimal 14 hari
      - Uji kuat tekan silinder (compression test) per 50 m³ atau per lantai
   
   4. Pekerjaan Struktural Baja (jika ada)
      - Fabrikasi sesuai shop drawing dan standar SNI 1729
      - Sambungan las dan baut sesuai kelas kekuatan
      - Uji NDT (Non-Destructive Test) pada sambungan kritis

C. PEKERJAAN ARSITEKTUR
   1. Pekerjaan Pasangan & Plesteran
      - Pasangan bata merah / bata ringan sesuai spesifikasi
      - Plesteran dan acian dengan campuran 1:4 atau sesuai spec
      - Keramik lantai dan dinding sesuai spec dan gambar finishing
   
   2. Pekerjaan Kusen, Pintu & Jendela
      - Frame aluminium/kayu sesuai spec dan gambar detail
      - Kaca sesuai spesifikasi (kaca tempered, kaca film, dll)
   
   3. Pekerjaan Pengecatan
      - Cat dasar (undercoat) 1 lapis + cat akhir 2 lapis
      - Brand cat sesuai spec (Nippon Paint, Dulux, atau setara)
      - Plamur sebelum pengecatan pada permukaan yang tidak rata

D. PENGENDALIAN MUTU & QUALITY CONTROL
   - Pengujian material sebelum digunakan (uji beton, besi, tanah)
   - Form inspeksi setiap tahapan pekerjaan (ITP — Inspection & Test Plan)
   - NCR (Non-Conformance Report) untuk setiap ketidaksesuaian
   - Dokumentasi foto harian: awal, proses, dan akhir setiap pekerjaan`,

    infrastruktur: `
A. PEKERJAAN PERSIAPAN
   1. Mobilisasi & Survei Lapangan
      - Survei topografi existing + profil memanjang & melintang
      - Pemetaan utilitas eksisting (pipa, kabel, saluran) sebelum galian
      - Pembuatan direksi keet, gudang, dan base camp pekerja
      - Koordinasi dengan instansi terkait (PLN, PDAM, Telkom, dll)
   
   2. Manajemen Lalu Lintas (Traffic Management)
      - Penyusunan TTMD (Traffic Management and Detour Plan)
      - Pemasangan rambu-rambu sementara dan lampu peringatan
      - Pagar pengaman di tepi galian dengan ketinggian > 1,2 m

B. PEKERJAAN TANAH & DRAINASE
   1. Galian Tanah Jalan / Saluran
      - Galian menggunakan excavator kapasitas 0.8–1.0 m³
      - Klasifikasi tanah galian sesuai SSKPBJ atau Doktek
      - Pembuangan material ke lokasi yang disetujui (disposal area)
   
   2. Timbunan & Pemadatan
      - Material pilihan (selected fill) dengan CBR ≥ 10% sebelum dipadatkan
      - Pemadatan dengan vibro roller atau stamper sesuai lebar
      - Uji kepadatan lapangan (Sand Cone / DCP) setiap 200 m layer

C. PEKERJAAN JALAN
   1. Sub Base & Base Course
      - Sub Base Granular kelas B — Agregat Material sesuai Spesifikasi Umum 2018
      - Base Course (LPA) Kelas A — CBR ≥ 90% setelah pemadatan
      - Pengujian CBR di laboratorium dan lapangan per 200 m
   
   2. Lapisan Perkerasan Aspal
      - Lapis Resap Pengikat (Prime Coat) — CSS-1 atau sesuai spec
      - AC-BC (Asphalt Concrete Binder Course) — sesuai JMF yang disetujui
      - AC-WC (Asphalt Concrete Wearing Course) — suhu hamparan ≥ 140°C
      - Core drill test untuk uji ketebalan dan density lapisan aspal
   
   3. Bangunan Pelengkap Jalan
      - Box culvert / gorong-gorong di titik perpotongan saluran
      - Kerb (kanstin) beton precast sesuai spesifikasi
      - Marka jalan dan rambu tetap sesuai SRLL

D. PENGENDALIAN MUTU (QA/QC JALAN)
   - JMF (Job Mix Formula) disetujui lab & PPK sebelum produksi
   - Uji Marshall test setiap pengiriman per 50 ton
   - Core drill uji ketebalan aspal setiap 500 m² atau sesuai Dok. Teknis`,

    sipil: `
A. PEKERJAAN PERSIAPAN
   - Mobilisasi peralatan dan personel ke lokasi proyek
   - Pembersihan lahan (land clearing) dari vegetasi dan hambatan
   - Pengukuran dan pemasangan bouwplank sesuai gambar kerja
   - Pembuatan saluran drainase sementara di sekitar area kerja

B. PEKERJAAN TANAH
   1. Galian Struktur
      - Galian tanah keras/lunak sesuai gambar rencana
      - Dewatering jika elevasi muka air tanah tinggi
      - Shore & bracing untuk galian dalam > 2 meter
   
   2. Urugan & Pemadatan
      - Urugan sirtu atau tanah pilihan lapis per lapis (max 30 cm/lapisan)
      - Pemadatan dengan vibro roller — density min 95% Proctor Modified
      - Uji kepadatan lapangan (Sand Cone) setiap 250 m² atau sesuai spec

C. PEKERJAAN BETON
   1. Beton Cor Setempat
      - Lantai kerja K-100, pondasi/struktur K-250/K-300 sesuai spec
      - Perancah (scaffolding) standar — beban terdistribusi merata
      - Readymix dari batching plant terdekat dengan surat jalan mutu
      - Slump test setiap truck readymix (slump 10±2 cm)
   
   2. Beton Precast
      - Fabrikasi di workshop tersetujui atau pabrik precast bersertifikat
      - Dokumen uji kuat tekan setiap batch
      - Pengangkutan dan pemasangan menggunakan mobile crane

D. PEKERJAAN DRAINASE & UTILITAS
   - Pemasangan pipa sesuai gambar dan spec material
   - Uji kebocoran pipa (pressure test / leak test)
   - Manhole dan struktur inlet/outlet sesuai gambar standar`,

    mekanikal: `
A. SCOPE PEKERJAAN MEKANIKAL, ELEKTRIKAL & PLUMBING (MEP)
   Pekerjaan MEP mencakup seluruh sistem penunjang bangunan yang terdiri dari:
   - Sistem Mekanikal: Plumbing, Fire Fighting, HVAC/Tata Udara
   - Sistem Elektrikal: Panel utama, distribusi daya, penerangan, grounding
   - Sistem Elektronik: Tata suara, CCTV, akses kontrol, BAS

B. PEKERJAAN PLUMBING
   1. Sistem Air Bersih
      - Instalasi pipa dari sumber (PDAM/Sumur) ke ground water tank
      - Sistem distribusi ke seluruh titik penggunaan (fixtures)
      - Pompa transfer dan pompa booster dengan backup otomatis
      - Uji tekan pipa air bersih: 15 kg/cm² selama 2 jam
   
   2. Sistem Air Kotor & Air Bekas
      - Pipa PVC SNI untuk air kotor (diameter 100–150mm), air bekas (50–75mm)
      - STP (Sewage Treatment Plant) sesuai kapasitas dan standar lingkungan
      - Uji kebocoran dan uji aliran sebelum penutupan shaft
   
   3. Sistem Hidran & Sprinkler
      - Hidran gedung dan hydrant box sesuai SNI 03-1745-2000
      - Sprinkler kepala tegak/datar sesuai NFPA 13 atau SNI
      - Pompa jockey, pompa utama, pompa darurat diesel

C. PEKERJAAN TATA UDARA (HVAC)
   - AC Central (Chilled Water) / AC Split / VRV sesuai spec
   - Ducting GI sesuai SMACNA, insulasi polyurethane atau glasswool
   - Balancing udara setelah komisioning — sesuai desain CFM
   - Uji fungsi (commissioning) seluruh sistem sebelum serah terima

D. PEKERJAAN ELEKTRIKAL
   1. Panel Listrik
      - MDP (Main Distribution Panel) — kapasitas sesuai perhitungan beban
      - SDP (Sub Distribution Panel) per lantai / zona
      - Panel penerangan & panel daya
      - Pengujian: megger test, earth continuity test, load test
   
   2. Instalasi Kabel & Lighting
      - Kabel sesuai spesifikasi (NYY, NYM, NYFGBY, dll)
      - Instalasi dalam konduit PVC/EMT sesuai standar
      - Lampu LED sesuai lux level yang disyaratkan per ruangan
      - Grounding system — tahanan ≤ 2 Ohm`,

    elektrikal: `
A. LINGKUP PEKERJAAN ELEKTRIKAL
   Pekerjaan meliputi seluruh instalasi sistem kelistrikan dari titik incoming PLN
   hingga terminal akhir (outlet/fixture) di seluruh area proyek.

B. PEKERJAAN PANEL TEGANGAN MENENGAH (TM)
   - Gardu transformator sesuai kebutuhan daya (KVA)
   - Kabel TM dari tiang PLN ke gardu — kabel N2XSY atau setara
   - Panel HV (High Voltage) dengan proteksi relay yang memadai
   - Komisioning dan pengujian bersama PLN (PLN Approval)

C. PEKERJAAN PANEL TEGANGAN RENDAH (TR)
   1. Panel Utama (LVMDP)
      - Panel baja dengan degree proteksi IP-54 minimal
      - MCB/MCCB, ELCB, busbar tembaga sesuai kapasitas
      - Sistem pengukuran (ammeter, voltmeter, KWH meter)
   
   2. Sub Panel & Panel Akhir
      - Distribusi daya ke setiap zona/lantai
      - Proteksi arus lebih dan arus bocor (RCD/ELCB)
      - Terminal grounding di setiap panel

D. INSTALASI KABEL & CONDUIT
   - Kabel NYY, NYM sesuai rating arus dan regulasi PUIL 2011
   - Conduit PVC/EMT, tray kabel, atau duct sesuai jalur
   - Sambungan kabel menggunakan konektor bersertifikat (bukan sambungan terbuka)
   - Labeling kabel dan wiring diagram terpasang di setiap panel

E. SISTEM PENERANGAN
   - Lampu LED sesuai desain pencahayaan (lux level)
   - Emergency lighting dengan baterai rechargeable min. 3 jam
   - Exit sign di seluruh jalur evakuasi
   - Kontrol penerangan (saklar/dimmer/timer) sesuai gambar

F. SISTEM GROUNDING & PENANGKAL PETIR
   - Grounding panel utama — elektroda bumi nilai ≤ 2 Ohm
   - Sistem penangkal petir konvensional/radius sesuai analisis risiko
   - Uji nilai tahanan grounding setelah instalasi selesai

G. PENGUJIAN & KOMISIONING
   - Megger test kabel setelah instalasi (resistansi insulasi ≥ 50 MΩ)
   - Earth continuity test, polarity test, load test
   - Uji trip ELCB/MCB, uji operasi panel
   - Serah terima dokumen: as-built, manual operasi, garansi material`
  };

  const templates: Record<string, string> = {
    "SURAT PENAWARAN": `
Nomor   : ${doc.companyName ? doc.companyName.substring(0, 4).toUpperCase() : "PT"}/SP/${new Date().getFullYear()}/${String(Math.floor(Math.random() * 900) + 100)}
Lampiran: 1 (satu) berkas dokumen penawaran
Perihal : Penawaran Harga Pekerjaan ${doc.projectName}

${doc.projectLocation || "[Kota]"}, ${today}

Kepada Yth.
Pejabat Pembuat Komitmen / Panitia Pengadaan
${doc.clientName || "[Pemberi Kerja/PPK]"}
di Tempat

Dengan hormat,

Menindaklanjuti Pengumuman Pelelangan / Permintaan Penawaran Pekerjaan 
"${doc.projectName}", dengan ini kami:

   Nama Perusahaan  : ${doc.companyName || "[Nama Perusahaan]"}
   Alamat           : ${doc.companyAddress || "[Alamat Perusahaan]"}
   NPWP             : ${doc.npwp || "[Nomor NPWP]"}
   Nomor SBU        : ${doc.sbuNumber || "[Nomor SBU]"}
   Klasifikasi SBU  : ${doc.sbuClassification || "[Klasifikasi]"}
   Direktur         : ${doc.directorName || "[Nama Direktur]"}

menyatakan dengan sesungguhnya bahwa kami:

1. Telah membaca, mempelajari, dan memahami seluruh isi Dokumen Pemilihan beserta 
   Addendum (jika ada), Berita Acara Penjelasan Pekerjaan, dan spesifikasi teknis.

2. Mengajukan Penawaran Harga untuk pekerjaan tersebut di atas sebesar:
   
   Rp ${doc.projectValue || "[NILAI PENAWARAN DALAM ANGKA]"}
   (${doc.projectValue ? "Terbilang dalam huruf sesuai nilai penawaran" : "[Nilai penawaran dalam huruf]"})
   
   Termasuk PPN 11%

3. Penawaran ini berlaku selama 90 (sembilan puluh) hari kalender terhitung sejak 
   tanggal batas akhir pemasukan penawaran.

4. Apabila penawaran kami diterima, kami sanggup menyelesaikan pekerjaan dalam 
   jangka waktu yang ditetapkan dalam Dokumen Pemilihan.

5. Penawaran ini mengikat kami dan kami tidak akan menarik diri dari penawaran 
   ini dalam masa berlakunya.

Bersama ini kami lampirkan dokumen penawaran yang terdiri dari dokumen administrasi, 
teknis, dan harga sesuai ketentuan Dokumen Pemilihan.

Atas perhatian dan kerjasamanya kami ucapkan terima kasih.

Hormat kami,
${doc.companyName || "[Nama Perusahaan]"}


Materai Rp 10.000,-


${doc.directorName || "[Nama Direktur]"}
Direktur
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
FORMULIR ISIAN KUALIFIKASI (FIK)
Pengadaan: ${doc.projectName}
Dasar: Perpres No. 12 Tahun 2021 & Perlem LKPP No. 12 Tahun 2021

═══════════════════════════════════════════════════════════════
A. DATA ADMINISTRASI UMUM
═══════════════════════════════════════════════════════════════
   1. Nama Perusahaan          : ${doc.companyName || "[Nama Perusahaan]"}
   2. Status Perusahaan        : PT (Perseroan Terbatas)
   3. Alamat Kantor Pusat      : ${doc.companyAddress || "[Alamat Lengkap]"}
   4. Telepon/Faks/Email       : [No. Telp] / [Faks] / [Email Perusahaan]
   5. NPWP                     : ${doc.npwp || "[Nomor NPWP 15 digit]"}
   6. Nomor SBU                : ${doc.sbuNumber || "[Nomor Sertifikat SBU]"}
   7. Klasifikasi/Subklasifikasi: ${doc.sbuClassification || "[Kode Klasifikasi — misal: BG001, SI001]"}
   8. Kualifikasi              : [Kecil/Menengah/Besar — sesuai SBU]
   9. Masa Berlaku SBU         : [Tanggal s.d. Tanggal]
   10. NIB                     : [Nomor Induk Berusaha dari OSS]

═══════════════════════════════════════════════════════════════
B. IZIN USAHA & LANDASAN HUKUM
═══════════════════════════════════════════════════════════════
   1. Akta Pendirian           : No. [Nomor Akta] Tgl [Tanggal] Notaris [Nama]
   2. Akta Perubahan Terakhir  : No. [Nomor Akta] Tgl [Tanggal] Notaris [Nama]
   3. SK Kemenkumham           : No. [Nomor SK] Tgl [Tanggal Pengesahan]
   4. NIB dari OSS             : [Nomor NIB] — Status: Aktif
   5. SIUJK / Izin Sektoral    : No. [Nomor SIUJK] Tgl [Tanggal] s.d. [Tanggal]

═══════════════════════════════════════════════════════════════
C. SUSUNAN PENGURUS PERUSAHAAN
═══════════════════════════════════════════════════════════════
   DIREKSI:
   1. Direktur Utama/Direktur  : ${doc.directorName || "[Nama Direktur]"}
      Kewarganegaraan          : WNI | No. KTP: [Nomor KTP]
      NPWP Pribadi             : [Nomor NPWP Pribadi]
   
   KOMISARIS:
   1. Komisaris Utama          : [Nama Komisaris]
      Kewarganegaraan          : WNI | No. KTP: [Nomor KTP]

═══════════════════════════════════════════════════════════════
D. DATA KEUANGAN
═══════════════════════════════════════════════════════════════
   1. Bank Rekening Perusahaan : [Nama Bank]
   2. Nomor Rekening           : [Nomor Rekening]
   3. PJBU (Penanggung Jawab Badan Usaha): ${doc.directorName || "[Nama Direktur]"}
   4. Laporan Keuangan Audit   : Tersedia (2 tahun terakhir, diaudit KAP)

═══════════════════════════════════════════════════════════════
E. PENGALAMAN PERUSAHAAN (5 Proyek Sejenis Terakhir)
═══════════════════════════════════════════════════════════════
No | Nama Pekerjaan          | Pemberi Kerja       | Nilai (Rp)   | Thn
---|-------------------------|---------------------|--------------|-----
1  | [Nama Proyek 1]         | [Instansi/Perus.]   | [Nilai]      | [Thn]
2  | [Nama Proyek 2]         | [Instansi/Perus.]   | [Nilai]      | [Thn]
3  | [Nama Proyek 3]         | [Instansi/Perus.]   | [Nilai]      | [Thn]
4  | [Nama Proyek 4]         | [Instansi/Perus.]   | [Nilai]      | [Thn]
5  | [Nama Proyek 5]         | [Instansi/Perus.]   | [Nilai]      | [Thn]

Catatan: Lengkapi dengan salinan kontrak dan BAST masing-masing proyek.

═══════════════════════════════════════════════════════════════
F. PERNYATAAN KUALIFIKASI
═══════════════════════════════════════════════════════════════
Dengan ini menyatakan bahwa data yang kami isi dalam formulir ini adalah 
benar dan lengkap. Apabila dikemudian hari terdapat ketidaksesuaian, kami
bersedia dikenai sanksi sesuai ketentuan yang berlaku.

${doc.projectLocation || "[Kota]"}, ${today}

${doc.companyName || "[Nama Perusahaan]"}


Materai Rp 10.000,-


${doc.directorName || "[Nama Direktur]"}
Direktur
`,

    "METODE PELAKSANAAN": `
METODE PELAKSANAAN PEKERJAAN
Nama Proyek : ${doc.projectName}
Lokasi      : ${doc.projectLocation || "[Lokasi Proyek]"}
Pemberi Kerja: ${doc.clientName || "[Nama PPK/Owner]"}
Nilai Kontrak: ${doc.projectValue || "[Nilai Kontrak]"}

Dasar Referensi:
- Spesifikasi Umum Bina Marga 2018 / SNI terkait sesuai jenis pekerjaan
- Peraturan K3 Konstruksi — PP No. 50/2012 tentang SMK3
- Dokumen Teknis (RKS, Gambar Rencana, dan BOQ Proyek)
${projectTypeMethods[doc.projectType] || projectTypeMethods.gedung}

E. RENCANA MANAJEMEN PROYEK
   1. Struktur Organisasi Proyek
      - Project Manager (PM): Koordinasi seluruh tim proyek
      - Site Manager: Pengawasan teknis lapangan harian
      - Quality Control: Pengujian dan dokumentasi mutu
      - K3 Officer: Safety briefing, inspeksi K3, laporan insiden
      - Surveyor: Pengukuran dan as-built data

   2. Jadwal Pelaporan
      - Laporan Harian: Dilaporkan ke owner/PPK setiap hari
      - Laporan Mingguan: Progress kurva S, foto, kendala
      - Laporan Bulanan: Termin pembayaran, deviasi jadwal

   3. Rencana Pengendalian Risiko
      - Identifikasi risiko sebelum mulai pekerjaan
      - Mitigasi untuk cuaca ekstrem, ketersediaan material, dan tenaga kerja
      - Contingency plan untuk pekerjaan pada jalur kritis
`,

    "JADWAL PELAKSANAAN": `
JADWAL PELAKSANAAN PEKERJAAN (KURVA S)
Nama Proyek  : ${doc.projectName}
Lokasi       : ${doc.projectLocation || "[Lokasi]"}
Pemberi Kerja: ${doc.clientName || "[PPK/Owner]"}

─────────────────────────────────────────────────────────────────────
RINGKASAN JADWAL PELAKSANAAN
─────────────────────────────────────────────────────────────────────
No | Uraian Pekerjaan                  | Durasi  | Minggu ke-
---|-----------------------------------|---------|-----------
1  | PERSIAPAN                         |         |
   | - Mobilisasi & Setting Out        | 2 minggu| 1-2
   | - Pembangunan direksi keet & gudang| 1 minggu| 1
   | - Pengukuran dan pematokan        | 1 minggu| 2
2  | PEKERJAAN TANAH & PONDASI        |         |
   | - Galian tanah                    | 2 minggu| 3-4
   | - Lantai kerja & pondasi          | 3 minggu| 4-6
   | - Pengujian (pile load test, dsb) | 1 minggu| 6
3  | PEKERJAAN STRUKTUR UTAMA         |         |
   | - Kolom lantai 1                  | 2 minggu| 7-8
   | - Balok & plat lantai 1           | 2 minggu| 8-9
   | - Kolom & struktur lanjutan       | 4 minggu| 10-13
4  | PEKERJAAN FINISHING              |         |
   | - Arsitektur & MEP               | 4 minggu| 14-17
   | - Pengecatan & finishing akhir    | 2 minggu| 17-18
5  | PENUTUPAN                        |         |
   | - Uji fungsi & commissioning      | 1 minggu| 19
   | - Pembersihan akhir & demobilisasi| 1 minggu| 19-20
   | - Serah terima pekerjaan (BAST-I) | 1 minggu| 20

─────────────────────────────────────────────────────────────────────
TOTAL DURASI PELAKSANAAN: 20 Minggu (140 Hari Kalender)
─────────────────────────────────────────────────────────────────────
Keterangan:
• Kurva S rencana (%) akan dilampirkan dalam format visual di dokumen resmi
• Jadwal ini dapat disesuaikan setelah SPMK diterima
• Lintasan kritis (Critical Path): Galian → Pondasi → Kolom → Atap → Finishing
• Setiap deviasi jadwal > 5% akan dibahas dalam rapat koordinasi mingguan

Monitoring & Kontrol:
• Nilai progres mingguan dilaporkan via form standar PPK/owner
• Earned Value Management (EVM) digunakan untuk deteksi deviasi dini
`,

    "SPESIFIKASI TEKNIS": `
SPESIFIKASI TEKNIS PEKERJAAN
Nama Proyek : ${doc.projectName}
Jenis       : ${doc.projectType ? ({"gedung":"Konstruksi Bangunan Gedung","infrastruktur":"Konstruksi Infrastruktur","sipil":"Pekerjaan Sipil","mekanikal":"MEP","elektrikal":"Elektrikal"}[doc.projectType] || doc.projectType) : "Konstruksi"}

A. STANDAR REFERENSI TEKNIS
   - SNI (Standar Nasional Indonesia) yang berlaku untuk setiap jenis pekerjaan
   - Spesifikasi Umum Bina Marga 2018 (untuk pekerjaan jalan & jembatan)
   - PBI 1971 / SNI 2847:2019 (untuk pekerjaan beton bertulang)
   - SNI 1729:2020 (untuk konstruksi baja)
   - PUIL 2011 (untuk instalasi listrik)
   - SMACNA (untuk instalasi ducting HVAC)

B. MUTU MATERIAL UTAMA
   Material Beton:
   - Semen   : Tipe I / OPC — SNI 15-2049-2004 (Semen Portland)
   - Pasir   : Pasir beton bersih, gradasi sesuai SNI, FM 2.3–3.1
   - Agregat : Split / koral 2/3 atau 1/2 cm — SNI 03-1750-1990
   - Air     : Air bersih bebas bahan kimia berbahaya
   - Beton readymix: sertifikat dari batching plant + slump test tiap truck
   
   Material Besi:
   - Besi beton ulir (BJTD-40) — SNI 2052:2017
   - Besi beton polos (BJTP-24) — SNI 2052:2017
   - Weld mesh: SNI yang berlaku
   
   Material Lainnya:
   - Cat: Nippon Paint, Dulux, atau setara (cat tembok, besi, kayu)
   - Keramik: Produk ber-SNI dengan toleransi dimensi ≤ 0,1%
   - Pintu/Jendela: Aluminium 3 inch ekstrusi 6063-T5 atau setara

C. PENGENDALIAN MUTU (QA/QC)
   Pengujian Rutin:
   - Compression test beton: per 50 m³ atau per tahapan struktur
   - Slump test: setiap kedatangan truck readymix
   - Uji tarik besi: per 10 ton atau setiap penggantian batch
   - Sand cone / DCP: setiap 250 m² untuk pekerjaan timbunan
   
   Dokumen Mutu:
   - ITP (Inspection & Test Plan) disepakati sebelum mulai kerja
   - NCR (Non-Conformance Report) setiap ketidaksesuaian ditemukan
   - MIR (Material Inspection Request) sebelum material digunakan
`,

    "DAFTAR PERSONIL": `
DAFTAR PERSONIL INTI PROYEK
Nama Proyek : ${doc.projectName}
Lokasi      : ${doc.projectLocation || "[Lokasi]"}

═══════════════════════════════════════════════════════════════════════════════
No | Nama               | Jabatan               | Pendidikan | SKK/Sertifikasi
===|====================|=======================|============|=================
1  | [Nama PM]          | Project Manager       | S1 Sipil   | SKK Ahli Manpro Madya
2  | [Nama SM]          | Site Manager          | S1 Sipil   | SKK Ahli Sipil Madya
3  | [Nama QC]          | Quality Control Mgr   | S1 Teknik  | SKK Ahli Mutu Konstruksi
4  | [Nama K3]          | K3 / Safety Officer   | S1/D3      | AK3 Umum / SKK K3 Konstruksi
5  | [Nama Surveyor]    | Surveyor              | D3/S1      | SKK Ahli Geodesi Muda
6  | [Nama Pelaksana 1] | Pelaksana Lapangan    | D3/SMK     | SKT Pelaksana Gedung/Sipil
7  | [Nama Pelaksana 2] | Pelaksana Lapangan    | D3/SMK     | SKT Pelaksana Gedung/Sipil
8  | [Nama Logistik]    | Logistik & Pengadaan  | D3/S1      | [Sertifikat Logistik]
9  | [Nama Admin]       | Administrasi Proyek   | D3/S1      | [Sertifikat Administrasi]
10 | [Nama Mandor]      | Mandor Lapangan       | SMK/SMA    | SKT Mandor Konstruksi
═══════════════════════════════════════════════════════════════════════════════

Keterangan Khusus PJT (Penanggung Jawab Teknis):
- PJT yang ditunjuk: [Nama] | SKK: [Nomor SKK] | Berlaku s.d: [Tanggal]
- PJT TIDAK merangkap di perusahaan/proyek lain selama masa kontrak
- Perubahan personel inti WAJIB mendapat persetujuan PPK/Owner terlebih dahulu

Catatan: CV lengkap, scan KTP, ijazah, dan SKK dilampirkan sebagai dokumen terpisah
`,

    "DAFTAR PERALATAN": `
DAFTAR PERALATAN UTAMA
Nama Proyek : ${doc.projectName}
Lokasi      : ${doc.projectLocation || "[Lokasi]"}

═══════════════════════════════════════════════════════════════════════════════════
No | Jenis Peralatan        | Merk/Type         | Kapasitas    | Jml | Kondisi | Status
===|========================|===================|==============|=====|=========|========
1  | Excavator              | Komatsu PC 200    | 0.9 m³       | 2   | Baik    | Milik
2  | Dump Truck             | Mitsubishi / Hino | 8 ton        | 4   | Baik    | Milik/Sewa
3  | Vibro Roller           | Sakai             | 8 ton        | 1   | Baik    | Sewa
4  | Concrete Pump          | Putzmeister       | 60 m³/jam    | 1   | Baik    | Sewa
5  | Concrete Mixer Truck   | Imer 3 m³         | 3 m³         | 2   | Baik    | Sewa
6  | Mobile Crane           | Tadano            | 25 ton       | 1   | Baik    | Sewa
7  | Tower Crane (jika ada) | Liebherr / XCMG   | [Kapasitas]  | 1   | Baik    | Sewa
8  | Vibrator Beton         | Wacker            | 50mm & 70mm  | 4   | Baik    | Milik
9  | Generator Set          | Caterpillar/Perkins| 80 KVA      | 1   | Baik    | Milik
10 | Welding Machine        | Lincoln/Miller    | 300 Amp      | 2   | Baik    | Milik
11 | Water Pump             | Submersible       | 50 m³/jam    | 2   | Baik    | Milik
12 | Cutting Machine        | Makita/Bosch      | [Ukuran]     | 2   | Baik    | Milik
13 | Theodolite/Total Station| Leica/Topcon     | [Presisi]    | 1   | Baik    | Milik/Sewa
═══════════════════════════════════════════════════════════════════════════════════

Catatan:
• Bukti kepemilikan (BPKB/Nota) atau kontrak sewa dilampirkan untuk peralatan utama
• Kondisi peralatan: wajib operasional saat diperlukan (tidak boleh dalam perbaikan)
• Operator bersertifikat SIO (Surat Izin Operator) untuk alat berat kategori I & II
`,

    "RENCANA K3 KONSTRUKSI": `
RENCANA KESELAMATAN KONSTRUKSI (RKK)
Nama Proyek : ${doc.projectName}
Pemberi Kerja: ${doc.clientName || "[PPK/Owner]"}
Kontraktor  : ${doc.companyName || "[Nama Perusahaan]"}

Dasar Hukum:
• UU No. 1/1970 tentang Keselamatan Kerja
• PP No. 50/2012 tentang SMK3 (Sistem Manajemen K3)
• Peraturan Menteri PUPR tentang K3 Konstruksi
• SNI ISO 45001:2018 — Sistem Manajemen K3

A. KEPEMIMPINAN & PARTISIPASI
   - Penanggung Jawab K3 Proyek: [Nama K3 Officer]
   - Sertifikasi: AK3 Umum / SKK K3 Konstruksi
   - Komitmen manajemen: Kebijakan K3 ditandatangani direktur & dipasang di proyek

B. IDENTIFIKASI BAHAYA & PENILAIAN RISIKO
   Bahaya Prioritas Tinggi Proyek Ini:
   □ Pekerjaan di ketinggian (fall from height) — Gunakan harness dan safety net
   □ Pengoperasian alat berat — operator bersertifikat, designated lane
   □ Galian dalam — shoring/bracing, rambu peringatan, barrier
   □ Pengecoran beton — koordinasi pompa, PPE lengkap operator
   □ Bahaya listrik — grounding, ELCB, kabel insulasi baik
   □ Cuaca buruk — prosedur penghentian pekerjaan pada kondisi hujan deras/petir

C. PROGRAM K3 KONSTRUKSI
   - Toolbox Meeting K3: Setiap hari sebelum mulai kerja
   - Safety Patrol: Minimal 2x seminggu oleh K3 Officer
   - APD Standar Wajib: Helm, rompi, sepatu safety, sarung tangan, kacamata
   - APAR: 1 unit per 200 m² atau per lantai
   - P3K: 1 kotak per 25 pekerja, lokasi mudah diakses
   - Simcard darurat & nomor ambulans terpasang di direksi keet

D. PENANGANAN DARURAT
   - Prosedur evakuasi terpasang di semua titik strategis
   - Jalur evakuasi diberi tanda yang jelas
   - Nomor darurat: PLN (123), Pemadam (113), Ambulans (119), Polisi (110)
   - Laporan kecelakaan ke BPJS dan instansi K3 dalam 2×24 jam

E. PELAPORAN K3
   - Form JSA (Job Safety Analysis) sebelum pekerjaan berisiko tinggi
   - Laporan insiden (nearmiss, injury, fatal) — dilaporkan segera ke PPK
   - Statistik K3 bulanan: LTIR, TRIR, DART Rate
`,

    "RINCIAN HARGA PENAWARAN": `
RINCIAN HARGA PENAWARAN (BOQ)
Nama Pekerjaan : ${doc.projectName}
Lokasi         : ${doc.projectLocation || "[Lokasi]"}
Pemberi Kerja  : ${doc.clientName || "[PPK/Owner]"}
Nomor SBU      : ${doc.sbuNumber || "[Nomor SBU]"}

═══════════════════════════════════════════════════════════════════════════════════════
No  | Uraian Pekerjaan                          | Vol  | Sat  | H.Sat (Rp) | Jumlah (Rp)
====|===========================================|======|======|============|============
I.  PEKERJAAN PERSIAPAN
1   | Mobilisasi & Demobilisasi                 | 1    | Ls   | [Nominal]  | [Nominal]
2   | Papan nama proyek                         | 1    | Bh   | [Nominal]  | [Nominal]
3   | Barak kerja, gudang, direksi keet         | 1    | Ls   | [Nominal]  | [Nominal]
4   | Pengukuran & bowplank                     | 1    | Ls   | [Nominal]  | [Nominal]
    | SUB-TOTAL I                               |      |      |            | [Sub-Total]

II. PEKERJAAN TANAH
5   | Galian tanah biasa (sedalam [X] m)        | [Vol]| m³   | [Nominal]  | [Nominal]
6   | Galian tanah keras (sedalam [X] m)        | [Vol]| m³   | [Nominal]  | [Nominal]
7   | Urugan sirtu padat                        | [Vol]| m³   | [Nominal]  | [Nominal]
8   | Buangan tanah galian                      | [Vol]| m³   | [Nominal]  | [Nominal]
    | SUB-TOTAL II                              |      |      |            | [Sub-Total]

III. PEKERJAAN PONDASI & STRUKTUR
9   | Beton lantai kerja K-100 t=5cm            | [Vol]| m³   | [Nominal]  | [Nominal]
10  | Beton pondasi K-250 / K-300               | [Vol]| m³   | [Nominal]  | [Nominal]
11  | Besi tulangan ulir D-19 / D-22            | [Vol]| kg   | [Nominal]  | [Nominal]
12  | Bekisting pondasi (plywood 9mm)           | [Vol]| m²   | [Nominal]  | [Nominal]
13  | Beton kolom K-300 sesuai dimensi          | [Vol]| m³   | [Nominal]  | [Nominal]
14  | Beton balok & plat lantai K-300           | [Vol]| m³   | [Nominal]  | [Nominal]
    | SUB-TOTAL III                             |      |      |            | [Sub-Total]

IV. PEKERJAAN ARSITEKTUR (jika pekerjaan gedung)
15  | Pasangan bata ringan t=10cm               | [Vol]| m²   | [Nominal]  | [Nominal]
16  | Plesteran + Acian dinding                 | [Vol]| m²   | [Nominal]  | [Nominal]
17  | Pemasangan keramik lantai 60x60cm         | [Vol]| m²   | [Nominal]  | [Nominal]
18  | Pemasangan keramik dinding KM/WC          | [Vol]| m²   | [Nominal]  | [Nominal]
19  | Pengecatan dinding dalam & luar           | [Vol]| m²   | [Nominal]  | [Nominal]
20  | Pintu & jendela aluminium                 | [Vol]| m²   | [Nominal]  | [Nominal]
    | SUB-TOTAL IV                              |      |      |            | [Sub-Total]

V.  PEKERJAAN MEP (Mekanikal, Elektrikal, Plumbing)
21  | Instalasi listrik lengkap                 | 1    | Ls   | [Nominal]  | [Nominal]
22  | Instalasi air bersih & air kotor          | 1    | Ls   | [Nominal]  | [Nominal]
23  | Instalasi fire fighting (hydrant/sprinkler)| 1   | Ls   | [Nominal]  | [Nominal]
24  | Tata udara (AC / HVAC)                    | 1    | Ls   | [Nominal]  | [Nominal]
    | SUB-TOTAL V                               |      |      |            | [Sub-Total]

═══════════════════════════════════════════════════════════════════════════════════════
    | JUMLAH TOTAL SEBELUM PPN                  |      |      |            | [Nominal]
    | PPN 11%                                   |      |      |            | [Nominal]
    | JUMLAH TOTAL TERMASUK PPN                 |      |      |            | ${doc.projectValue || "[TOTAL PENAWARAN]"}
═══════════════════════════════════════════════════════════════════════════════════════

Terbilang: ${doc.projectValue ? "[Terbilang dalam huruf sesuai nilai penawaran]" : "[Nilai total dalam huruf]"}

Catatan:
- Analisa harga satuan terlampir mengacu pada AHSP (Analisa Harga Satuan Pekerjaan) Kementerian PUPR Terbaru
- Harga satuan sudah termasuk biaya tenaga kerja, material, peralatan, overhead, dan profit
- Volume pekerjaan berdasarkan gambar rencana yang tersedia; kontraktor bertanggung jawab untuk verifikasi lapangan
`,

    "ANALISA HARGA SATUAN": `
ANALISA HARGA SATUAN PEKERJAAN (AHSP)
Referensi: AHSP Bidang Cipta Karya & Binamarga Kementerian PUPR (Terbaru)
Proyek: ${doc.projectName}

════════════════════════════════════════════════════════════════════
ANALISA 1 — BETON MUTU K-300 PER M³ (Campuran Readymix)
════════════════════════════════════════════════════════════════════
A. BAHAN
   No | Uraian              | Koef. | Sat | H.Satuan (Rp) | Jumlah (Rp)
   ---|---------------------|-------|-----|---------------|------------
   1  | Beton readymix K-300 | 1.05 | m³  | [Rp/m³]      | [Nominal]
   2  | Besi beton ulir D-13 | 150  | kg  | [Rp/kg]      | [Nominal]
   3  | Kawat beton 1,6mm   | 2.25  | kg  | [Rp/kg]      | [Nominal]
   4  | Bekisting plywood   | 2.00  | m²  | [Rp/m²]      | [Nominal]
      |                     |       |     | TOTAL BAHAN   | [Nominal]

B. UPAH
   No | Jabatan             | Koef. | Sat | Upah (Rp)    | Jumlah (Rp)
   ---|---------------------|-------|-----|---------------|------------
   1  | Pekerja (Kelas A)   | 1.65  | OH  | [Rp/OH]      | [Nominal]
   2  | Tukang Beton        | 0.28  | OH  | [Rp/OH]      | [Nominal]
   3  | Kepala Tukang Beton | 0.028 | OH  | [Rp/OH]      | [Nominal]
   4  | Mandor              | 0.083 | OH  | [Rp/OH]      | [Nominal]
      |                     |       |     | TOTAL UPAH   | [Nominal]

C. PERALATAN
   No | Peralatan           | Koef. | Sat | Sewa (Rp)    | Jumlah (Rp)
   ---|---------------------|-------|-----|---------------|------------
   1  | Vibrator beton      | 0.33  | jam | [Rp/jam]     | [Nominal]
   2  | Water pump          | 0.08  | jam | [Rp/jam]     | [Nominal]
      |                     |       |     | TOTAL ALAT   | [Nominal]

   TOTAL A + B + C          =                              [Nominal]
   OVERHEAD (10%)           =                              [Nominal]
   PROFIT (10%)             =                              [Nominal]
   ════════════════════════════════════════════════════════════════════
   HARGA SATUAN PEKERJAAN   =                              [Rp/m³]

════════════════════════════════════════════════════════════════════
ANALISA 2 — PASANGAN BATA RINGAN (AAC) PER M²
════════════════════════════════════════════════════════════════════
A. BAHAN
   1 | Bata ringan AAC 60x20x10cm | 8.33 | bh  | [Rp/bh]  | [Nominal]
   2 | Mortar semen instan        | 11.5 | kg  | [Rp/kg]  | [Nominal]
     |                            |      |     | SUB-BAHAN | [Nominal]

B. UPAH
   1 | Pekerja             | 0.25  | OH  | [Rp/OH]   | [Nominal]
   2 | Tukang Batu         | 0.10  | OH  | [Rp/OH]   | [Nominal]
   3 | Mandor              | 0.01  | OH  | [Rp/OH]   | [Nominal]
     |                     |       |     | SUB-UPAH  | [Nominal]

   TOTAL (Bahan + Upah)    =                         [Nominal]
   Overhead + Profit (20%) =                         [Nominal]
   ════════════════════════════════════════════════════════════════════
   HARGA SATUAN PASANGAN   =                         [Rp/m²]

════════════════════════════════════════════════════════════════════
ANALISA 3 — PENGECATAN DINDING DALAM PER M²
════════════════════════════════════════════════════════════════════
A. BAHAN (3 lapis: 1 plamur + 1 undercoat + 2 topcoat)
   1 | Cat plamur           | 0.10  | kg  | [Rp/kg]  | [Nominal]
   2 | Cat dasar (undercoat)| 0.10  | L   | [Rp/L]   | [Nominal]
   3 | Cat akhir (topcoat)  | 0.20  | L   | [Rp/L]   | [Nominal]
     |                      |       |     | SUB-BAHAN | [Nominal]

B. UPAH
   1 | Pekerja             | 0.05  | OH  | [Rp/OH]   | [Nominal]
   2 | Tukang Cat          | 0.06  | OH  | [Rp/OH]   | [Nominal]
   3 | Mandor              | 0.006 | OH  | [Rp/OH]   | [Nominal]
     |                     |       |     | SUB-UPAH  | [Nominal]

   TOTAL (Bahan + Upah)    =                         [Nominal]
   Overhead + Profit (15%) =                         [Nominal]
   ════════════════════════════════════════════════════════════════════
   HARGA SATUAN PENGECATAN =                         [Rp/m²]
`,

    "REKAPITULASI BIAYA": `
REKAPITULASI BIAYA PENAWARAN
Nama Pekerjaan : ${doc.projectName}
Lokasi         : ${doc.projectLocation || "[Lokasi]"}
Pemberi Kerja  : ${doc.clientName || "[PPK/Owner]"}
Kontraktor     : ${doc.companyName || "[Nama Perusahaan]"}
NPWP           : ${doc.npwp || "[Nomor NPWP]"}
Nomor SBU      : ${doc.sbuNumber || "[Nomor SBU]"}

════════════════════════════════════════════════════════════════════
No  | Uraian                                          | Jumlah (Rp)
====|=================================================|=============
I   | PEKERJAAN PERSIAPAN                             | [Nominal]
II  | PEKERJAAN TANAH                                 | [Nominal]
III | PEKERJAAN PONDASI & STRUKTUR                    | [Nominal]
IV  | PEKERJAAN ARSITEKTUR                            | [Nominal]
V   | PEKERJAAN MEP (ME & Plumbing)                   | [Nominal]
VI  | PEKERJAAN JALAN & SARANA LUAR (jika ada)        | [Nominal]
VII | PEKERJAAN K3 KONSTRUKSI                         | [Nominal]
    |─────────────────────────────────────────────────|─────────────
    | TOTAL BIAYA LANGSUNG (Direct Cost)              | [Nominal]
════════════════════════════════════════════════════════════════════

RINCIAN KOMPONEN BIAYA:
1. Biaya Material                  :  [X]%  = Rp [Nominal]
2. Biaya Tenaga Kerja Langsung     :  [X]%  = Rp [Nominal]
3. Biaya Peralatan & Sewa          :  [X]%  = Rp [Nominal]
   ─────────────────────────────────────────────────────────────
   SUB-TOTAL BIAYA LANGSUNG        :         = Rp [Nominal]

4. Overhead Kantor (5%)            :          = Rp [Nominal]
5. Overhead Lapangan (5%)          :          = Rp [Nominal]
6. Biaya Administrasi & Jaminan    :          = Rp [Nominal]
7. Asuransi (CAR + JAMSOSTEK)      :          = Rp [Nominal]
   ─────────────────────────────────────────────────────────────
   SUB-TOTAL BIAYA TAK LANGSUNG    :          = Rp [Nominal]

8. Keuntungan / Profit (10%)       :          = Rp [Nominal]

════════════════════════════════════════════════════════════════════
   TOTAL SEBELUM PPN               :          = Rp [Nominal]
   PPN 11%                         :          = Rp [Nominal]
════════════════════════════════════════════════════════════════════
   NILAI PENAWARAN (TOTAL)         :          = Rp ${doc.projectValue || "[TOTAL PENAWARAN]"}
════════════════════════════════════════════════════════════════════

Terbilang: ${doc.projectValue ? "[Nilai terbilang dalam huruf]" : "[Nilai total penawaran dalam huruf]"}

Catatan:
• Nilai penawaran ini sudah final dan mengikat sesuai ketentuan dokumen pemilihan
• Rincian analisa harga satuan terlampir dalam dokumen terpisah
• Jaminan Penawaran (Bid Bond): [Nominal] — diterbitkan oleh [Bank/Surety]
• Masa jaminan: 90 hari kalender dari tanggal pemasukan penawaran

${doc.projectLocation || "[Kota]"}, ${today}

${doc.companyName || "[Nama Perusahaan]"}


Materai Rp 10.000,-


${doc.directorName || "[Nama Direktur]"}
Direktur
`,

    "SURAT KUASA": `
SURAT KUASA
Nomor: ${doc.companyName ? doc.companyName.substring(0, 3).toUpperCase() : "PT"}/SK/${new Date().getFullYear()}/${String(Math.floor(Math.random() * 900) + 100)}

${doc.projectLocation || "[Kota]"}, ${today}

Yang bertanda tangan di bawah ini:

Nama           : ${doc.directorName || "[Nama Direktur]"}
Jabatan        : Direktur ${doc.companyName || "[Nama Perusahaan]"}
Alamat Kantor  : ${doc.companyAddress || "[Alamat Perusahaan]"}
No. KTP        : [Nomor KTP Direktur]

Yang selanjutnya disebut sebagai PEMBERI KUASA, dengan ini memberikan KUASA kepada:

Nama           : [Nama Penerima Kuasa]
Jabatan        : [Jabatan Resmi di Perusahaan]
No. KTP        : [Nomor KTP Penerima Kuasa]
NPWP Pribadi   : [Nomor NPWP Penerima Kuasa]

Yang selanjutnya disebut sebagai PENERIMA KUASA

Untuk dan atas nama PEMBERI KUASA, PENERIMA KUASA diberi kuasa penuh untuk:
1. Menghadiri seluruh proses pengadaan pekerjaan "${doc.projectName}"
   yang diselenggarakan oleh ${doc.clientName || "[PPK/Panitia Pengadaan]"}
2. Menandatangani dokumen-dokumen administrasi dan teknis yang diperlukan
3. Mengajukan dan mengambil dokumen pengadaan
4. Melakukan klarifikasi teknis jika diperlukan
5. Mewakili perusahaan dalam seluruh tahapan proses lelang

Surat kuasa ini berlaku sejak ditandatangani hingga proses pengadaan selesai.
Segala sesuatu yang dilakukan oleh PENERIMA KUASA dalam batas wewenang di atas 
menjadi tanggung jawab penuh PEMBERI KUASA.

Demikian Surat Kuasa ini dibuat dengan sebenarnya untuk dipergunakan 
sebagaimana mestinya.

PEMBERI KUASA                            PENERIMA KUASA


Materai Rp 10.000,-


${doc.directorName || "[Nama Direktur]"}               [Nama Penerima Kuasa]
Direktur                                  [Jabatan]
`,

    "SURAT PERNYATAAN": `
SURAT PERNYATAAN BADAN USAHA
Nomor: ${doc.companyName ? doc.companyName.substring(0, 3).toUpperCase() : "PT"}/SP/${new Date().getFullYear()}/${String(Math.floor(Math.random() * 900) + 100)}

Yang bertanda tangan di bawah ini:

Nama           : ${doc.directorName || "[Nama Direktur]"}
Jabatan        : Direktur
Perusahaan     : ${doc.companyName || "[Nama Perusahaan]"}
Alamat         : ${doc.companyAddress || "[Alamat Perusahaan]"}
NPWP Perusahaan: ${doc.npwp || "[Nomor NPWP]"}
Nomor SBU      : ${doc.sbuNumber || "[Nomor SBU]"}
Klasifikasi    : ${doc.sbuClassification || "[Klasifikasi SBU]"}

Dalam rangka mengikuti pengadaan pekerjaan:
"${doc.projectName}"
Yang diselenggarakan oleh: ${doc.clientName || "[PPK/Panitia Pengadaan]"}

Dengan ini menyatakan bahwa:

1. Badan usaha yang saya wakili TIDAK SEDANG dalam proses pengawasan pengadilan 
   atas permohonan pailit atau kebangkrutan.

2. Kegiatan usaha badan usaha TIDAK SEDANG dihentikan, dibekukan, atau dicabut 
   izin usahanya oleh pihak berwenang.

3. Badan usaha dan jajaran direksi/pengurus TIDAK SEDANG menjalani sanksi 
   pidana berupa hukuman penjara yang memengaruhi operasional perusahaan.

4. Badan usaha dan seluruh pengurus TIDAK MASUK dalam Daftar Hitam (Blacklist) 
   yang dikelola oleh LKPP (Lembaga Kebijakan Pengadaan Barang/Jasa Pemerintah).

5. Badan usaha TIDAK SEDANG memiliki pertentangan kepentingan (conflict of interest) 
   dalam paket pekerjaan yang diikuti ini.

6. Data, dokumen, dan informasi yang kami sampaikan dalam dokumen penawaran 
   adalah BENAR, LENGKAP, dan DAPAT DIPERTANGGUNGJAWABKAN.

7. Apabila dikemudian hari ditemukan bahwa pernyataan ini TIDAK BENAR, kami 
   bersedia:
   a. Dikenai sanksi sesuai peraturan yang berlaku
   b. Didaftar-hitamkan selama 2 (dua) tahun dalam pengadaan pemerintah
   c. Dituntut secara hukum atas pemalsuan dokumen

Demikian surat pernyataan ini dibuat dengan sebenarnya, di atas materai, 
untuk digunakan sebagaimana mestinya.

${doc.projectLocation || "[Kota]"}, ${today}

Yang membuat pernyataan,
${doc.companyName || "[Nama Perusahaan]"}


Materai Rp 10.000,-


${doc.directorName || "[Nama Direktur]"}
Direktur

Mengetahui & Menyetujui,
[Jabatan yang berwenang]

_______________________
[Nama & Jabatan]
`,
  };

  return templates[section] || `\n[Isi dokumen ${section} akan dilengkapi sesuai kebutuhan proyek — hubungi tim DokumenTender.com untuk pendampingan]\n`;
}
