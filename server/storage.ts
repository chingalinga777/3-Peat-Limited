import { users, contactInquiries, newsletterSubscriptions, quizResults, proposalRequests, type User, type InsertUser, type ContactInquiry, type InsertContactInquiry, type NewsletterSubscription, type InsertNewsletterSubscription, type QuizResult, type InsertQuizResult, type ProposalRequest, type InsertProposalRequest } from "@shared/schema";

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
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private contactInquiries: Map<number, ContactInquiry>;
  private newsletterSubscriptions: Map<number, NewsletterSubscription>;
  private quizResults: Map<number, QuizResult>;
  private proposalRequests: Map<number, ProposalRequest>;
  private currentUserId: number;
  private currentInquiryId: number;
  private currentSubscriptionId: number;
  private currentQuizResultId: number;
  private currentProposalRequestId: number;

  constructor() {
    this.users = new Map();
    this.contactInquiries = new Map();
    this.newsletterSubscriptions = new Map();
    this.quizResults = new Map();
    this.proposalRequests = new Map();
    this.currentUserId = 1;
    this.currentInquiryId = 1;
    this.currentSubscriptionId = 1;
    this.currentQuizResultId = 1;
    this.currentProposalRequestId = 1;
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
}

export const storage = new MemStorage();
