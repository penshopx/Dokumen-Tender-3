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

      // ─── Knowledge base lengkap DokumenTender ─────────────────────────
      const kb: Record<string, { keywords: string[]; answer: string }> = {
        sbu_gred: {
          keywords: ["gred sbu", "kualifikasi sbu", "k1 k2", "m1 m2", "b1 b2", "kecil menengah besar", "gred", "grednya", "sbu kontraktor", "klasifikasi sbu", "nilai paket sbu"],
          answer: `**Gred Kualifikasi SBU Kontraktor (PP 28/2025 & Permen PU 6/2025):**

• **K1 (Kecil-1):** Modal Rp 50-250 juta, min. 1 SKK Terampil, max. paket Rp 1 M
• **K2 (Kecil-2):** Modal Rp 250 juta-1 M, min. 2 SKK (1 Muda), max. paket Rp 2,5 M
• **M1 (Menengah-1):** Modal Rp 1-5 M, min. 1 SKK Madya + 2 Muda, max. Rp 10 M
• **M2 (Menengah-2):** Modal Rp 5-25 M, min. 2 SKK Madya, max. Rp 50 M
• **B1 (Besar-1):** Modal Rp 25-500 M, min. 3 SKK Madya + 1 Utama, max. Rp 250 M
• **B2 (Besar-2):** Modal > Rp 500 M, min. 5 SKK (2 Utama), tidak ada batas nilai

Butuh bantuan proses? Klik **Konsultasi Gratis** di halaman SBU kami.`,
        },
        sbu_proses: {
          keywords: ["proses sbu", "cara daftar sbu", "pengajuan sbu", "alur sbu", "tahapan sbu", "berapa lama sbu"],
          answer: `**Alur Pengajuan SBU Digital (8 Tahap via LPJK 2025):**

1. **Registrasi** di portal SIKI LPJK
2. **Input Data Badan Usaha** (NPWP, NIB, akta)
3. **Upload Dokumen** — modal, kepemilikan aset, lapkeu
4. **Input Data SKK** tenaga ahli
5. **Verifikasi Asosiasi** (anggota GAPENSI, INKINDO, dll)
6. **Review LPJK** + pembayaran PNBP
7. **Penerbitan SBU** digital
8. **Integrasi SIKI** — SBU aktif di sistem OSS

Estimasi waktu: **14-21 hari kerja** setelah dokumen lengkap.
Tim kami membantu dari tahap 1 s/d 8. Hubungi kami untuk mulai!`,
        },
        sbu_dokumen: {
          keywords: ["dokumen sbu", "syarat sbu", "persyaratan sbu", "upload sbu"],
          answer: `**Dokumen yang Dibutuhkan untuk SBU:**

📋 **Dokumen Perusahaan:**
• Akta pendirian + perubahan terakhir
• Pengesahan Kemenkumham (AHU online)
• NIB dari OSS
• NPWP Badan Usaha
• Rekening Koran 3 bulan terakhir (modal kerja)

👤 **Dokumen Tenaga Ahli SKK:**
• SKK/SKA/SKT yang masih berlaku
• KTP + NPWP penanggung jawab
• Perjanjian kerja tenaga ahli

📊 **Dokumen Keuangan:**
• Laporan keuangan 2 tahun terakhir
• Neraca & laba rugi
• Bukti kepemilikan aset (sesuai gred)

Kami bantu persiapkan semua dokumen ini — hubungi tim kami!`,
        },
        skk_info: {
          keywords: ["skk", "ska", "skt", "sertifikat kompetensi", "tenaga ahli", "tenaga terampil"],
          answer: `**Sertifikat Kompetensi Kerja (SKK) Konstruksi:**

**SKK Tenaga Ahli (Jenjang 7-9):**
• Ahli Muda (Jenjang 7) — min. S1 + 2 thn pengalaman
• Ahli Madya (Jenjang 8) — min. S1 + 5 thn / S2 + 2 thn
• Ahli Utama (Jenjang 9) — min. S1 + 10 thn

**SKK Tenaga Terampil (Jenjang 1-6):**
• Jenjang 1-3: Operator, Mandor dasar
• Jenjang 4-6: Teknisi, Pelaksana terampil

**Proses:**
1. Daftar ke LSP (Lembaga Sertifikasi Profesi) terakreditasi
2. Ajukan portofolio pengalaman kerja
3. Uji kompetensi (tertulis + praktik)
4. Penerbitan SKK oleh LPJK

Masa berlaku SKK: **5 tahun**, dapat diperpanjang.
Butuh bantuan? Konsultasikan dengan agen SKK kami!`,
        },
        legalitas: {
          keywords: ["legalitas", "pendirian pt", "buat pt", "buat cv", "nib", "npwp badan usaha", "akta notaris", "kemenkumham"],
          answer: `**Layanan Legalitas Badan Usaha:**

🏢 **Pendirian Badan Usaha:**
• PT (Perseroan Terbatas) — modal minimal Rp 50 juta
• CV (Commanditaire Vennootschap) — lebih fleksibel
• Firma — usaha bersama
• Koperasi — berbasis anggota

📄 **Dokumen yang Diurus:**
• Akta notaris pendirian (notaris kami rekomendasikan)
• Pengesahan AHU (Kemenkumham) — online 1-3 hari
• NIB via OSS (Nomor Induk Berusaha)
• NPWP Badan Usaha (Pajak)
• KBLI yang sesuai bidang usaha

⏱️ **Estimasi Waktu:**
• PT/CV lengkap: 7-14 hari kerja
• NIB OSS: 1-3 hari
• NPWP: 1-5 hari

Layanan kami mencakup konsultasi struktur usaha, pengurusan end-to-end, dan pendampingan pasca-pendirian.`,
        },
        perizinan: {
          keywords: ["perizinan", "siujk", "iujk", "izin usaha konstruksi", "oss rba", "oss-rba", "izin operasional"],
          answer: `**Layanan Perizinan Usaha Konstruksi:**

🔐 **SIUJK / IUJK (Izin Usaha Jasa Konstruksi):**
• Syarat utama: SBU aktif + NPWP + NIB
• Diurus di Dinas PUPR setempat
• Masa berlaku: 3 tahun (dapat diperpanjang)

🌐 **OSS-RBA (Online Single Submission - Risk Based Approach):**
Sesuai PP No. 28/2025, izin berusaha berbasis risiko:
• **Risiko Rendah** → hanya butuh NIB
• **Risiko Menengah Rendah** → NIB + Pernyataan Mandiri
• **Risiko Menengah Tinggi** → NIB + Sertifikat Standar (verifikasi)
• **Risiko Tinggi** → NIB + Izin Penuh (paling ketat)

Mayoritas kegiatan konstruksi masuk kategori **Menengah Tinggi** yang memerlukan verifikasi teknis.

Kami membantu proses OSS-RBA dari awal hingga terbit izin!`,
        },
        iso_smk3: {
          keywords: ["iso", "smk3", "iso 9001", "iso 14001", "iso 45001", "ohsas", "sistem manajemen", "k3"],
          answer: `**Sertifikasi ISO & SMK3:**

🏆 **ISO 9001:2015** (Manajemen Mutu)
• 10 klausul, fokus proses & kepuasan pelanggan
• Wajib untuk tender proyek pemerintah besar
• Audit surveillance setiap tahun

🌿 **ISO 14001:2015** (Manajemen Lingkungan)
• Pengelolaan dampak lingkungan
• Wajib untuk proyek AMDAL/UKL-UPL
• Sinergi dengan ISO 9001 (Integrated)

⛑️ **ISO 45001:2018** (K3 / Keselamatan Kerja)
• Standar K3 internasional
• Menggantikan OHSAS 18001
• Cocok untuk kontraktor & vendor konstruksi

🇮🇩 **SMK3** (Sistem Manajemen K3 Nasional)
• Berdasarkan PP No. 50/2012 & Permen PUPR 10/2021
• Penilaian: Pratama (60%), Madya (85%), Utama (>=85%)
• Wajib untuk perusahaan >100 karyawan atau risiko tinggi

Paket **ISO 9001 + SMK3** paling populer untuk tender konstruksi.`,
        },
        tender: {
          keywords: ["tender", "dokumen tender", "pengadaan", "penawaran", "boq", "rab", "e-purchasing", "perpres 46", "perpres 16"],
          answer: `**Layanan Dokumen Tender & Pengadaan:**

📋 **Perpres 46/2025 (Menggantikan Perpres 16/2018):**
• Pengadaan Langsung: s.d. Rp 200 juta
• Tender: di atas Rp 200 juta
• e-Purchasing via e-katalog untuk item standar

📝 **Dokumen yang Kami Siapkan:**
• Surat Penawaran + Jaminan Penawaran
• Spesifikasi Teknis & Metode Pelaksanaan
• BOQ (Bill of Quantities)
• RAB & Analisis Harga Satuan
• RK3K (Rencana K3 Kontrak)
• Pakta Integritas & Pernyataan
• Pakta Komitmen Pemenuhan Syarat

🤖 **Generator Dokumen (9 Template):**
Buka halaman **Generator Dokumen** untuk buat dokumen tender secara instan!`,
        },
        proyek: {
          keywords: ["dokumen proyek", "kontrak", "berita acara", "bast", "spmk", "laporan harian", "addendum"],
          answer: `**Dokumen Proyek Konstruksi:**

📑 **Dokumen Kontrak & Pelaksanaan:**
• SPMK (Surat Perintah Mulai Kerja)
• Kontrak konstruksi sesuai Permen PUPR 22/2023
• Addendum Kontrak
• RK3K (Rencana K3 Kontrak)

📊 **Laporan Pekerjaan:**
• Laporan Harian Pelaksanaan
• Laporan Mingguan & Bulanan
• Berita Acara Kemajuan Pekerjaan
• Mutual Check (MC 0 s/d MC 100)

✅ **Serah Terima:**
• BA Serah Terima Pertama (PHO)
• BA Serah Terima Akhir (FHO)
• BAST Pekerjaan

Semua template tersedia di **Generator Dokumen** platform kami!`,
        },
        mini_apps: {
          keywords: ["mini apps", "kalkulator", "tools", "hitung", "analisis tender", "go no go", "rabs", "rab", "hpp material"],
          answer: `**Mini Apps DokumenTender (8 Tools Instan):**

🧮 **Tools yang Tersedia:**
1. **Kalkulator RAB Cepat** — estimasi biaya proyek per m²
2. **Go/No-Go Tender Analyzer** — 7 dimensi skor (margin, kapasitas, pengalaman, dll)
3. **Estimasi Biaya SBU** — biaya pengurusan per gred
4. **Kalkulator SKK** — estimasi biaya sertifikasi per jenjang
5. **Estimasi ISO/SMK3** — biaya sertifikasi per lingkup
6. **Checker Compliance Tender** — checklist 30+ poin
7. **Kalkulator HPP Material** — harga pokok material
8. **Progress Tracker** — estimasi progres vs deadline

Semua tools berjalan di browser, langsung tanpa registrasi.
Akses di menu **Mini Apps** atau halaman /mini-apps`,
        },
        doc_generator: {
          keywords: ["generator dokumen", "template", "surat penawaran", "pakta integritas", "metode pelaksanaan", "generate doc"],
          answer: `**Generator Dokumen (9 Template Siap Pakai):**

📄 **Template Tersedia:**
1. **Surat Penawaran** — termasuk rincian harga & jaminan
2. **Pakta Integritas** — sesuai Perpres 46/2025
3. **Surat Pernyataan** — tidak pailit, tidak blacklist, dll
4. **Metode Pelaksanaan** — tahapan kerja & mobilisasi
5. **RK3K** — Rencana K3 Kontrak sesuai Permen PUPR 10/2021
6. **SPMK** — Surat Perintah Mulai Kerja
7. **BA Kemajuan Pekerjaan** — berita acara progres
8. **BAST-1/PHO** — serah terima pertama
9. **Addendum Kontrak** — perubahan kontrak

✨ **Cara Gunakan:**
• Isi data proyek di form
• Klik "Generate Dokumen"
• Dokumen tersimpan otomatis ke akun Anda
• Unduh atau salin teks

Akses di halaman **/doc-generator**`,
        },
        agent_hub: {
          keywords: ["openclaw", "agent hub", "ai agent", "11 agen", "agen spesialis", "agent"],
          answer: `**OpenClaw Agent Hub — 11 Agen Spesialis:**

🤖 **Agen yang Tersedia:**
1. **Agen Legalitas** — PT/CV, NIB, KBLI, AHU
2. **Agen Perizinan** — SIUJK, OSS-RBA, izin sektoral
3. **Agen SBU** — kualifikasi, gred, alur LPJK
4. **Agen SKK** — sertifikasi tenaga ahli & terampil
5. **Agen ISO/SMK3** — sistem manajemen & K3
6. **Agen Tender** — strategi & dokumen penawaran
7. **Agen Proyek** — kontrak, laporan, serah terima
8. **Agen Knowledge** — regulasi & peraturan konstruksi
9. **Agen Doc Review** — cek & revisi dokumen
10. **Agen Sales & Intake** — onboarding & konsultasi awal
11. **Agen Doc Generator** — buat dokumen otomatis

Setiap pertanyaan diproses oleh Orchestrator yang menentukan agen terbaik untuk menjawab.

Akses di **/agent-hub**`,
        },
        harga: {
          keywords: ["harga", "biaya", "tarif", "berapa", "cost", "fee", "bayar"],
          answer: `**Info Tarif Layanan DokumenTender:**

Biaya bervariasi tergantung jenis layanan, kompleksitas, dan lokasi. Berikut estimasi umum:

💼 **Legalitas:**
• PT: Rp 3-7 juta (all-in termasuk AHU, NIB, NPWP)
• CV: Rp 1,5-3 juta

🏆 **SBU:**
• K1: Rp 5-8 juta | K2: Rp 7-12 juta
• M1: Rp 12-18 juta | M2: Rp 18-25 juta
• B1: Rp 25-40 juta | B2: Rp 40+ juta

📜 **SKK:**
• Ahli Muda: Rp 3-5 juta | Madya: Rp 4-7 juta | Utama: Rp 6-10 juta

🏅 **ISO/SMK3:**
• ISO 9001 saja: Rp 15-30 juta
• Paket ISO 9001 + SMK3: Rp 25-45 juta

*Harga termasuk pendampingan, konsultasi, dan pengerjaan dokumen. Tidak termasuk PNBP ke LPJK.*

**Konsultasi gratis** untuk estimasi harga yang akurat sesuai kebutuhan Anda!`,
        },
        registrasi: {
          keywords: ["daftar", "registrasi", "login", "masuk", "akun", "sign up", "cara mulai"],
          answer: `**Cara Mulai Menggunakan Platform:**

1. **Klik "Masuk / Daftar"** di pojok kanan atas
2. **Login** menggunakan akun Replit atau Google
3. **Pilih jenis akun**: Kontraktor, Konsultan, Vendor, Supplier, Tenaga Kerja, atau Masyarakat
4. **Isi profil** perusahaan/pribadi
5. **Mulai** akses semua fitur!

✅ **Yang Bisa Dilakukan Tanpa Login:**
• Lihat semua halaman layanan (SBU, SKK, dll)
• Akses Mini Apps & kalkulator
• Generate dokumen dasar
• Verifikasi dokumen via QR
• Ajukan konsultasi

🔒 **Dengan Login:**
• Simpan riwayat dokumen
• Tracking status konsultasi
• Notifikasi real-time
• Profil tersimpan di database`,
        },
        kontak: {
          keywords: ["kontak", "hubungi", "telepon", "email", "whatsapp", "wa", "cs", "customer service"],
          answer: `**Cara Menghubungi Tim DokumenTender:**

📱 **Konsultasi Gratis:**
Gunakan tombol "Konsultasi Gratis" di setiap halaman layanan — tim kami akan menghubungi Anda dalam 1×24 jam.

🤖 **AI Chat (24/7):**
• Halaman /agent-hub untuk konsultasi AI mendalam
• Chatbot di pojok kiri bawah untuk pertanyaan umum

📋 **Form Konsultasi:**
• Isi nama, email, nomor HP, dan pertanyaan
• Tim kami follow-up via WhatsApp atau email

*Kami melayani seluruh Indonesia, dengan jaringan agen di 34 provinsi.*`,
        },
        regulasi: {
          keywords: ["regulasi", "peraturan", "pp 28", "perpres 46", "permen pu", "permen pupr", "uujk", "hukum konstruksi"],
          answer: `**Regulasi Penting Industri Konstruksi 2025:**

📜 **Pengadaan Barang/Jasa:**
• **Perpres 46/2025** — menggantikan Perpres 16/2018 & 12/2021
• Threshold Pengadaan Langsung naik → s.d. Rp 200 juta

🏛️ **Perizinan Berusaha:**
• **PP 28/2025** — OSS-RBA terbaru
• Penyederhanaan izin berbasis risiko

🏗️ **SBU & Konstruksi:**
• **Permen PU 6/2025** — SBU & klasifikasi terbaru
• **UU 2/2017** tentang Jasa Konstruksi

⛑️ **K3 & Kontrak:**
• **Permen PUPR 10/2021** — SMKK & RK3K wajib
• **Permen PUPR 22/2023** — Kontrak jasa konstruksi

Platform kami selalu update mengikuti perubahan regulasi terbaru!`,
        },
      };

      // Find best matching answer
      let bestAnswer = "";
      let bestScore = 0;

      for (const [, item] of Object.entries(kb)) {
        let score = 0;
        for (const kw of item.keywords) {
          if (q.includes(kw)) {
            // Exact phrase match: high weight based on word count
            score += kw.split(" ").length * 5;
          }
        }
        // Partial word matching — only for longer words, lower weight
        for (const kw of item.keywords) {
          const words = kw.split(" ");
          for (const word of words) {
            if (word.length > 4 && q.includes(word)) score += 1;
          }
        }
        if (score > bestScore) {
          bestScore = score;
          bestAnswer = item.answer;
        }
      }

      // Greeting detection
      const greetings = ["halo", "hai", "hello", "hi", "selamat", "pagi", "siang", "malam", "sore"];
      const isGreeting = greetings.some(g => q.includes(g)) && q.length < 30;

      if (isGreeting) {
        bestAnswer = `**Halo! Selamat datang di DokumenTender.com 👋**

Saya asisten AI platform ini. Saya siap membantu Anda dengan:

🏗️ **Layanan Konstruksi:**
• Legalitas Usaha (PT/CV/NIB)
• Perizinan & OSS-RBA
• Sertifikasi SBU (Badan Usaha)
• Sertifikasi SKK (Tenaga Ahli)
• ISO 9001 / SMK3 / ISO 45001
• Dokumen Tender & Proyek

🔧 **Tools Digital:**
• Mini Apps (kalkulator, analyzer)
• Generator Dokumen (9 template)
• OpenClaw Agent Hub (11 agen AI)

Silakan tanyakan apa saja tentang layanan kami!`;
      } else if (!bestAnswer || bestScore < 2) {
        bestAnswer = `Terima kasih atas pertanyaan Anda tentang: **"${message}"**

Saya tidak menemukan jawaban spesifik dalam knowledge base saya untuk pertanyaan tersebut. Namun, tim DokumenTender.com siap membantu Anda!

**Cara mendapatkan bantuan lebih lanjut:**
• 💬 Klik **Konsultasi Gratis** di halaman layanan yang relevan
• 🤖 Gunakan **OpenClaw Agent Hub** (/agent-hub) untuk konsultasi AI mendalam
• 📋 Atau tanyakan tentang:
  - SBU (gred, proses, dokumen)
  - SKK (tenaga ahli, sertifikasi)
  - Legalitas (PT/CV/NIB)
  - Perizinan & OSS-RBA
  - ISO/SMK3
  - Tender & Proyek
  - Harga layanan
  - Regulasi terbaru`;
      }

      // Simulate slight delay for natural feel
      await new Promise(r => setTimeout(r, 200));

      res.json({ 
        reply: bestAnswer,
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
