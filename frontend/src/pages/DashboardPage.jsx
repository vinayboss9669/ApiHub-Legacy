import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Plus, Users, Home} from 'lucide-react'; // Replaced 'Family' with 'Home'
import CreateVaultDialog from "../components/modals/CreateVaultDialog";
import JoinVaultDialog from "../components/modals/JoinVaultDialog";
import PageHeader from '../components/layout/Header';

const DashboardPage = () => {
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [showJoinDialog, setShowJoinDialog] = useState(false);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <PageHeader
        title="Dashboard"
        actions={
          <div className="flex gap-4">
            <Button onClick={() => setShowCreateDialog(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Create Vault
            </Button>
            <Button onClick={() => setShowJoinDialog(true)} variant="outline">
              <Home className="w-4 h-4 mr-2" />
              Join Vault
            </Button>
          </div>
        }
      />

      {/* Modals */}
      <CreateVaultDialog
        open={showCreateDialog}
        onOpenChange={setShowCreateDialog}
      />
      <JoinVaultDialog
        open={showJoinDialog}
        onOpenChange={setShowJoinDialog}
      />
    </div>
  );
};

export default DashboardPage;