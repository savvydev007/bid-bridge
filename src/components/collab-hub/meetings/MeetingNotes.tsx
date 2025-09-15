
import React, { useState } from 'react';
import { Save } from 'lucide-react';

const MeetingNotes: React.FC = () => {
  const [notes, setNotes] = useState<string>('');

  return (
    <div className="flex flex-col h-full">
      <div className="p-3 border-b">
        <h3 className="font-medium">Meeting Notes</h3>
      </div>
      
      <div className="flex-1 p-3">
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Take notes during your meeting..."
          className="w-full h-full resize-none border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-[#007bff] focus:border-transparent"
        />
      </div>
      
      <div className="p-3 border-t">
        <button className="w-full bg-[#007bff] text-white py-2 rounded-md hover:bg-[#007bff]/90 flex items-center justify-center gap-2">
          <Save className="h-4 w-4" />
          Save Notes
        </button>
      </div>
    </div>
  );
};

export default MeetingNotes;
