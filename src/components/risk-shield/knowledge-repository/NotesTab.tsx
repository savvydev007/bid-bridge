
import React, { useMemo } from 'react';
import { TabsContent } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, FileText, BookOpen, Lightbulb } from 'lucide-react';

interface NotesTabProps {
  searchQuery: string;
}

const NotesTab: React.FC<NotesTabProps> = ({ searchQuery }) => {
  const notes = [
    {
      id: 1,
      title: "Federal Acquisition Regulation (FAR) Quick Reference",
      preview: "Key FAR clauses that frequently appear in government contracts...",
      type: "Reference",
      icon: BookOpen,
      lastModified: "2 days ago"
    },
    {
      id: 2,
      title: "Winning Proposal Strategies",
      preview: "Best practices learned from successful government contract wins...",
      type: "Strategy",
      icon: Lightbulb,
      lastModified: "1 week ago"
    },
    {
      id: 3,
      title: "Common RFP Red Flags",
      preview: "Warning signs to watch for when evaluating new opportunities...",
      type: "Tips",
      icon: FileText,
      lastModified: "3 days ago"
    }
  ];

  const filteredNotes = useMemo(() => {
    if (!searchQuery.trim()) return notes;
    
    const query = searchQuery.toLowerCase();
    return notes.filter(note => 
      note.title.toLowerCase().includes(query) ||
      note.preview.toLowerCase().includes(query) ||
      note.type.toLowerCase().includes(query)
    );
  }, [notes, searchQuery]);

  return (
    <TabsContent value="notes" className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-[#004aad]">Knowledge Notes</h3>
        <Button className="bg-[#004aad] hover:bg-[#003a8c]">
          <Plus className="h-4 w-4 mr-2" />
          Add Note
        </Button>
      </div>
      
      {filteredNotes.length === 0 ? (
        <div className="text-center py-12">
          <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
          {searchQuery.trim() ? (
            <>
              <p className="text-gray-500 text-lg">No notes found matching "{searchQuery}"</p>
              <p className="text-gray-400 text-sm mt-2">Try adjusting your search terms</p>
            </>
          ) : (
            <>
              <p className="text-gray-500 text-lg">No notes available</p>
              <p className="text-gray-400 text-sm mt-2">Create your first knowledge note</p>
            </>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredNotes.map((note) => (
            <Card key={note.id} className="hover:shadow-md transition-shadow cursor-pointer">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2 mb-2">
                  <note.icon className="h-5 w-5 text-[#004aad]" />
                  <CardTitle className="text-lg">{note.title}</CardTitle>
                </div>
                <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full w-fit">
                  {note.type}
                </span>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-3">{note.preview}</p>
                <p className="text-xs text-gray-400">Last modified: {note.lastModified}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </TabsContent>
  );
};

export default NotesTab;
