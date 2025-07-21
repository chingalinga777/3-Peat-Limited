import { users, contactInquiries, newsletterSubscriptions, quizResults, proposalRequests, portalClients, portalResources, portalSessions, type User, type InsertUser, type ContactInquiry, type InsertContactInquiry, type NewsletterSubscription, type InsertNewsletterSubscription, type QuizResult, type InsertQuizResult, type ProposalRequest, type InsertProposalRequest, type PortalClient, type InsertPortalClient, type PortalResource, type InsertPortalResource, type PortalSession, type InsertPortalSession } from "@shared/schema";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createContactInquiry(inquiry: InsertContactInquiry): Promise<ContactInquiry>;
  getContactInquiries(): Promise<ContactInquiry[]>;
  
  createNewsletterSubscription(subscription: InsertNewsletterSubscription): Promise<NewsletterSubscription>;
  getNewsletterSubscriptions(): Promise<NewsletterSubscription[]>;
  
  createQuizResult(result: InsertQuizResult): Promise<QuizResult>;
  getQuizResults(): Promise<QuizResult[]>;
  
  createProposalRequest(request: InsertProposalRequest): Promise<ProposalRequest>;
  getProposalRequests(): Promise<ProposalRequest[]>;
  
  // Portal client methods
  getPortalClient(id: number): Promise<PortalClient | undefined>;
  getPortalClientByUsername(username: string): Promise<PortalClient | undefined>;
  createPortalClient(client: InsertPortalClient): Promise<PortalClient>;
  getAllPortalClients(): Promise<PortalClient[]>;
  updatePortalClient(id: number, updates: Partial<PortalClient>): Promise<void>;
  deletePortalClient(id: number): Promise<void>;
  
  // Portal resource methods
  createPortalResource(resource: InsertPortalResource): Promise<PortalResource>;
  getPortalResourcesByClientId(clientId: number): Promise<PortalResource[]>;
  deletePortalResourcesByClientId(clientId: number): Promise<void>;
  
  // Portal session methods
  createPortalSession(session: InsertPortalSession): Promise<PortalSession>;
  getPortalSession(sessionId: string): Promise<PortalSession | undefined>;
  deletePortalSession(sessionId: string): Promise<void>;
  deletePortalSessionsByClientId(clientId: number): Promise<void>;
  cleanExpiredSessions(): Promise<void>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private contactInquiries: Map<number, ContactInquiry>;
  private newsletterSubscriptions: Map<number, NewsletterSubscription>;
  private quizResults: Map<number, QuizResult>;
  private proposalRequests: Map<number, ProposalRequest>;
  private portalClients: Map<number, PortalClient>;
  private portalResources: Map<number, PortalResource>;
  private portalSessions: Map<string, PortalSession>;
  private currentUserId: number;
  private currentInquiryId: number;
  private currentSubscriptionId: number;
  private currentQuizResultId: number;
  private currentProposalRequestId: number;
  private currentPortalClientId: number;
  private currentPortalResourceId: number;

  constructor() {
    this.users = new Map();
    this.contactInquiries = new Map();
    this.newsletterSubscriptions = new Map();
    this.quizResults = new Map();
    this.proposalRequests = new Map();
    this.portalClients = new Map();
    this.portalResources = new Map();
    this.portalSessions = new Map();
    this.currentUserId = 1;
    this.currentInquiryId = 1;
    this.currentSubscriptionId = 1;
    this.currentQuizResultId = 1;
    this.currentProposalRequestId = 1;
    this.currentPortalClientId = 1;
    this.currentPortalResourceId = 1;
    
    // Initialize with demo client data
    this.initializeDemoData();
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
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createContactInquiry(insertInquiry: InsertContactInquiry): Promise<ContactInquiry> {
    const id = this.currentInquiryId++;
    const inquiry: ContactInquiry = { 
      ...insertInquiry,
      company: insertInquiry.company ?? null,
      phone: insertInquiry.phone ?? null,
      message: insertInquiry.message ?? null,
      consent: insertInquiry.consent ?? false,
      id, 
      createdAt: new Date() 
    };
    this.contactInquiries.set(id, inquiry);
    return inquiry;
  }

  async getContactInquiries(): Promise<ContactInquiry[]> {
    return Array.from(this.contactInquiries.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async createNewsletterSubscription(insertSubscription: InsertNewsletterSubscription): Promise<NewsletterSubscription> {
    // Check if email already exists
    const existing = Array.from(this.newsletterSubscriptions.values()).find(
      sub => sub.email === insertSubscription.email
    );
    if (existing) {
      throw new Error('Email already subscribed');
    }

    const id = this.currentSubscriptionId++;
    const subscription: NewsletterSubscription = { 
      ...insertSubscription, 
      id, 
      createdAt: new Date() 
    };
    this.newsletterSubscriptions.set(id, subscription);
    return subscription;
  }

  async getNewsletterSubscriptions(): Promise<NewsletterSubscription[]> {
    return Array.from(this.newsletterSubscriptions.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async createQuizResult(insertResult: InsertQuizResult): Promise<QuizResult> {
    const id = this.currentQuizResultId++;
    const result: QuizResult = { 
      ...insertResult, 
      id, 
      createdAt: new Date() 
    };
    this.quizResults.set(id, result);
    return result;
  }

  async getQuizResults(): Promise<QuizResult[]> {
    return Array.from(this.quizResults.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async createProposalRequest(insertRequest: InsertProposalRequest): Promise<ProposalRequest> {
    const id = this.currentProposalRequestId++;
    const request: ProposalRequest = { 
      ...insertRequest,
      companyWebsite: insertRequest.companyWebsite ?? null,
      id, 
      createdAt: new Date() 
    };
    this.proposalRequests.set(id, request);
    return request;
  }

  async getProposalRequests(): Promise<ProposalRequest[]> {
    return Array.from(this.proposalRequests.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  // Portal client methods
  async getPortalClient(id: number): Promise<PortalClient | undefined> {
    return this.portalClients.get(id);
  }

  async getPortalClientByUsername(username: string): Promise<PortalClient | undefined> {
    return Array.from(this.portalClients.values()).find(
      (client) => client.username === username,
    );
  }

  async createPortalClient(insertClient: InsertPortalClient): Promise<PortalClient> {
    const id = this.currentPortalClientId++;
    const client: PortalClient = { 
      ...insertClient,
      logoUrl: insertClient.logoUrl ?? null,
      id, 
      createdAt: new Date() 
    };
    this.portalClients.set(id, client);
    return client;
  }

  // Portal resource methods
  async createPortalResource(insertResource: InsertPortalResource): Promise<PortalResource> {
    const id = this.currentPortalResourceId++;
    const resource: PortalResource = { 
      ...insertResource,
      description: insertResource.description ?? null,
      id, 
      createdAt: new Date() 
    };
    this.portalResources.set(id, resource);
    return resource;
  }

  async getPortalResourcesByClientId(clientId: number): Promise<PortalResource[]> {
    return Array.from(this.portalResources.values())
      .filter(resource => resource.clientId === clientId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  // Portal session methods
  async createPortalSession(insertSession: InsertPortalSession): Promise<PortalSession> {
    const session: PortalSession = { 
      ...insertSession,
      id: Math.floor(Math.random() * 1000000), // Simple ID for sessions
      createdAt: new Date() 
    };
    this.portalSessions.set(insertSession.sessionId, session);
    return session;
  }

  async getPortalSession(sessionId: string): Promise<PortalSession | undefined> {
    const session = this.portalSessions.get(sessionId);
    if (session && session.expiresAt > new Date()) {
      return session;
    }
    if (session) {
      // Session expired, remove it
      this.portalSessions.delete(sessionId);
    }
    return undefined;
  }

  async deletePortalSession(sessionId: string): Promise<void> {
    this.portalSessions.delete(sessionId);
  }

  async getAllPortalClients(): Promise<PortalClient[]> {
    return Array.from(this.portalClients.values());
  }

  async updatePortalClient(id: number, updates: Partial<PortalClient>): Promise<void> {
    const client = this.portalClients.get(id);
    if (!client) {
      throw new Error(`Portal client with id ${id} not found`);
    }
    
    const updatedClient = { ...client, ...updates };
    this.portalClients.set(id, updatedClient);
  }

  async deletePortalClient(id: number): Promise<void> {
    this.portalClients.delete(id);
  }

  async deletePortalResourcesByClientId(clientId: number): Promise<void> {
    for (const [id, resource] of Array.from(this.portalResources.entries())) {
      if (resource.clientId === clientId) {
        this.portalResources.delete(id);
      }
    }
  }

  async deletePortalSessionsByClientId(clientId: number): Promise<void> {
    for (const [sessionId, session] of Array.from(this.portalSessions.entries())) {
      if (session.clientId === clientId) {
        this.portalSessions.delete(sessionId);
      }
    }
  }

  async cleanExpiredSessions(): Promise<void> {
    const now = new Date();
    for (const [sessionId, session] of Array.from(this.portalSessions.entries())) {
      if (session.expiresAt <= now) {
        this.portalSessions.delete(sessionId);
      }
    }
  }

  private async initializeDemoData(): Promise<void> {
    // Create demo client
    const demoClient = await this.createPortalClient({
      username: "demo",
      password: "password123",
      clientName: "Demo Company Ltd",
      logoUrl: "https://via.placeholder.com/200x80/2563eb/ffffff?text=Demo+Company"
    });

    // Create demo resources
    await this.createPortalResource({
      clientId: demoClient.id,
      title: "Monthly Report - January 2025",
      url: "https://example.com/reports/jan-2025.pdf",
      description: "Comprehensive monthly performance analysis and insights"
    });

    await this.createPortalResource({
      clientId: demoClient.id,
      title: "AI Implementation Roadmap",
      url: "https://example.com/roadmaps/ai-implementation.pdf",
      description: "Strategic roadmap for AI integration across your organization"
    });

    await this.createPortalResource({
      clientId: demoClient.id,
      title: "Best Practices Guide",
      url: "https://example.com/guides/best-practices.pdf",
      description: "Industry best practices and recommendations"
    });
  }
}

export const storage = new MemStorage();
