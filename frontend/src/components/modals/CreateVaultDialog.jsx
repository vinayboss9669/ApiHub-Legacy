// filepath: d:\LegacyApp\forntend\src\components\modals\CreateVaultDialog.jsx
import React, { useState } from 'react';
import { Button } from '../ui/button'; // Corrected import path
import { createFamily } from '../../services/familyService'; // Ensure this path is correct

const CreateVaultDialog = ({ open, onOpenChange }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [establishmentDate, setEstablishmentDate] = useState('');
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const handleSubmit = async () => {
    if (!name || !description || !coverImage || !establishmentDate) {
      alert('Please fill in all fields.');
      return;
    }

    setLoading(true);
    try {
      const familyData = {
        fname: name,
        fdesc: description,
        fpicture: coverImage,
        estd: establishmentDate,
      };
      const response = await createFamily(familyData);
      console.log('Family created successfully:', response);
      alert('Family created successfully!');
      onOpenChange(false);
    } catch (error) {
      console.error('Error creating family:', error);
      alert(error.message || 'Failed to create family. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6 space-y-4">
        <h2 className="text-xl font-bold text-gray-800">Create Family Vault</h2>
        <input
          type="text"
          placeholder="Family Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border px-3 py-2 rounded"
        />
        <textarea
          placeholder="Family Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full border px-3 py-2 rounded"
        />
        <input
          type="url"
          placeholder="Cover Image URL"
          value={coverImage}
          onChange={(e) => setCoverImage(e.target.value)}
          className="w-full border px-3 py-2 rounded"
        />
        <input
          type="date"
          value={establishmentDate}
          onChange={(e) => setEstablishmentDate(e.target.value)}
          className="w-full border px-3 py-2 rounded"
        />
        <div className="flex justify-end gap-2">
          <Button 
            onClick={() => onOpenChange(false)} 
            variant="outline"
            disabled={loading}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? 'Creating...' : 'Create'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CreateVaultDialog;