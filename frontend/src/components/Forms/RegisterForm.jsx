// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { Button } from './ui/button';
// import { Input } from './ui/input';
// import { register } from '../../services/authService';
// import toast from 'react-hot-toast';

// const RegisterForm = () => {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     password: '',
//     confirmPassword: ''
//   });
//   const [loading, setLoading] = useState(false);
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     if (formData.password !== formData.confirmPassword) {
//       toast.error('Passwords do not match');
//       return;
//     }

//     setLoading(true);

//     try {
//       await register({
//         name: formData.name,
//         email: formData.email,
//         password: formData.password
//       });
//       toast.success('Registration successful! Please verify your email.');
//       navigate('/login');
//     } catch (error) {
//       toast.error(error.message || 'Registration failed');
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
//           required
//         />
//       </div>
//       <div>
//         <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
//         <Input
//           id="password"
//           name="password"
//           type="password"
//           value={formData.password}
//           onChange={handleChange}
//           placeholder="••••••••"
//           required
//         />
//       </div>
//       <div>
//         <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">Confirm Password</label>
//         <Input
//           id="confirmPassword"
//           name="confirmPassword"
//           type="password"
//           value={formData.confirmPassword}
//           onChange={handleChange}
//           placeholder="••••••••"
//           required
//         />
//       </div>
//       <Button type="submit" className="w-full" disabled={loading}>
//         {loading ? 'Creating account...' : 'Sign up'}
//       </Button>
//     </form>
//   );
// };

// export default RegisterForm;