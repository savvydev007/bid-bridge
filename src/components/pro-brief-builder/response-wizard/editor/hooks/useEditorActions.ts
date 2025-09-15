
import { useCallback, useState } from 'react';
import { Editor } from '@tiptap/react';

export const useEditorActions = (editor: Editor | null) => {
  const [showLinkDialog, setShowLinkDialog] = useState(false);
  const [linkUrl, setLinkUrl] = useState('');
  const [showImageDialog, setShowImageDialog] = useState(false);
  const [imageUrl, setImageUrl] = useState('');

  const handleAddLink = useCallback(() => {
    if (!editor) return;
    
    if (linkUrl) {
      editor.chain().focus().setLink({ href: linkUrl }).run();
      setLinkUrl('');
      setShowLinkDialog(false);
    }
  }, [editor, linkUrl]);

  const handleAddImage = useCallback(() => {
    if (!editor || !imageUrl) return;
    
    editor.chain().focus().setImage({ src: imageUrl }).run();
    setImageUrl('');
    setShowImageDialog(false);
  }, [editor, imageUrl]);

  const handleInsertTable = useCallback(() => {
    if (!editor) return;
    
    editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run();
  }, [editor]);

  return {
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
  };
};
