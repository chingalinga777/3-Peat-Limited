import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';
import { Pencil, Trash2, Plus, Users, Shield, LogOut } from 'lucide-react';
import { useLocation } from 'wouter';

interface PortalClient {
  id: number;
  username: string;
  client_name: string;
  logo_url?: string;
  created_at: string;
}

interface PortalResource {
  id: number;
  client_id: number;
  title: string;
  url: string;
  description?: string;
}

interface EditUserData {
  username: string;
  password: string;
  client_name: string;
  logo_url: string;
  resources: { title: string; description: string }[];
}

export default function AdminPanel() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [editingUser, setEditingUser] = useState<PortalClient | null>(null);
  const [editUserData, setEditUserData] = useState<EditUserData>({
    username: '',
    password: '',
    client_name: '',
    logo_url: '',
    resources: []
  });
  const [newUser, setNewUser] = useState({
    username: '',
    password: '',
    client_name: '',
    logo_url: '',
    resources: [{ title: '', description: '' }]
  });
  const [newUserLogoFile, setNewUserLogoFile] = useState<File | null>(null);
  const [editUserLogoFile, setEditUserLogoFile] = useState<File | null>(null);

  // Helper function to convert file to base64 data URL
  const fileToDataURL = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  // Check admin authentication on component mount
  useEffect(() => {
    const adminAuth = localStorage.getItem('admin_authenticated');
    if (adminAuth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  // Admin authentication mutation
  const adminLoginMutation = useMutation({
    mutationFn: async (password: string) => {
      const response = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });
      
      if (!response.ok) {
        throw new Error('Authentication failed');
      }
      
      return response.json();
    },
    onSuccess: () => {
      setIsAuthenticated(true);
      localStorage.setItem('admin_authenticated', 'true');
      toast({
        title: "Access granted",
        description: "Welcome to the admin panel"
      });
    },
    onError: () => {
      toast({
        title: "Access denied",
        description: "Invalid admin password",
        variant: "destructive"
      });
    }
  });

  // Fetch all clients
  const { data: clients, isLoading: clientsLoading } = useQuery({
    queryKey: ['/api/admin/clients'],
    enabled: isAuthenticated
  });

  // Fetch resources for a specific client
  const fetchUserResources = async (clientId: number): Promise<PortalResource[]> => {
    const response = await fetch(`/api/admin/clients/${clientId}/resources`);
    
    if (!response.ok) {
      throw new Error('Failed to fetch client resources');
    }
    
    return response.json();
  };

  // Delete client mutation
  const deleteClientMutation = useMutation({
    mutationFn: async (clientId: number) => {
      const response = await fetch(`/api/admin/clients/${clientId}`, {
        method: 'DELETE'
      });
      
      if (!response.ok) {
        throw new Error('Failed to delete client');
      }
      
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/clients'] });
      toast({
        title: "User deleted",
        description: "Client has been successfully removed"
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete client",
        variant: "destructive"
      });
    }
  });

  // Update client mutation
  const updateClientMutation = useMutation({
    mutationFn: async ({ clientId, data }: { clientId: number; data: EditUserData }) => {
      let logoUrl = data.logo_url;
      
      // If a file was uploaded, convert it to data URL
      if (editUserLogoFile) {
        logoUrl = await fileToDataURL(editUserLogoFile);
      }
      
      const clientData = {
        ...data,
        logo_url: logoUrl,
        resources: data.resources.map(resource => ({
          title: resource.title,
          url: `/portal/resources/${data.username}/${encodeURIComponent(resource.title)}`,
          description: resource.description
        }))
      };
      
      const response = await fetch(`/api/admin/clients/${clientId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(clientData)
      });
      
      if (!response.ok) {
        throw new Error('Failed to update client');
      }
      
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/clients'] });
      setEditingUser(null);
      setEditUserLogoFile(null);
      toast({
        title: "User updated",
        description: "Client information has been successfully updated"
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update client",
        variant: "destructive"
      });
    }
  });

  // Create client mutation
  const createClientMutation = useMutation({
    mutationFn: async (data: typeof newUser) => {
      let logoUrl = data.logo_url;
      
      // If a file was uploaded, convert it to data URL
      if (newUserLogoFile) {
        logoUrl = await fileToDataURL(newUserLogoFile);
      }
      
      const clientData = {
        ...data,
        logo_url: logoUrl,
        resources: data.resources.map(resource => ({
          title: resource.title,
          url: `/portal/resources/${data.username}/${encodeURIComponent(resource.title)}`,
          description: resource.description
        }))
      };
      
      const response = await fetch('/api/admin/clients', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(clientData)
      });
      
      if (!response.ok) {
        throw new Error('Failed to create client');
      }
      
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/clients'] });
      setNewUser({
        username: '',
        password: '',
        client_name: '',
        logo_url: '',
        resources: [{ title: '', description: '' }]
      });
      setNewUserLogoFile(null);
      toast({
        title: "User created",
        description: "New client has been successfully added"
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create client",
        variant: "destructive"
      });
    }
  });

  // Handle admin logout
  const handleAdminLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('admin_authenticated');
    setLocation('/portal');
  };

  // Handle edit user
  const handleEditUser = async (client: PortalClient) => {
    try {
      const resources = await fetchUserResources(client.id);
      setEditingUser(client);
      setEditUserData({
        username: client.username,
        password: '',
        client_name: client.client_name,
        logo_url: client.logo_url || '',
        resources: resources.map(r => ({
          title: r.title,
          description: r.description || ''
        }))
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load user data",
        variant: "destructive"
      });
    }
  };

  // Add resource to forms
  const addResourceToEdit = () => {
    setEditUserData(prev => ({
      ...prev,
      resources: [...prev.resources, { title: '', description: '' }]
    }));
  };

  const addResourceToNew = () => {
    setNewUser(prev => ({
      ...prev,
      resources: [...prev.resources, { title: '', description: '' }]
    }));
  };

  // Remove resource from forms
  const removeResourceFromEdit = (index: number) => {
    setEditUserData(prev => ({
      ...prev,
      resources: prev.resources.filter((_, i) => i !== index)
    }));
  };

  const removeResourceFromNew = (index: number) => {
    setNewUser(prev => ({
      ...prev,
      resources: prev.resources.filter((_, i) => i !== index)
    }));
  };

  // Admin login form
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="mx-auto w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mb-4">
              <Shield className="h-6 w-6 text-white" />
            </div>
            <CardTitle>Admin Access</CardTitle>
            <CardDescription>
              Enter the admin password to access the management panel
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="admin-password">Admin Password</Label>
              <Input
                id="admin-password"
                type="password"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                placeholder="Enter admin password"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    adminLoginMutation.mutate(adminPassword);
                  }
                }}
              />
            </div>
            <Button 
              onClick={() => adminLoginMutation.mutate(adminPassword)}
              className="w-full"
              disabled={adminLoginMutation.isPending}
            >
              {adminLoginMutation.isPending ? 'Authenticating...' : 'Access Admin Panel'}
            </Button>
            <Button 
              variant="outline" 
              onClick={() => setLocation('/portal')}
              className="w-full"
            >
              Back to Portal
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Admin Header */}
      <div className="bg-gray-900 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Shield className="h-5 w-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-white">Admin Panel</h1>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleAdminLogout}
              className="text-gray-300 border-gray-600 hover:bg-gray-800"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Current Users Section */}
          <Card className="bg-gray-900 border-gray-800">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Users className="h-5 w-5 mr-2" />
                Current Users
              </CardTitle>
              <CardDescription className="text-gray-400">
                Manage existing client accounts
              </CardDescription>
            </CardHeader>
            <CardContent>
              {clientsLoading ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                  <p className="text-gray-400 mt-2">Loading clients...</p>
                </div>
              ) : clients?.length === 0 ? (
                <div className="text-center py-8">
                  <Users className="h-12 w-12 text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-400">No clients found</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {clients?.map((client: PortalClient) => (
                    <div key={client.id} className="bg-gray-800 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          {client.logo_url ? (
                            <img 
                              src={client.logo_url} 
                              alt={`${client.client_name} logo`}
                              className="w-10 h-10 rounded object-cover"
                            />
                          ) : (
                            <div className="w-10 h-10 bg-gray-700 rounded flex items-center justify-center">
                              <Users className="h-5 w-5 text-gray-400" />
                            </div>
                          )}
                          <div>
                            <p className="text-white font-medium">{client.client_name}</p>
                            <p className="text-gray-400 text-sm">@{client.username}</p>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleEditUser(client)}
                            className="border-gray-600 text-gray-300 hover:bg-gray-700"
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button
                                size="sm"
                                variant="outline"
                                className="border-red-600 text-red-400 hover:bg-red-600 hover:text-white"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent className="bg-gray-900 border-gray-800">
                              <AlertDialogHeader>
                                <AlertDialogTitle className="text-white">
                                  Delete Client
                                </AlertDialogTitle>
                                <AlertDialogDescription className="text-gray-400">
                                  Are you sure you want to delete {client.client_name}? This action cannot be undone.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel className="bg-gray-800 border-gray-700 text-gray-300">
                                  Cancel
                                </AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => deleteClientMutation.mutate(client.id)}
                                  className="bg-red-600 hover:bg-red-700"
                                >
                                  Delete
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Add New User Section */}
          <Card className="bg-gray-900 border-gray-800">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Plus className="h-5 w-5 mr-2" />
                Add New User
              </CardTitle>
              <CardDescription className="text-gray-400">
                Create a new client account
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="new-username" className="text-gray-300">Username</Label>
                  <Input
                    id="new-username"
                    value={newUser.username}
                    onChange={(e) => setNewUser(prev => ({ ...prev, username: e.target.value }))}
                    placeholder="Enter username"
                    className="bg-gray-800 border-gray-700 text-white"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="new-password" className="text-gray-300">Password</Label>
                  <Input
                    id="new-password"
                    type="password"
                    value={newUser.password}
                    onChange={(e) => setNewUser(prev => ({ ...prev, password: e.target.value }))}
                    placeholder="Enter password"
                    className="bg-gray-800 border-gray-700 text-white"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="new-client-name" className="text-gray-300">Client Name</Label>
                <Input
                  id="new-client-name"
                  value={newUser.client_name}
                  onChange={(e) => setNewUser(prev => ({ ...prev, client_name: e.target.value }))}
                  placeholder="Enter client company name"
                  className="bg-gray-800 border-gray-700 text-white"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="new-logo-file" className="text-gray-300">Client Logo</Label>
                <div className="space-y-2">
                  <Input
                    id="new-logo-file"
                    type="file"
                    accept=".png,.jpeg,.jpg,.webp"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      setNewUserLogoFile(file || null);
                    }}
                    className="bg-gray-800 border-gray-700 text-white file:bg-gray-700 file:border-0 file:text-gray-300"
                  />
                  {newUserLogoFile && (
                    <div className="flex items-center space-x-2 text-sm text-gray-400">
                      <span>Selected: {newUserLogoFile.name}</span>
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        onClick={() => setNewUserLogoFile(null)}
                        className="text-red-400 hover:text-red-300 h-auto p-1"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  )}
                  <p className="text-xs text-gray-500">
                    Upload PNG, JPEG, or WebP files. Max size: 5MB
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-gray-300">Portal Resources</Label>
                <p className="text-xs text-gray-500 mb-3">
                  Resources will appear as dedicated pages within the client's portal. Each resource becomes accessible through the client dashboard.
                </p>
                {newUser.resources.map((resource, index) => (
                  <div key={index} className="bg-gray-800 p-3 rounded-lg space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-400">Resource {index + 1}</span>
                      {newUser.resources.length > 1 && (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => removeResourceFromNew(index)}
                          className="text-red-400 hover:text-red-300 hover:bg-red-600/20"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                    <Input
                      value={resource.title}
                      onChange={(e) => {
                        const newResources = [...newUser.resources];
                        newResources[index].title = e.target.value;
                        setNewUser(prev => ({ ...prev, resources: newResources }));
                      }}
                      placeholder="Resource title (e.g., Monthly Report, Strategy Guide)"
                      className="bg-gray-700 border-gray-600 text-white"
                    />
                    <Textarea
                      value={resource.description}
                      onChange={(e) => {
                        const newResources = [...newUser.resources];
                        newResources[index].description = e.target.value;
                        setNewUser(prev => ({ ...prev, resources: newResources }));
                      }}
                      placeholder="Resource description (what this resource contains)"
                      className="bg-gray-700 border-gray-600 text-white"
                      rows={2}
                    />
                  </div>
                ))}
                <Button
                  type="button"
                  variant="outline"
                  onClick={addResourceToNew}
                  className="w-full border-gray-600 text-gray-300 hover:bg-gray-700"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Resource
                </Button>
              </div>

              <Button
                onClick={() => createClientMutation.mutate(newUser)}
                disabled={createClientMutation.isPending || !newUser.username || !newUser.password || !newUser.client_name}
                className="w-full bg-blue-600 hover:bg-blue-700"
              >
                {createClientMutation.isPending ? 'Creating...' : 'Create User'}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Edit User Dialog */}
      <Dialog open={!!editingUser} onOpenChange={() => setEditingUser(null)}>
        <DialogContent className="bg-gray-900 border-gray-800 max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-white">Edit User</DialogTitle>
            <DialogDescription className="text-gray-400">
              Update client information and resources
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-username" className="text-gray-300">Username</Label>
                <Input
                  id="edit-username"
                  value={editUserData.username}
                  onChange={(e) => setEditUserData(prev => ({ ...prev, username: e.target.value }))}
                  className="bg-gray-800 border-gray-700 text-white"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-password" className="text-gray-300">New Password</Label>
                <Input
                  id="edit-password"
                  type="password"
                  value={editUserData.password}
                  onChange={(e) => setEditUserData(prev => ({ ...prev, password: e.target.value }))}
                  placeholder="Leave empty to keep current"
                  className="bg-gray-800 border-gray-700 text-white"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="edit-client-name" className="text-gray-300">Client Name</Label>
              <Input
                id="edit-client-name"
                value={editUserData.client_name}
                onChange={(e) => setEditUserData(prev => ({ ...prev, client_name: e.target.value }))}
                className="bg-gray-800 border-gray-700 text-white"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-logo-file" className="text-gray-300">Client Logo</Label>
              <div className="space-y-2">
                {editUserData.logo_url && !editUserLogoFile && (
                  <div className="flex items-center space-x-2 p-2 bg-gray-800 rounded">
                    <img 
                      src={editUserData.logo_url} 
                      alt="Current logo" 
                      className="w-8 h-8 rounded object-cover" 
                    />
                    <span className="text-sm text-gray-400">Current logo</span>
                  </div>
                )}
                <Input
                  id="edit-logo-file"
                  type="file"
                  accept=".png,.jpeg,.jpg,.webp"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    setEditUserLogoFile(file || null);
                  }}
                  className="bg-gray-800 border-gray-700 text-white file:bg-gray-700 file:border-0 file:text-gray-300"
                />
                {editUserLogoFile && (
                  <div className="flex items-center space-x-2 text-sm text-gray-400">
                    <span>New logo: {editUserLogoFile.name}</span>
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={() => setEditUserLogoFile(null)}
                      className="text-red-400 hover:text-red-300 h-auto p-1"
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                )}
                <p className="text-xs text-gray-500">
                  Upload PNG, JPEG, or WebP files to replace current logo
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-gray-300">Portal Resources</Label>
              <p className="text-xs text-gray-500 mb-3">
                Resources will appear as dedicated pages within the client's portal. Each resource becomes accessible through the client dashboard.
              </p>
              {editUserData.resources.map((resource, index) => (
                <div key={index} className="bg-gray-800 p-3 rounded-lg space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-400">Resource {index + 1}</span>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => removeResourceFromEdit(index)}
                      className="text-red-400 hover:text-red-300 hover:bg-red-600/20"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                  <Input
                    value={resource.title}
                    onChange={(e) => {
                      const newResources = [...editUserData.resources];
                      newResources[index].title = e.target.value;
                      setEditUserData(prev => ({ ...prev, resources: newResources }));
                    }}
                    placeholder="Resource title (e.g., Monthly Report, Strategy Guide)"
                    className="bg-gray-700 border-gray-600 text-white"
                  />
                  <Textarea
                    value={resource.description}
                    onChange={(e) => {
                      const newResources = [...editUserData.resources];
                      newResources[index].description = e.target.value;
                      setEditUserData(prev => ({ ...prev, resources: newResources }));
                    }}
                    placeholder="Resource description (what this resource contains)"
                    className="bg-gray-700 border-gray-600 text-white"
                    rows={2}
                  />
                </div>
              ))}
              <Button
                type="button"
                variant="outline"
                onClick={addResourceToEdit}
                className="w-full border-gray-600 text-gray-300 hover:bg-gray-700"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Resource
              </Button>
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setEditingUser(null)}
              className="border-gray-600 text-gray-300 hover:bg-gray-700"
            >
              Cancel
            </Button>
            <Button
              onClick={() => editingUser && updateClientMutation.mutate({ 
                clientId: editingUser.id, 
                data: editUserData 
              })}
              disabled={updateClientMutation.isPending}
              className="bg-blue-600 hover:bg-blue-700"
            >
              {updateClientMutation.isPending ? 'Updating...' : 'Update User'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}