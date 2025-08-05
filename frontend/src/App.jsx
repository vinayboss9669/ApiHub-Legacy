import React, { useState } from 'react';
import { Button } from './components/ui/button';
import { Card, CardContent } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { Plus, Users, Upload, Calendar, Vote, Heart } from 'lucide-react';
import CreateVaultDialog from './components/modals/CreateVaultDialog';
import JoinVaultDialog from './components/modals/JoinVaultDialog';
import VaultCard from './components/VaultCard';
import "./index.css"; // ✅ import Tailwind styles

const Index = () => {
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [showJoinDialog, setShowJoinDialog] = useState(false);

  const [vaults, setVaults] = useState([
    {
      id: 1,
      name: 'The Johnson Family',
      memberCount: 8,
      memoryCount: 247,
      coverImage:
        'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=300&fit=crop',
      theme: 'blue',
      lastActivity: '2 hours ago',
    },
    {
      id: 2,
      name: "Grandma's Stories",
      memberCount: 4,
      memoryCount: 89,
      coverImage:
        'https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=400&h=300&fit=crop',
      theme: 'gold',
      lastActivity: '1 day ago',
    },
  ]);

  const handleCreateVault = (vaultData) => {
    const newVault = {
      id: vaults.length + 1,
      memberCount: 1,
      memoryCount: 0,
      lastActivity: 'Just now',
      ...vaultData,
    };
    setVaults([...vaults, newVault]);
    setShowCreateDialog(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-amber-50">
      {/* Header */}
        <header className="border-b border-blue-100 bg-white/80 backdrop-blur-sm relative z-10">
          <div className="container mx-auto px-4 py-3">
            <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Legacy</h1>
              <p className="text-sm text-gray-600">Your family's memory vault</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              onClick={() => setShowJoinDialog(true)}
              variant="outline"
              className="border-gray-300 bg-gray-100 text-gray-700 hover:bg-gray-200 hover:text-gray-800 inline-flex items-center"
            >
              <Users className="w-4 h-4 mr-2" />
              <span>Join Vault</span>
            </Button>
            <Button
              onClick={() => setShowCreateDialog(true)}
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 inline-flex items-center"
            >
              <Plus className="w-4 h-4 mr-2" />
              <span>Create Vault</span>
            </Button>
          </div>
            </div>
          </div>
        </header>

        {/* Hero Section */}
      <div className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1721322800607-8c38375eef04?w=1200&h=800&fit=crop)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-black/60" />
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            Preserve Your Family's Story
          </h1>
          <p className="text-xl md:text-2xl mb-8 leading-relaxed opacity-90 animate-fade-in">
            Create shared memory vaults where your family can safely upload, view, and cherish
            precious moments together. Every photo tells a story worth preserving.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
            <Button
              onClick={() => setShowCreateDialog(true)}
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-lg px-8 py-3 inline-flex items-center"
            >
              <Plus className="w-5 h-5 mr-2" />
              <span>Create Your Vault</span>
            </Button>
          <Button
              onClick={() => setShowJoinDialog(true)}
              size="lg"
              variant="outline"
              className="border-gray-300 bg-gray-100 text-gray-800 hover:bg-gray-200 hover:text-gray-900 text-lg px-8 py-3 inline-flex items-center"
            >
              <Users className="w-5 h-5 mr-2" />
              <span>Join Family Vault</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Vaults Section */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
          <Card className="border-blue-100 hover:shadow-lg transition-all duration-300">
            <CardContent className="p-6 text-center">
              <Upload className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Easy Upload</h3>
              <p className="text-gray-600">Drag, drop, and share memories instantly with your family</p>
            </CardContent>
          </Card>
          <Card className="border-amber-100 hover:shadow-lg transition-all duration-300">
            <CardContent className="p-6 text-center">
              <Calendar className="w-12 h-12 text-amber-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Timeline View</h3>
              <p className="text-gray-600">Explore your family history chronologically</p>
            </CardContent>
          </Card>
          <Card className="border-green-100 hover:shadow-lg transition-all duration-300">
            <CardContent className="p-6 text-center">
              <Vote className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Family Decisions</h3>
              <p className="text-gray-600">Vote together on important vault decisions</p>
            </CardContent>
          </Card>
        </div>

        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Your Family Vaults</h3>
              <p className="text-gray-600">Access your shared memory collections</p>
            </div>
            <Badge variant="secondary" className="px-3 py-1">
              {vaults.length} {vaults.length === 1 ? 'Vault' : 'Vaults'}
            </Badge>
          </div>

          {vaults.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {vaults.map((vault) => (
                <VaultCard key={vault.id} vault={vault} />
              ))}
            </div>
          ) : (
            <Card className="border-dashed border-2 border-gray-200 hover:border-blue-300 transition-colors">
              <CardContent className="p-12 text-center">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Plus className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Create Your First Vault</h3>
                <p className="text-gray-600 mb-6">
                  Start preserving your family memories in a beautiful, shared space
                </p>
                <Button
                  onClick={() => setShowCreateDialog(true)}
                  className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Create Your First Vault
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </main>

      {/* Dialogs */}
      <CreateVaultDialog
        open={showCreateDialog}
        onOpenChange={setShowCreateDialog}
        onCreateVault={handleCreateVault}
      />
      <JoinVaultDialog
        open={showJoinDialog}
        onOpenChange={setShowJoinDialog}
      />
      
    </div>
  );
};

export default Index;
