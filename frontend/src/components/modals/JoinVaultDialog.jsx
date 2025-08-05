import React, { useState } from 'react';
import { Button } from '../ui/Button';

const JoinVaultDialog = ({ open, onOpenChange }) => {
  const [vaultCode, setVaultCode] = useState('');
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const handleSubmit = async () => {
    if (!vaultCode) {
      alert('Please enter a vault code.');
      return;
    }

    setLoading(true);
    try {
      // API call to join vault
      console.log('Joining vault with code:', vaultCode);
      alert('Successfully joined vault!');
      onOpenChange(false);
    } catch (error) {
      console.error('Error joining vault:', error);
      alert('Failed to join vault. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6 space-y-4">
        <h2 className="text-xl font-bold text-gray-800">Join Family Vault</h2>
        <input
          type="text"
          placeholder="Enter Vault Code"
          value={vaultCode}
          onChange={(e) => setVaultCode(e.target.value)}
          className="w-full border px-3 py-2 rounded"
        />
        <div className="flex justify-end gap-2">
          <Button onClick={() => onOpenChange(false)} variant="outline" disabled={loading}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={loading}>
            {loading ? 'Joining...' : 'Join'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default JoinVaultDialog;