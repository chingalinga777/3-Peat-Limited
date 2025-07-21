import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2, ExternalLink, LogOut, AlertTriangle, FileText, Download, Shield } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

interface PortalResource {
  id: number;
  title: string;
  url: string;
  description: string | null;
  createdAt: string;
}

interface PortalData {
  clientName: string;
  logoUrl: string | null;
  resources: PortalResource[];
}

export default function PortalDashboard() {
  const [, setLocation] = useLocation();
  const [sessionId, setSessionId] = useState<string | null>(null);

  useEffect(() => {
    const storedSessionId = localStorage.getItem('portalSessionId');
    if (!storedSessionId) {
      setLocation('/portal/login');
      return;
    }
    setSessionId(storedSessionId);
  }, [setLocation]);

  const { data: portalData, isLoading, error, refetch } = useQuery<PortalData>({
    queryKey: ['/api/portal/data'],
    queryFn: async () => {
      if (!sessionId) throw new Error('No session ID');
      
      const response = await fetch('/api/portal/data', {
        headers: {
          'Authorization': `Bearer ${sessionId}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.status === 401) {
        localStorage.removeItem('portalSessionId');
        setLocation('/portal/login');
        throw new Error('Session expired');
      }

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      return response.json();
    },
    enabled: !!sessionId,
    retry: (failureCount, error) => {
      if (error.message === 'Session expired') return false;
      return failureCount < 3;
    }
  });

  const handleLogout = async () => {
    try {
      if (sessionId) {
        await fetch('/api/portal/logout', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${sessionId}`,
            'Content-Type': 'application/json'
          }
        });
      }
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      localStorage.removeItem('portalSessionId');
      setLocation('/portal/login');
    }
  };

  const getResourceIcon = (url: string) => {
    const extension = url.split('.').pop()?.toLowerCase();
    
    switch (extension) {
      case 'pdf':
        return <FileText className="h-5 w-5" />;
      case 'doc':
      case 'docx':
        return <FileText className="h-5 w-5" />;
      case 'xls':
      case 'xlsx':
        return <Download className="h-5 w-5" />;
      default:
        return <ExternalLink className="h-5 w-5" />;
    }
  };

  const getResourceType = (url: string) => {
    const extension = url.split('.').pop()?.toLowerCase();
    
    const typeMap: Record<string, string> = {
      'pdf': 'PDF',
      'doc': 'Document',
      'docx': 'Document',
      'xls': 'Spreadsheet',
      'xlsx': 'Spreadsheet',
      'ppt': 'Presentation',
      'pptx': 'Presentation',
    };

    return typeMap[extension || ''] || 'File';
  };

  if (!sessionId) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-white/20 rounded-lg animate-pulse"></div>
                <div>
                  <div className="h-6 w-48 bg-white/20 rounded animate-pulse"></div>
                  <div className="h-4 w-32 bg-white/10 rounded animate-pulse mt-1"></div>
                </div>
              </div>
              <Button 
                variant="outline" 
                onClick={handleLogout}
                className="bg-white/10 border-white/30 text-white hover:bg-white/20"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-center py-16">
            <div className="text-center">
              <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
              <p className="text-gray-600">Loading your resources...</p>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="h-6 w-6" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold">Client Portal</h1>
                  <p className="text-blue-100">Unable to load data</p>
                </div>
              </div>
              <Button 
                variant="outline" 
                onClick={handleLogout}
                className="bg-white/10 border-white/30 text-white hover:bg-white/20"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-center py-16">
            <div className="text-center max-w-md">
              <AlertTriangle className="h-16 w-16 text-red-500 mx-auto mb-6" />
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Unable to Load Resources</h2>
              <p className="text-gray-600 mb-6">
                {error.message || 'Please try refreshing the page or contact support if the problem persists.'}
              </p>
              <Button onClick={() => refetch()} className="mr-4">
                Try Again
              </Button>
              <Button variant="outline" onClick={handleLogout}>
                Back to Login
              </Button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              {portalData?.logoUrl && (
                <div className="w-12 h-12 bg-white rounded-lg p-2 flex items-center justify-center">
                  <img 
                    src={portalData.logoUrl} 
                    alt={`${portalData.clientName} Logo`}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
              )}
              <div>
                <h1 className="text-2xl font-bold">
                  Welcome, {portalData?.clientName}!
                </h1>
                <p className="text-blue-100">Access your dedicated resources below</p>
              </div>
            </div>
            <div className="flex space-x-3">
              <Button 
                variant="outline" 
                onClick={() => setLocation('/admin')}
                className="bg-white/10 border-white/30 text-white hover:bg-white/20"
              >
                <Shield className="h-4 w-4 mr-2" />
                Admin
              </Button>
              <Button 
                variant="outline" 
                onClick={handleLogout}
                className="bg-white/10 border-white/30 text-white hover:bg-white/20"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Your Resources</h2>
          <div className="w-20 h-1 bg-blue-600 rounded"></div>
        </div>

        {!portalData?.resources || portalData.resources.length === 0 ? (
          <div className="text-center py-16">
            <FileText className="h-16 w-16 text-gray-400 mx-auto mb-6" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Resources Available</h3>
            <p className="text-gray-600">Your resources will appear here when they become available.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portalData.resources.map((resource) => (
              <Card key={resource.id} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                      {getResourceIcon(resource.url)}
                    </div>
                    <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">
                      {getResourceType(resource.url)}
                    </span>
                  </div>
                  <CardTitle className="text-lg line-clamp-2">
                    {resource.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  {resource.description && (
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                      {resource.description}
                    </p>
                  )}
                  <Button 
                    asChild 
                    className="w-full bg-blue-600 hover:bg-blue-700"
                  >
                    <a 
                      href={resource.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center justify-center"
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Access Resource
                    </a>
                  </Button>
                  <p className="text-xs text-gray-400 mt-2">
                    Added {new Date(resource.createdAt).toLocaleDateString()}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>

      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <p className="text-gray-600 text-sm">
              &copy; 2025 3 Peat Limited. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <a href="/" className="text-gray-600 hover:text-blue-600 text-sm transition-colors">
                Main Website
              </a>
              <a href="/privacy" className="text-gray-600 hover:text-blue-600 text-sm transition-colors">
                Privacy Policy
              </a>
              <a href="/contact" className="text-gray-600 hover:text-blue-600 text-sm transition-colors">
                Support
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}