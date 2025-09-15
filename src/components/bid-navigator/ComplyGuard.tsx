
import React, { useState } from 'react';
import { Lock, Search, Info, ExternalLink, CheckSquare, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

interface Regulation {
  id: string;
  code: string;
  title: string;
  description: string;
  explanation: string;
  isCompliant: boolean;
}

const ComplyGuard: React.FC = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [hasScanned, setHasScanned] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [regulations, setRegulations] = useState<Regulation[]>([
    {
      id: '1',
      code: 'FAR 52.219-14',
      title: 'Limitations on Subcontracting',
      description: 'For service contracts, the prime contractor is required to perform at least 50% of the contract cost with its own employees.',
      explanation: 'Your proposal must confirm that your company will perform at least 50% of the contract with your own employees.',
      isCompliant: false
    },
    {
      id: '2',
      code: 'FAR 52.204-7',
      title: 'System for Award Management',
      description: 'Contractors must be registered in the System for Award Management (SAM) database.',
      explanation: 'Ensure your SAM registration is active and all information is current before bid submission.',
      isCompliant: true
    },
    {
      id: '3',
      code: 'DFARS 252.204-7012',
      title: 'Safeguarding Covered Defense Information',
      description: 'Contractors must provide adequate security for covered defense information.',
      explanation: 'Your proposal should address how you will implement NIST SP 800-171 security requirements.',
      isCompliant: false
    },
    {
      id: '4',
      code: 'FAR 52.225-1',
      title: 'Buy American Act Supplies',
      description: 'Provides preference for domestic end products for supplies acquired for use in the United States.',
      explanation: 'Your proposal should confirm all products are manufactured in the US or qualifying countries.',
      isCompliant: true
    }
  ]);
  
  const handleScanForRegulations = async () => {
    setIsScanning(true);
    
    // Simulate scanning process
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setIsScanning(false);
    setHasScanned(true);
    toast.success('Compliance scan complete');
  };
  
  const toggleCompliance = (id: string) => {
    setRegulations(regs => 
      regs.map(reg => 
        reg.id === id ? { ...reg, isCompliant: !reg.isCompliant } : reg
      )
    );
  };
  
  const filteredRegulations = searchQuery 
    ? regulations.filter(reg => 
        reg.code.toLowerCase().includes(searchQuery.toLowerCase()) || 
        reg.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        reg.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : regulations;
  
  const getComplianceStatus = () => {
    const compliantCount = regulations.filter(reg => reg.isCompliant).length;
    return `${compliantCount}/${regulations.length} Requirements Met`;
  };
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>ComplyGuard</CardTitle>
        <CardDescription>
          Extract and explain FAR/DFAR regulations relevant to your bid
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {!hasScanned ? (
            <div className="bg-blue-50/50 p-6 rounded-lg border border-[#007bff]/20 text-center">
              <Lock className="h-16 w-16 text-[#007bff] mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">Scan for Compliance Requirements</h3>
              <p className="text-sm text-gray-600 mb-6">
                ComplyGuard will analyze your RFP documents to identify FAR/DFAR regulations and compliance requirements.
              </p>
              
              <Button 
                onClick={handleScanForRegulations}
                disabled={isScanning}
                className="w-full max-w-xs bg-[#007bff] hover:bg-[#0056b3] text-white flex items-center justify-center gap-2"
              >
                {isScanning ? (
                  <><RefreshCw className="h-4 w-4 animate-spin" /> Scanning...</>
                ) : (
                  <>Scan Documents</>
                )}
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-medium">Compliance Requirements</h3>
                  <p className="text-sm text-gray-500">{getComplianceStatus()}</p>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={handleScanForRegulations}
                  className="flex items-center gap-1"
                >
                  <RefreshCw className="h-3 w-3" />
                  Rescan
                </Button>
              </div>
              
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search regulations..."
                  className="pl-9"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              
              <div className="space-y-4 mt-4">
                {filteredRegulations.length > 0 ? (
                  filteredRegulations.map((regulation) => (
                    <div 
                      key={regulation.id}
                      className={`p-4 rounded-lg border ${
                        regulation.isCompliant 
                          ? 'border-green-200 bg-green-50/50' 
                          : 'border-yellow-200 bg-yellow-50/50'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{regulation.code}</span>
                            <span className="text-gray-600">•</span>
                            <span>{regulation.title}</span>
                          </div>
                          <p className="text-sm text-gray-600 mt-1">{regulation.description}</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          className={`${
                            regulation.isCompliant 
                              ? 'text-green-600 hover:text-green-700 hover:bg-green-100'
                              : 'text-yellow-600 hover:text-yellow-700 hover:bg-yellow-100'
                          }`}
                          onClick={() => toggleCompliance(regulation.id)}
                        >
                          <CheckSquare className={`h-4 w-4 ${regulation.isCompliant ? 'fill-green-600' : ''}`} />
                        </Button>
                      </div>
                      
                      <div className="mt-3 pl-3 border-l-2 border-blue-400">
                        <div className="flex items-start gap-2">
                          <Info className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-sm text-gray-700">{regulation.explanation}</p>
                            <a 
                              href={`https://www.acquisition.gov/far/${regulation.code.toLowerCase().replace('far ', '')}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs text-blue-500 flex items-center gap-1 mt-1 hover:underline"
                            >
                              View full regulation
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-500">No regulations found matching "{searchQuery}"</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default ComplyGuard;
