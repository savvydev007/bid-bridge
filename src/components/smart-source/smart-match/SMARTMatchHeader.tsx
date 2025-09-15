import React from 'react';
interface SMARTMatchHeaderProps {
  currentStep?: string;
}
const SMARTMatchHeader: React.FC<SMARTMatchHeaderProps> = () => {
  return <div className="mb-6">
      <h1 className="text-3xl font-bold tracking-tight text-[#004aad]">SMARTMatch</h1>
      <p className="mt-2 text-zinc-950 text-lg">Analyze how well your company matches with a solicitation document to determine if it's a good fit for your business. ****All uploads must be in PDF format.***</p>
    </div>;
};
export default SMARTMatchHeader;