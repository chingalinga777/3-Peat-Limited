import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactInquirySchema, insertNewsletterSubscriptionSchema, insertQuizResultSchema, insertProposalRequestSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactInquirySchema.parse(req.body);
      const inquiry = await storage.createContactInquiry(validatedData);
      res.json({ success: true, message: "Thank you for your inquiry. We'll get back to you within 24 hours." });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid form data", details: error.errors });
      } else {
        res.status(500).json({ error: "Failed to submit inquiry" });
      }
    }
  });

  // Newsletter subscription
  app.post("/api/newsletter", async (req, res) => {
    try {
      const validatedData = insertNewsletterSubscriptionSchema.parse(req.body);
      await storage.createNewsletterSubscription(validatedData);
      res.json({ success: true, message: "Successfully subscribed to our newsletter!" });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid email address" });
      } else if (error.message === 'Email already subscribed') {
        res.status(409).json({ error: "This email is already subscribed to our newsletter" });
      } else {
        res.status(500).json({ error: "Failed to subscribe" });
      }
    }
  });

  // Get contact inquiries (for admin purposes - not exposed in UI)
  app.get("/api/contact", async (req, res) => {
    try {
      const inquiries = await storage.getContactInquiries();
      res.json(inquiries);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch inquiries" });
    }
  });

  // Quiz result submission
  app.post("/api/quiz-result", async (req, res) => {
    try {
      const validatedData = insertQuizResultSchema.parse(req.body);
      const result = await storage.createQuizResult(validatedData);
      res.json({ success: true, message: "Quiz result saved successfully!" });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid quiz data", details: error.errors });
      } else {
        res.status(500).json({ error: "Failed to save quiz result" });
      }
    }
  });

  // Proposal request submission
  app.post("/api/proposal-request", async (req, res) => {
    try {
      const validatedData = insertProposalRequestSchema.parse(req.body);
      
      // Store locally first 
      const request = await storage.createProposalRequest(validatedData);
      
      // Try to send to Airtable (non-blocking)
      try {
        console.log('Attempting to send to Airtable...');
        const airtableResponse = await fetch(`https://api.airtable.com/v0/${process.env.AIRTABLE_BASE_ID}/Table%201`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${process.env.AIRTABLE_PAT}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            fields: {
              Name: validatedData.name,
              Email: validatedData.email,
              Role: validatedData.role,
              'Company Name': validatedData.companyName,
              'Company Website': validatedData.companyWebsite || '',
              'Company Size': validatedData.companySize,
              'Annual Revenue': validatedData.annualRevenue,
              'Interested Services': validatedData.interestedServices.join(', '),
              'Specific Exploration': validatedData.specificExploration
            }
          })
        });

        if (airtableResponse.ok) {
          console.log('Successfully sent to Airtable');
        } else {
          console.warn('Failed to send to Airtable, but form submission successful');
        }
      } catch (airtableError) {
        console.warn('Airtable integration failed, but form submission successful:', airtableError);
      }
      
      res.json({ success: true, message: "Proposal request submitted successfully! We'll contact you within 24 hours." });
    } catch (error) {
      console.error('Proposal request error:', error);
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid proposal data", details: error.errors });
      } else {
        res.status(500).json({ error: "Failed to submit proposal request" });
      }
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
