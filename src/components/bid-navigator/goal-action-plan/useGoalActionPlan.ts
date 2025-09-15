import { useState, useEffect, useCallback } from 'react';
import { useBidNavigator } from '@/contexts/bid-navigator';
import { KnowledgeBankDocument, BidProject } from '@/contexts/bid-navigator/types';
import { toast } from 'sonner';
import { saveAs } from 'file-saver';
import { generateGAP } from './utils/gapGenerationProcess';
import { supabase } from '@/integrations/supabase/client';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';

export const useGoalActionPlan = () => {
  const { knowledgeBankDocuments, selectedProjectId, bidProjects } = useBidNavigator();
  const [mainDocument, setMainDocument] = useState<KnowledgeBankDocument | null>(null);
  const [analyzedData, setAnalyzedData] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGenerated, setIsGenerated] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [analysisAttempted, setAnalysisAttempted] = useState(false);
  const [selectedBidProject, setSelectedBidProject] = useState<BidProject | null>(null);

  // Find the main document when documents or selected project changes
  useEffect(() => {
    if (knowledgeBankDocuments.length > 0 && selectedProjectId) {
      // Filter documents for the selected project
      const projectDocuments = knowledgeBankDocuments.filter(
        doc => doc.bid_project_id === selectedProjectId
      );
      
      if (projectDocuments.length > 0) {
        // First try to find documents explicitly marked as main
        const mainDoc = projectDocuments.find(doc => doc.is_main_document === true);
        
        if (mainDoc) {
          setMainDocument(mainDoc);
          return;
        }
        
        // If no document is marked as main, look for RFP/RFQ documents
        const rfpDoc = projectDocuments.find(
          doc => doc.document_type === 'RFP' || doc.document_type === 'RFQ'
        );
        
        if (rfpDoc) {
          setMainDocument(rfpDoc);
          return;
        }
        
        // If no RFP/RFQ document, use the first one available
        setMainDocument(projectDocuments[0]);
      } else {
        setMainDocument(null);
      }
    } else {
      setMainDocument(null);
    }
  }, [knowledgeBankDocuments, selectedProjectId]);

  // Find the selected project when the selected project ID changes
  useEffect(() => {
    if (selectedProjectId && bidProjects.length > 0) {
      const project = bidProjects.find(p => p.id === selectedProjectId);
      if (project) {
        setSelectedBidProject(project);
      } else {
        setSelectedBidProject(null);
      }
    } else {
      setSelectedBidProject(null);
    }
  }, [selectedProjectId, bidProjects]);

  // Check if there's an existing GAP for the selected project
  useEffect(() => {
    const checkExistingGAP = async () => {
      if (selectedProjectId) {
        try {
          const { data, error } = await supabase
            .from('goal_action_plans')
            .select('*')
            .eq('bid_project_id', selectedProjectId)
            .eq('status', 'completed')
            .order('created_at', { ascending: false })
            .limit(1);
            
          if (error) {
            console.error('Error checking existing GAP:', error);
            return;
          }
          
          if (data && data.length > 0) {
            // We found an existing GAP, set it as the analyzed data
            setAnalyzedData(data[0].generated_data);
            setIsGenerated(true);
            toast.info('Loaded existing Goal Action Plan', {
              description: 'This project already has a generated GAP'
            });
          } else {
            // No existing GAP for this project
            setAnalyzedData(null);
            setIsGenerated(false);
          }
        } catch (error) {
          console.error('Error checking for existing GAP:', error);
        }
      }
    };
    
    checkExistingGAP();
  }, [selectedProjectId]);

  // Function to handle GAP generation
  const handleGenerateGAP = useCallback(async () => {
    if (!selectedProjectId) {
      toast.error('No project selected', {
        description: 'Please select a project from the Bid Projects Log first'
      });
      return;
    }
    
    if (!selectedBidProject) {
      toast.error('Project not found', {
        description: 'The selected project could not be found'
      });
      return;
    }
    
    setIsGenerating(true);
    setIsGenerated(false);
    setGenerationProgress(5);
    setAnalysisAttempted(true);

    try {
      // Check if we have documents for this project
      const projectDocuments = knowledgeBankDocuments.filter(
        doc => doc.bid_project_id === selectedProjectId
      );
      
      let documentToAnalyze = null;
      
      // If we have documents, find the best one to analyze
      if (projectDocuments.length > 0) {
        documentToAnalyze = mainDocument || 
          projectDocuments.find(doc => doc.is_main_document) || 
          projectDocuments.find(doc => doc.document_type === 'RFP' || doc.document_type === 'RFQ') || 
          projectDocuments[0];
      }
      
      // If no documents found, we need to create a placeholder document
      if (!documentToAnalyze) {
        // console.log('No documents found for project, creating placeholder document');
        
        // Create a placeholder document for this project
        const placeholderContent = `
          Project Title: ${selectedBidProject.title || 'Untitled Project'}
          Agency: ${selectedBidProject.agency || 'Unknown Agency'}
          RFP Number: ${selectedBidProject.rfp_number || 'N/A'}
          Deadline: ${selectedBidProject.deadline ? new Date(selectedBidProject.deadline).toLocaleDateString() : 'No deadline specified'}
          Description: ${selectedBidProject.description || 'No description available'}
        `;
        
        const temporaryFileUrl = `https://placeholder-${Date.now()}.txt`;
        
        const { data: newDoc, error: docError } = await supabase
          .from('knowledge_bank_documents')
          .insert({
            bid_project_id: selectedProjectId,
            user_id: '00000000-0000-0000-0000-000000000000', // Demo user ID
            file_name: `${selectedBidProject.title || 'Project'} - Placeholder.txt`,
            file_type: 'text/plain',
            document_type: 'RFP',
            is_main_document: true,
            content: placeholderContent,
            file_size: placeholderContent.length,
            file_url: temporaryFileUrl, // Add a placeholder URL to satisfy the not-null constraint
            document_label: 'main_solicitation'
          })
          .select('*')
          .single();
          
        if (docError) {
          console.error('Error creating placeholder document:', docError);
          throw new Error('Failed to create placeholder document for analysis');
        }
        
        documentToAnalyze = newDoc;
        toast.info('Created document for analysis', {
          description: 'A placeholder document was created based on project details'
        });
      }
      
      // Now we should have a document to analyze
      if (!documentToAnalyze) {
        throw new Error('No document available for analysis');
      }
      
      // console.log('Document selected for analysis:', documentToAnalyze.id);
      
      // Use the generateGAP function with the selected document
      await generateGAP(
        selectedProjectId,
        documentToAnalyze.id,
        setGenerationProgress
      );
      
      // Now fetch the generated GAP from the database
      const { data: gapData, error: gapError } = await supabase
        .from('goal_action_plans')
        .select('*')
        .eq('bid_project_id', selectedProjectId)
        .order('created_at', { ascending: false })
        .limit(1);
        
      if (gapError) {
        throw new Error('Failed to retrieve generated GAP: ' + gapError.message);
      }
      
      if (!gapData || gapData.length === 0) {
        throw new Error('No GAP data found after generation');
      }
      
      setAnalyzedData(gapData[0].generated_data);
      setIsGenerated(true);
      setGenerationProgress(100);
      toast.success('Goal Action Plan generated successfully!');
    } catch (error) {
      console.error('GAP Generation Error:', error);
      toast.error('Failed to generate Goal Action Plan', {
        description: error instanceof Error ? error.message : 'Please try again or check your OpenAI API key.'
      });
      setIsGenerated(false);
    } finally {
      setIsGenerating(false);
    }
  }, [mainDocument, selectedBidProject, selectedProjectId, knowledgeBankDocuments]);

  // Function to handle refreshing specific sections
  const handleRefreshSection = async (sectionId: string) => {
    if (!selectedProjectId && !selectedBidProject) {
      toast.error('No project selected', {
        description: 'Please select a project from the Bid Projects Log first'
      });
      return;
    }
    
    toast.info(`Refreshing section ${sectionId}...`);
    
    // This is where we would call a specific edge function for this section
    // For now, we'll just display a toast
    toast.success(`Section ${sectionId} will be refreshed in a future update`);
  };

  // Function to create a downloadable GAP report
  const generateDownloadContent = (data: any) => {
    if (!data) return 'No data available';
    
    const project = selectedBidProject?.title || 'Untitled Project';
    const agency = selectedBidProject?.agency || 'Unknown Agency';
    const date = new Date().toLocaleDateString();
    
    let content = `GOAL ACTION PLAN REPORT\n`;
    content += `==========================================\n\n`;
    content += `Project: ${project}\n`;
    content += `Agency: ${agency}\n`;
    content += `Generated: ${date}\n\n`;
    content += `==========================================\n\n`;
    
    // Add sections
    for (let i = 1; i <= 16; i++) {
      let sectionTitle = '';
      let sectionContent = '';
      
      switch (i) {
        case 1:
          sectionTitle = "Solicitation Details";
          sectionContent = data.basicInfo?.title 
            ? `This ${data.basicInfo?.agency || 'agency'} solicitation (${data.basicInfo?.rfpNumber || 'No RFP number'}) requires a response by ${data.basicInfo?.deadline || 'the specified deadline'}.`
            : "Review all documents carefully to ensure compliance with submission requirements.";
          break;
        case 2:
          sectionTitle = "Solicitation Overview";
          sectionContent = data.insightSummary || "Review the solicitation to understand the scope, requirements, and evaluation criteria.";
          break;
        // Add other sections similar to above
        default:
          sectionTitle = `Section ${i}`;
          sectionContent = "Review the section in the solicitation document for complete details.";
      }
      
      content += `SECTION ${i}: ${sectionTitle}\n`;
      content += `------------------------------------------\n`;
      content += `${sectionContent}\n\n`;
    }
    
    // Add next steps
    content += `RECOMMENDED NEXT STEPS:\n`;
    content += `------------------------------------------\n`;
    if (data.nextSteps && data.nextSteps.length > 0) {
      data.nextSteps.forEach((step: string, index: number) => {
        content += `${index + 1}. ${step}\n`;
      });
    } else {
      content += "1. Create a proposal response schedule\n";
      content += "2. Assign team roles and responsibilities\n";
      content += "3. Begin drafting response approach\n";
    }
    
    content += `\n==========================================\n`;
    content += `This report is AI-generated based on available document content and should be\n`;
    content += `reviewed for accuracy. The information provided is meant to guide your bid\n`;
    content += `response strategy but should not replace thorough document review and professional judgment.\n`;
    
    return content;
  };

  // Helper to generate and download PDF in browser
  async function exportAsPDF(content: string, filename = 'goal_action_plan.pdf') {
    const pdfDoc = await PDFDocument.create();
    let page = pdfDoc.addPage();
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const fontSize = 12;
    const { width, height } = page.getSize();

    // Split content into lines that fit the page width
    const maxLineWidth = width - 80;
    const lines: string[] = [];
    content.split(/\r?\n/).forEach(line => {
      let remaining = line;
      while (font.widthOfTextAtSize(remaining, fontSize) > maxLineWidth) {
        // Find a break point
        let i = Math.floor(maxLineWidth / font.widthOfTextAtSize('a', fontSize));
        while (i > 0 && font.widthOfTextAtSize(remaining.slice(0, i), fontSize) > maxLineWidth) i--;
        lines.push(remaining.slice(0, i));
        remaining = remaining.slice(i);
      }
      lines.push(remaining);
    });

    // Draw lines on the PDF
    let y = page.getSize().height - 40;
    for (const line of lines) {
      if (y < 40) {
        page = pdfDoc.addPage();
        y = page.getSize().height - 40;
      }
      page.drawText(line, {
        x: 40,
        y,
        size: fontSize,
        font,
        color: rgb(0, 0, 0),
      });
      y -= fontSize + 4;
    }

    const pdfBytes = await pdfDoc.save();
    const blob = new Blob([pdfBytes], { type: 'application/pdf' });
    saveAs(blob, filename);
  }

  const handleDownload = async () => {
    if (!analyzedData) {
      toast.error('No data available to download');
      return;
    }
    // Generate content for download
    const content = generateDownloadContent(analyzedData);
    // Export as PDF
    await exportAsPDF(content, 'goal_action_plan.pdf');
    toast.success('Goal Action Plan PDF downloaded');
  };

  const clearSelectedProject = () => {
    setSelectedBidProject(null);
  };

  return {
    isGenerating,
    isGenerated,
    generationProgress,
    handleGenerateGAP,
    handleDownload,
    analyzedData,
    mainDocument,
    analysisAttempted,
    handleRefreshSection,
    setMainDocument,
    selectedBidProject,
    clearSelectedProject
  };
};
