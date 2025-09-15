
import React from "react";
import { SmartSectionProps } from "@/types/smart-summary";

const Section5EligibilityQualification: React.FC<SmartSectionProps> = ({ sectionData }) => {
  if (!sectionData) {
    return (
      <div className="space-y-3">
        <h2 className="text-xl font-bold">Eligibility & Qualification Requirements</h2>
        <p className="text-gray-700">⚠️ OpenAI analysis failed for this section.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <h2 className="text-xl font-bold">Eligibility & Qualification Requirements</h2>
      <p className="text-gray-700">{sectionData.summary || "⚠️ OpenAI analysis failed for this section."}</p>
      {sectionData.keywords?.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold mt-2">Keywords</h3>
          <ul className="list-disc list-inside text-sm text-gray-600">
            {sectionData.keywords.map((kw, i) => (
              <li key={i}>{kw}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Section5EligibilityQualification;
