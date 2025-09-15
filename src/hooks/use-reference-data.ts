
import { useState } from 'react';

export const useReferenceData = () => {
  const [industries] = useState([
    { id: 1, name: 'Information Technology' },
    { id: 2, name: 'Professional Services' },
    { id: 3, name: 'Construction' },
    { id: 4, name: 'Healthcare' },
    { id: 5, name: 'Manufacturing' },
    { id: 6, name: 'Education' },
    { id: 7, name: 'Defense' },
    { id: 8, name: 'Transportation' },
    { id: 9, name: 'Agriculture' },
    { id: 10, name: 'Energy' }
  ]);
  
  const [businessTypes] = useState([
    { id: 1, name: 'Sole Proprietorship' },
    { id: 2, name: 'Partnership' },
    { id: 3, name: 'Limited Liability Company (LLC)' },
    { id: 4, name: 'C Corporation' },
    { id: 5, name: 'S Corporation' },
    { id: 6, name: 'Nonprofit' },
    { id: 7, name: 'Joint Venture' }
  ]);

  return {
    industries,
    businessTypes
  };
};
