
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { LogIn, UserPlus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AuthenticationRequired: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Card className="shadow-sm border border-[#007bff]/20">
      <CardContent className="p-8 text-center">
        <div className="mb-6">
          <LogIn className="h-16 w-16 text-[#007bff] mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-[#004aad] mb-2">
            Sign In Required
          </h3>
          <p className="text-gray-600">
            Please sign in to your account to use SMARTMatch and analyze your documents against solicitation opportunities.
          </p>
        </div>
        
        <div className="flex gap-4 justify-center">
          <Button 
            onClick={() => navigate('/auth/signin')}
            className="bg-[#004aad] hover:bg-[#003a8d] text-white"
          >
            <LogIn className="h-4 w-4 mr-2" />
            Sign In
          </Button>
          
          <Button 
            onClick={() => navigate('/auth/signup')}
            variant="outline"
            className="border-[#007bff] text-[#007bff] hover:bg-[#007bff] hover:text-white"
          >
            <UserPlus className="h-4 w-4 mr-2" />
            Create Account
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default AuthenticationRequired;
