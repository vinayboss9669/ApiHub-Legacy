// import React, { useState, useEffect } from 'react';
// import { Button } from './ui/button';
// import { Input } from './ui/input';
// import toast from 'react-hot-toast';
// import { useAuth } from '../../context/AuthContext';

// const ProfileForm = () => {
//   const { user } = useAuth();
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     bio: '',
//     phoneNumber: '',
//   });
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     if (user) {
//       setFormData({
//         name: user.name || '',
//         email: user.email || '',
//         bio: user.bio || '',
//         phoneNumber: user.phoneNumber || '',
//       });
//     }
//   }, [user]);

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       // API call to update profile
//       toast.success('Profile updated successfully');
//     } catch (error) {
//       toast.error(error.message || 'Failed to update profile');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <form className="space-y-4" onSubmit={handleSubmit}>
//       <div>
//         <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
//         <Input
//           id="name"
//           name="name"
//           type="text"
//           value={formData.name}
//           onChange={handleChange}
//           placeholder="John Doe"
//           required
//         />
//       </div>
//       <div>
//         <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
//         <Input
//           id="email"
//           name="email"
//           type="email"
//           value={formData.email}
//           onChange={handleChange}
//           placeholder="you@example.com"
//           disabled
//         />
//         <p className="text-sm text-gray-500 mt-1">Email cannot be changed</p>
//       </div>
//       <div>
//         <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-700">Phone Number</label>
//         <Input
//           id="phoneNumber"
//           name="phoneNumber"
//           type="tel"
//           value={formData.phoneNumber}
//           onChange={handleChange}
//           placeholder="+1 (555) 123-4567"
//         />
//       </div>
//       <div>
//         <label htmlFor="bio" className="block text-sm font-medium text-gray-700">Bio</label>
//         <textarea
//           id="bio"
//           name="bio"
//           value={formData.bio}
//           onChange={handleChange}
//           rows={4}
//           className="w-full border rounded-md px-3 py-2"
//           placeholder="Tell us about yourself"
//         />
//       </div>
//       <Button type="submit" className="w-full" disabled={loading}>
//         {loading ? 'Saving...' : 'Save Changes'}
//       </Button>
//     </form>
//   );
// };

// export default ProfileForm;