
import React from 'react';
import { Editor } from '@tiptap/react';
import FormattingButtons from './toolbar/FormattingButtons';
import LinkSection from './toolbar/LinkSection';
import ImageUploadSection from './toolbar/ImageUploadSection';

interface EditorToolbarProps {
  editor: Editor | null;
  showLinkDialog: boolean;
  setShowLinkDialog: (show: boolean) => void;
  linkUrl: string;
  setLinkUrl: (url: string) => void;
  handleAddLink: () => void;
  showImageDialog: boolean;
  setShowImageDialog: (show: boolean) => void;
  imageUrl: string;
  setImageUrl: (url: string) => void;
  handleAddImage: () => void;
  handleInsertTable: () => void;
}

const EditorToolbar: React.FC<EditorToolbarProps> = ({
  editor,
  showLinkDialog,
  setShowLinkDialog,
  linkUrl,
  setLinkUrl,
  handleAddLink,
  showImageDialog,
  setShowImageDialog,
  imageUrl,
  setImageUrl,
  handleAddImage,
  handleInsertTable
}) => {
  return (
    <div className="bg-gray-50 border-b border-gray-300 p-2 flex items-center justify-between">
      <div className="flex gap-1 flex-wrap">
        <FormattingButtons editor={editor} handleInsertTable={handleInsertTable} />
        
        {/* Link */}
        <LinkSection
          editor={editor}
          showLinkDialog={showLinkDialog}
          setShowLinkDialog={setShowLinkDialog}
          linkUrl={linkUrl}
          setLinkUrl={setLinkUrl}
          handleAddLink={handleAddLink}
        />
        
        {/* Image */}
        <ImageUploadSection
          editor={editor}
          showImageDialog={showImageDialog}
          setShowImageDialog={setShowImageDialog}
          imageUrl={imageUrl}
          setImageUrl={setImageUrl}
          handleAddImage={handleAddImage}
        />
      </div>
    </div>
  );
};

export default EditorToolbar;
