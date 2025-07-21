import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactInquirySchema, insertNewsletterSubscriptionSchema, insertQuizResultSchema, insertProposalRequestSchema } from "@shared/schema";
import { z } from "zod";
import crypto from "crypto";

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
      
      // Send to Airtable - trying different table names and field formats
      console.log('Attempting to send to Airtable with Base ID: app1QSIn7GK4YRYBU');
      
      // Map form values to Airtable exact options
      const companySizeMap = {
        '1-10': '1-10 employees',
        '11-50': '11-50 employees',
        '51-200': '51-200 employees',
        '201-500': '201-500 employees',
        '500+': '500+ employees'
      };

      const revenueMap = {
        'under-1m': 'Under $1M',
        '1m-5m': '$1M - $5M',
        '5m-10m': '$5M - $10M',
        '10m-50m': '$10M - $50M',
        '50m+': '$50M+'
      };

      const serviceMap = {
        'AI Readiness Assessment': 'AI Readiness',
        'Workflow Automation': 'Workflow Automation',
        'AI Education': 'AI Education',
        'Custom AI Solutions': 'Custom AI Development',
        'AI Strategy Consulting': 'AI Strategy Consulting'
      };

      const airtableData = {
        fields: {
          'Name': validatedData.name,
          'Email': validatedData.email,
          'Role': validatedData.role,
          'Company Name': validatedData.companyName,
          'Company Website': validatedData.companyWebsite || '',
          'Company Size': companySizeMap[validatedData.companySize] || validatedData.companySize,
          'Company\'s Annual Revenue': revenueMap[validatedData.annualRevenue] || validatedData.annualRevenue,
          'Services Interested': validatedData.interestedServices.map(service => serviceMap[service] || service),
          'Additional Info': validatedData.specificExploration
        }
      };
      
      console.log('Sending data:', airtableData);
      
      // Try different table name encodings
      const tableNames = [
        encodeURIComponent('Leads Form'),
        'Leads%20Form',
        'Leads+Form',
        'LeadsForm',
        'Leads_Form'
      ];
      
      let airtableResponse;
      let lastError;
      
      for (const tableName of tableNames) {
        try {
          console.log(`Trying table name: ${tableName}`);
          airtableResponse = await fetch(`https://api.airtable.com/v0/app1QSIn7GK4YRYBU/${tableName}`, {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${process.env.AIRTABLE_PAT}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(airtableData)
          });

          if (airtableResponse.ok) {
            console.log(`Successfully connected with table name: ${tableName}`);
            break;
          } else {
            const errorText = await airtableResponse.text();
            lastError = `Table ${tableName}: ${airtableResponse.status} - ${errorText}`;
            console.log(`Failed with table name ${tableName}:`, lastError);
          }
        } catch (error) {
          lastError = `Table ${tableName}: ${error.message}`;
          console.log(`Error with table name ${tableName}:`, error.message);
        }
      }

      if (!airtableResponse || !airtableResponse.ok) {
        throw new Error(`Airtable API error - tried all table names. Last error: ${lastError}`);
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

  // Portal login endpoint
  app.post("/api/portal/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      
      if (!username || !password) {
        return res.status(400).json({ error: "Username and password are required" });
      }

      const client = await storage.getPortalClientByUsername(username);
      
      if (!client || client.password !== password) {
        return res.status(401).json({ error: "Invalid username or password" });
      }

      // Create session
      const sessionId = crypto.randomUUID();
      const expiresAt = new Date();
      expiresAt.setHours(expiresAt.getHours() + 24); // 24 hour session

      await storage.createPortalSession({
        sessionId,
        clientId: client.id,
        expiresAt
      });

      res.json({ 
        success: true, 
        sessionId,
        redirectUrl: "/portal/" 
      });
    } catch (error) {
      console.error('Portal login error:', error);
      res.status(500).json({ error: "Login failed" });
    }
  });

  // Portal data endpoint
  app.get("/api/portal/data", async (req, res) => {
    try {
      const sessionId = req.headers.authorization?.replace('Bearer ', '');
      
      if (!sessionId) {
        return res.status(401).json({ error: "No session provided" });
      }

      const session = await storage.getPortalSession(sessionId);
      
      if (!session) {
        return res.status(401).json({ error: "Invalid or expired session" });
      }

      const client = await storage.getPortalClient(session.clientId);
      const resources = await storage.getPortalResourcesByClientId(session.clientId);

      if (!client) {
        return res.status(404).json({ error: "Client not found" });
      }

      res.json({
        clientName: client.clientName,
        logoUrl: client.logoUrl,
        resources: resources
      });
    } catch (error) {
      console.error('Portal data error:', error);
      res.status(500).json({ error: "Failed to fetch portal data" });
    }
  });

  // Portal logout endpoint
  app.post("/api/portal/logout", async (req, res) => {
    try {
      const sessionId = req.headers.authorization?.replace('Bearer ', '');
      
      if (sessionId) {
        await storage.deletePortalSession(sessionId);
      }

      res.json({ success: true });
    } catch (error) {
      console.error('Portal logout error:', error);
      res.status(500).json({ error: "Logout failed" });
    }
  });

  // Admin authentication endpoint
  app.post("/api/admin/auth", async (req, res) => {
    try {
      const { password } = req.body;
      
      // Simple hardcoded password check for initial version
      const ADMIN_PASSWORD = "admin123!";
      
      if (password === ADMIN_PASSWORD) {
        res.json({ success: true });
      } else {
        res.status(401).json({ error: "Invalid admin password" });
      }
    } catch (error) {
      console.error('Admin auth error:', error);
      res.status(500).json({ error: "Authentication failed" });
    }
  });

  // Get all clients (admin only)
  app.get("/api/admin/clients", async (req, res) => {
    try {
      const clients = await storage.getAllPortalClients();
      res.json(clients);
    } catch (error) {
      console.error('Get clients error:', error);
      res.status(500).json({ error: "Failed to fetch clients" });
    }
  });

  // Get resources for a specific client (admin only)
  app.get("/api/admin/clients/:clientId/resources", async (req, res) => {
    try {
      const clientId = parseInt(req.params.clientId);
      const resources = await storage.getPortalResourcesByClientId(clientId);
      res.json(resources);
    } catch (error) {
      console.error('Get client resources error:', error);
      res.status(500).json({ error: "Failed to fetch client resources" });
    }
  });

  // Create new client (admin only)
  app.post("/api/admin/clients", async (req, res) => {
    try {
      const { username, password, client_name, logo_url, resources } = req.body;
      
      if (!username || !password || !client_name) {
        return res.status(400).json({ error: "Username, password, and client name are required" });
      }

      // Check if username already exists
      const existingClient = await storage.getPortalClientByUsername(username);
      if (existingClient) {
        return res.status(409).json({ error: "Username already exists" });
      }

      // Create client
      const client = await storage.createPortalClient({
        username,
        password,
        clientName: client_name,
        logoUrl: logo_url || null
      });

      // Create resources if provided
      if (resources && Array.isArray(resources)) {
        for (const resource of resources) {
          if (resource.title && resource.url) {
            await storage.createPortalResource({
              clientId: client.id,
              title: resource.title,
              url: resource.url,
              description: resource.description || null
            });
          }
        }
      }

      res.json({ success: true, client });
    } catch (error) {
      console.error('Create client error:', error);
      res.status(500).json({ error: "Failed to create client" });
    }
  });

  // Update client (admin only)
  app.put("/api/admin/clients/:clientId", async (req, res) => {
    try {
      const clientId = parseInt(req.params.clientId);
      const { username, password, client_name, logo_url, resources } = req.body;
      
      if (!username || !client_name) {
        return res.status(400).json({ error: "Username and client name are required" });
      }

      // Update client
      const updateData: any = {
        username,
        clientName: client_name,
        logoUrl: logo_url || null
      };
      
      // Only update password if provided
      if (password && password.trim() !== '') {
        updateData.password = password;
      }

      await storage.updatePortalClient(clientId, updateData);

      // Delete existing resources and create new ones
      await storage.deletePortalResourcesByClientId(clientId);
      
      if (resources && Array.isArray(resources)) {
        for (const resource of resources) {
          if (resource.title && resource.url) {
            await storage.createPortalResource({
              clientId,
              title: resource.title,
              url: resource.url,
              description: resource.description || null
            });
          }
        }
      }

      res.json({ success: true });
    } catch (error) {
      console.error('Update client error:', error);
      res.status(500).json({ error: "Failed to update client" });
    }
  });

  // Delete client (admin only)
  app.delete("/api/admin/clients/:clientId", async (req, res) => {
    try {
      const clientId = parseInt(req.params.clientId);
      
      // Delete client resources first
      await storage.deletePortalResourcesByClientId(clientId);
      
      // Delete client sessions
      await storage.deletePortalSessionsByClientId(clientId);
      
      // Delete client
      await storage.deletePortalClient(clientId);
      
      res.json({ success: true });
    } catch (error) {
      console.error('Delete client error:', error);
      res.status(500).json({ error: "Failed to delete client" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
