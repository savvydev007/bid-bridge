
import React from 'react';
import { useNavigate } from 'react-router-dom';

// Import the Index page which contains your landing page content
import Index from './Index';

const Home: React.FC = () => {
  const navigate = useNavigate();
  
  const handleSignIn = () => {
    navigate('/sign-in');
  };
  
  return <Index />;
};

export default Home;
