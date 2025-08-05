import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-800 mb-6">
            Welcome to Legacy Family
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Create, share, and preserve your family memories for generations to come.
          </p>
          <div className="flex gap-4 justify-center">
            <Link to="/login">
              <Button size="lg">Get Started</Button>
            </Link>
            <Link to="/register">
              <Button variant="outline" size="lg">Sign Up</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;