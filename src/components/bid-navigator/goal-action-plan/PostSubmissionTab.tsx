
import React from 'react';
import { PostSubmissionItem } from './types';

interface PostSubmissionTabProps {
  postSubmission: PostSubmissionItem[];
}

const PostSubmissionTab: React.FC<PostSubmissionTabProps> = ({ postSubmission }) => {
  return (
    <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
      <div className="flex justify-between items-center mb-4 border-b pb-2">
        <h3 className="font-medium text-[#004aad]">Post-Submission Process</h3>
        <div className="text-xs text-gray-500 bg-blue-50 px-2 py-1 rounded-full">
          {postSubmission.length} Phases
        </div>
      </div>
      
      <div className="space-y-4">
        {postSubmission.map((item) => (
          <div key={item.id} className="border border-gray-200 rounded-lg overflow-hidden">
            <div className="bg-[#004aad] text-white px-4 py-2 font-medium">
              {item.stage || item.phase || `Phase ${item.id}`}
            </div>
            <div className="p-4 space-y-3">
              <div>
                <h4 className="text-sm font-medium text-gray-700">Description</h4>
                <p className="text-gray-600">{item.description || item.details || 'No description provided'}</p>
              </div>
              
              <div>
                <h4 className="text-sm font-medium text-gray-700">Timeline</h4>
                <p className="text-gray-600">{item.timeline || 'Timeline not specified'}</p>
              </div>
              
              <div className="flex items-center justify-end mt-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-[#007bff]">
                  Post-Award Phase
                </span>
              </div>
            </div>
          </div>
        ))}
        
        {postSubmission.length === 0 && (
          <div className="text-center py-6 text-gray-500">
            No post-submission information available.
          </div>
        )}
      </div>
    </div>
  );
};

export default PostSubmissionTab;
