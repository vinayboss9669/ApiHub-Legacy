import api from './api';

export const createFamily = async (familyData) => {
  try {
    const response = await api.post('/api/family/create', familyData);
    return response.data;
  } catch (error) {
    console.error('Error creating family:', error.response?.data || error.message);
    throw new Error(
      error.response?.data?.message || 'An error occurred while creating the family.'
    );
  }
};

export const addMembers = async (userId) => {
  try {
    const response = await api.post(`/api/family/${userId}/members`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to add member');
  }
};

export const getAllFamilyMembers = async () => {
  try {
    const response = await api.get('/api/family/members');
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to fetch members');
  }
};

export const viewFamilyAsHof = async () => {
  try {
    const response = await api.get('/api/family/view/hof');
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to fetch family details');
  }
};

export const viewFamilyAsMember = async () => {
  try {
    const response = await api.get('/api/family/view/member');
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to fetch family details');
  }
};