import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ArrowLeft, Save, Download, Printer, Lock } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { templatesService } from '@/services/templates.service';
import { storageService } from '@/services/storage.service';
import { pdfService } from '@/services/pdf.service';
import { toast } from 'sonner';
import RichTextEditor from '@/components/editor/RichTextEditor';
import type { EditorDocument } from '@/types';

const Editor: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { settings } = useApp();
  const isUrdu = settings.language === 'ur';

  const [document, setDocument] = useState<EditorDocument>(() => {
    const templateId = searchParams.get('templateId');
    if (templateId) {
      const template = templatesService.getTemplateById(templateId);
      if (template) {
        return {
          id: crypto.randomUUID(),
          title: isUrdu ? template.titleUrdu : template.title,
          content: isUrdu ? template.contentUrdu : template.content,
          language: isUrdu ? 'ur' : 'en',
          createdAt: Date.now(),
          updatedAt: Date.now(),
        };
      }
    }
    
    const saved = storageService.getCurrentDocument();
    if (saved) {
      return saved;
    }

    return {
      id: crypto.randomUUID(),
      title: isUrdu ? 'بے نام دستاویز' : 'Untitled Document',
      content: '',
      language: isUrdu ? 'ur' : 'en',
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
  });

  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [showPDFDialog, setShowPDFDialog] = useState(false);
  const [pdfTopMargin, setPdfTopMargin] = useState(40);
  const [pdfOrientation, setPdfOrientation] = useState<'portrait' | 'landscape'>('portrait');

  useEffect(() => {
    const autoSave = setInterval(() => {
      storageService.saveCurrentDocument(document);
    }, 30000);

    return () => clearInterval(autoSave);
  }, [document]);

  const handleContentChange = (html: string) => {
    setDocument(prev => ({
      ...prev,
      content: html,
      updatedAt: Date.now(),
    }));
  };

  const handleTitleChange = (title: string) => {
    setDocument(prev => ({
      ...prev,
      title,
      updatedAt: Date.now(),
    }));
  };

  const handleSaveToVault = () => {
    setShowSaveDialog(true);
  };

  const confirmSaveToVault = () => {
    try {
      storageService.addVaultDocument({
        id: crypto.randomUUID(),
        title: document.title,
        content: document.content,
        createdAt: Date.now(),
        updatedAt: Date.now(),
        isEncrypted: false,
      });
      toast.success(isUrdu ? 'والٹ میں محفوظ ہو گیا' : 'Saved to vault successfully');
      setShowSaveDialog(false);
    } catch (error) {
      toast.error(isUrdu ? 'محفوظ کرنے میں ناکامی' : 'Failed to save');
    }
  };

  const handleDownloadPDF = async () => {
    try {
      const template = templatesService.getTemplateById(searchParams.get('templateId') || '');
      const stampText = template?.isStampRequired 
        ? `e-Stamp Paper ${template.stampValue || 'Rs. 50'}` 
        : undefined;

      await pdfService.generatePDF(
        document.content,
        `${document.title}.pdf`,
        {
          topMargin: pdfTopMargin,
          orientation: pdfOrientation,
          stampText,
        }
      );
      toast.success(isUrdu ? 'پی ڈی ایف ڈاؤن لوڈ ہو گیا' : 'PDF downloaded successfully');
      setShowPDFDialog(false);
    } catch (error) {
      toast.error(isUrdu ? 'پی ڈی ایف بنانے میں ناکامی' : 'Failed to generate PDF');
    }
  };

  const handlePrint = async () => {
    try {
      const template = templatesService.getTemplateById(searchParams.get('templateId') || '');
      const stampText = template?.isStampRequired 
        ? `e-Stamp Paper ${template.stampValue || 'Rs. 50'}` 
        : undefined;

      await pdfService.printDocument(document.content, {
        topMargin: pdfTopMargin,
        stampText,
      });
    } catch (error) {
      toast.error(isUrdu ? 'پرنٹ کرنے میں ناکامی' : 'Failed to print');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex-1">
              <Input
                value={document.title}
                onChange={(e) => handleTitleChange(e.target.value)}
                className={`text-lg font-semibold border-none shadow-none focus-visible:ring-0 ${
                  isUrdu ? 'font-urdu text-right' : ''
                }`}
                placeholder={isUrdu ? 'دستاویز کا عنوان' : 'Document title'}
              />
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={handleSaveToVault}>
                <Lock className="h-4 w-4 mr-2" />
                {isUrdu ? 'والٹ میں محفوظ کریں' : 'Save to Vault'}
              </Button>
              <Button variant="outline" size="sm" onClick={() => setShowPDFDialog(true)}>
                <Download className="h-4 w-4 mr-2" />
                {isUrdu ? 'پی ڈی ایف' : 'PDF'}
              </Button>
              <Button variant="outline" size="sm" onClick={handlePrint}>
                <Printer className="h-4 w-4 mr-2" />
                {isUrdu ? 'پرنٹ' : 'Print'}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        <RichTextEditor
          content={document.content}
          onChange={handleContentChange}
          placeholder={isUrdu ? 'یہاں لکھنا شروع کریں...' : 'Start typing here...'}
        />
      </main>

      <Dialog open={showSaveDialog} onOpenChange={setShowSaveDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className={isUrdu ? 'font-urdu text-right' : ''}>
              {isUrdu ? 'والٹ میں محفوظ کریں' : 'Save to Vault'}
            </DialogTitle>
            <DialogDescription className={isUrdu ? 'font-urdu text-right' : ''}>
              {isUrdu 
                ? 'یہ دستاویز آپ کے محفوظ والٹ میں محفوظ ہو جائے گی۔' 
                : 'This document will be saved to your private vault.'}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowSaveDialog(false)}>
              {isUrdu ? 'منسوخ' : 'Cancel'}
            </Button>
            <Button onClick={confirmSaveToVault}>
              <Save className="h-4 w-4 mr-2" />
              {isUrdu ? 'محفوظ کریں' : 'Save'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showPDFDialog} onOpenChange={setShowPDFDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className={isUrdu ? 'font-urdu text-right' : ''}>
              {isUrdu ? 'پی ڈی ایف ترتیبات' : 'PDF Settings'}
            </DialogTitle>
            <DialogDescription className={isUrdu ? 'font-urdu text-right' : ''}>
              {isUrdu 
                ? 'پی ڈی ایف کی ترتیبات منتخب کریں' 
                : 'Configure PDF export settings'}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label className={isUrdu ? 'font-urdu' : ''}>
                {isUrdu ? 'اوپر کا مارجن (ملی میٹر)' : 'Top Margin (mm)'}
              </Label>
              <Input
                type="number"
                value={pdfTopMargin}
                onChange={(e) => setPdfTopMargin(Number(e.target.value))}
                min={0}
                max={100}
              />
            </div>
            <div>
              <Label className={isUrdu ? 'font-urdu' : ''}>
                {isUrdu ? 'سمت' : 'Orientation'}
              </Label>
              <Select value={pdfOrientation} onValueChange={(v: any) => setPdfOrientation(v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="portrait">
                    {isUrdu ? 'عمودی' : 'Portrait'}
                  </SelectItem>
                  <SelectItem value="landscape">
                    {isUrdu ? 'افقی' : 'Landscape'}
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowPDFDialog(false)}>
              {isUrdu ? 'منسوخ' : 'Cancel'}
            </Button>
            <Button onClick={handleDownloadPDF}>
              <Download className="h-4 w-4 mr-2" />
              {isUrdu ? 'ڈاؤن لوڈ' : 'Download'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Editor;
