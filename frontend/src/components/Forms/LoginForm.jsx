// // filepath: d:\LegacyApp\forntend\src\components\forms\LoginForm.jsx
// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useAuth } from '../../context/AuthContext';
// import { Button } from './ui/button';
// import { Input } from './ui/input';
// import toast from 'react-hot-toast';

// const LoginForm = () => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [loading, setLoading] = useState(false);
//   const { login } = useAuth();
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     if (!email || !password) {
//       toast.error('Please enter both email and password');
//       return;
//     }

//     setLoading(true);

//     try {
//       await login({ email, password });
//       toast.success('Login successful!');
//       navigate('/dashboard');
//     } catch (error) {
//       toast.error(error.message || 'Login failed');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <form className="space-y-4" onSubmit={handleSubmit}>
//       <div>
//         <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
//         <Input
//           id="email"
//           type="email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           placeholder="you@example.com"
//           required
//         />
//       </div>
//       <div>
//         <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
//         <Input
//           id="password"
//           type="password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           placeholder="••••••••"
//           required
//         />
//       </div>
//       <Button type="submit" className="w-full" disabled={loading}>
//         {loading ? 'Signing in...' : 'Sign in'}
//       </Button>
//     </form>
//   );
// };

// export default LoginForm;