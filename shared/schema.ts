import { pgTable, text, serial, integer, boolean, timestamp, numeric } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const portalClients = pgTable("portal_clients", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  clientName: text("client_name").notNull(),
  logoUrl: text("logo_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const portalResources = pgTable("portal_resources", {
  id: serial("id").primaryKey(),
  clientId: integer("client_id").notNull().references(() => portalClients.id),
  title: text("title").notNull(),
  url: text("url").notNull(),
  description: text("description"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const portalSessions = pgTable("portal_sessions", {
  id: serial("id").primaryKey(),
  sessionId: text("session_id").notNull().unique(),
  clientId: integer("client_id").notNull().references(() => portalClients.id),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  expiresAt: timestamp("expires_at").notNull(),
});

export const contactInquiries = pgTable("contact_inquiries", {
  id: serial("id").primaryKey(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull(),
  company: text("company"),
  phone: text("phone"),
  service: text("service").notNull(),
  message: text("message"),
  consent: boolean("consent").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const newsletterSubscriptions = pgTable("newsletter_subscriptions", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const quizResults = pgTable("quiz_results", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  company: text("company").notNull(),
  email: text("email").notNull(),
  finalScore: integer("final_score").notNull(),
  readinessLevel: text("readiness_level").notNull(),
  strategyScore: integer("strategy_score").notNull(),
  dataScore: integer("data_score").notNull(),
  peopleScore: integer("people_score").notNull(),
  processesScore: integer("processes_score").notNull(),
  governanceScore: integer("governance_score").notNull(),
  changeScore: integer("change_score").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const proposalRequests = pgTable("proposal_requests", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  role: text("role").notNull(),
  companyName: text("company_name").notNull(),
  companyWebsite: text("company_website"),
  companySize: text("company_size").notNull(),
  annualRevenue: text("annual_revenue").notNull(),
  interestedServices: text("interested_services").array().notNull(),
  specificExploration: text("specific_exploration").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const roiCalculatorResults = pgTable("roi_calculator_results", {
  id: serial("id").primaryKey(),
  // Lead information
  name: text("name").notNull(),
  company: text("company").notNull(),
  email: text("email").notNull(),
  // Calculation inputs
  industry: text("industry").notNull(),
  processName: text("process_name").notNull(),
  timePerProcess: numeric("time_per_process").notNull(),
  frequency: text("frequency").notNull(),
  employeesInvolved: integer("employees_involved").notNull(),
  averageHourlyWage: numeric("average_hourly_wage").notNull(),
  currentErrorRate: numeric("current_error_rate").notNull(),
  implementationCost: numeric("implementation_cost").notNull(),
  maintenanceCost: numeric("maintenance_cost").notNull(),
  automationLevel: numeric("automation_level").notNull(),
  errorReduction: numeric("error_reduction").notNull(),
  speedImprovement: numeric("speed_improvement").notNull(),
  // Calculation results
  roiPercentage: numeric("roi_percentage").notNull(),
  paybackPeriodMonths: numeric("payback_period_months").notNull(),
  totalAnnualSavings: numeric("total_annual_savings").notNull(),
  threeYearNetBenefit: numeric("three_year_net_benefit").notNull(),
  hoursSavedPerWeek: numeric("hours_saved_per_week").notNull(),
  processSpeedImprovement: numeric("process_speed_improvement").notNull(),
  employeeProductivityIncrease: numeric("employee_productivity_increase").notNull(),
  industryBenchmark: text("industry_benchmark").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertContactInquirySchema = createInsertSchema(contactInquiries).omit({
  id: true,
  createdAt: true,
});

export const insertNewsletterSubscriptionSchema = createInsertSchema(newsletterSubscriptions).omit({
  id: true,
  createdAt: true,
});

export const insertQuizResultSchema = createInsertSchema(quizResults).omit({
  id: true,
  createdAt: true,
});

export const insertProposalRequestSchema = createInsertSchema(proposalRequests).omit({
  id: true,
  createdAt: true,
});

export const insertRoiCalculatorResultSchema = createInsertSchema(roiCalculatorResults).omit({
  id: true,
  createdAt: true,
});

export const insertPortalClientSchema = createInsertSchema(portalClients).omit({
  id: true,
  createdAt: true,
});

export const insertPortalResourceSchema = createInsertSchema(portalResources).omit({
  id: true,
  createdAt: true,
});

export const insertPortalSessionSchema = createInsertSchema(portalSessions).omit({
  id: true,
  createdAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type ContactInquiry = typeof contactInquiries.$inferSelect;
export type InsertContactInquiry = z.infer<typeof insertContactInquirySchema>;
export type NewsletterSubscription = typeof newsletterSubscriptions.$inferSelect;
export type InsertNewsletterSubscription = z.infer<typeof insertNewsletterSubscriptionSchema>;
export type QuizResult = typeof quizResults.$inferSelect;
export type InsertQuizResult = z.infer<typeof insertQuizResultSchema>;
export type ProposalRequest = typeof proposalRequests.$inferSelect;
export type InsertProposalRequest = z.infer<typeof insertProposalRequestSchema>;
export type PortalClient = typeof portalClients.$inferSelect;
export type InsertPortalClient = z.infer<typeof insertPortalClientSchema>;
export type PortalResource = typeof portalResources.$inferSelect;
export type InsertPortalResource = z.infer<typeof insertPortalResourceSchema>;
export type PortalSession = typeof portalSessions.$inferSelect;
export type InsertPortalSession = z.infer<typeof insertPortalSessionSchema>;
