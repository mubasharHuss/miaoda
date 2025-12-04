import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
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
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { ArrowLeft, Lock, Unlock, FileText, Trash2, Edit, Eye } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { storageService } from '@/services/storage.service';
import { encryptionService } from '@/services/encryption.service';
import { toast } from 'sonner';
import type { VaultDocument } from '@/types';

const Vault: React.FC = () => {
  const navigate = useNavigate();
  const { settings, isVaultUnlocked, unlockVault, lockVault } = useApp();
  const isUrdu = settings.language === 'ur';

  const [pin, setPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [showPinSetup, setShowPinSetup] = useState(false);
  const [documents, setDocuments] = useState<VaultDocument[]>([]);
  const [selectedDoc, setSelectedDoc] = useState<VaultDocument | null>(null);
  const [showViewDialog, setShowViewDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showRenameDialog, setShowRenameDialog] = useState(false);
  const [newTitle, setNewTitle] = useState('');

  useEffect(() => {
    if (isVaultUnlocked) {
      loadDocuments();
    }
  }, [isVaultUnlocked]);

  useEffect(() => {
    const savedPin = storageService.getVaultPin();
    if (!savedPin) {
      setShowPinSetup(true);
    }
  }, []);

  const loadDocuments = () => {
    const docs = storageService.getVaultDocuments();
    setDocuments(docs);
  };

  const handleSetupPin = async () => {
    if (newPin.length < 4) {
      toast.error(isUrdu ? 'پن کم از کم 4 ہندسوں کا ہونا چاہیے' : 'PIN must be at least 4 digits');
      return;
    }
    if (newPin !== confirmPin) {
      toast.error(isUrdu ? 'پن مماثل نہیں ہیں' : 'PINs do not match');
      return;
    }

    try {
      const pinHash = await encryptionService.hashPin(newPin);
      storageService.saveVaultPin(pinHash);
      setShowPinSetup(false);
      toast.success(isUrdu ? 'پن سیٹ ہو گیا' : 'PIN set successfully');
    } catch (error) {
      toast.error(isUrdu ? 'پن سیٹ کرنے میں ناکامی' : 'Failed to set PIN');
    }
  };

  const handleUnlock = async () => {
    const savedPin = storageService.getVaultPin();
    if (!savedPin) {
      setShowPinSetup(true);
      return;
    }

    try {
      const isValid = await encryptionService.verifyPin(pin, savedPin);
      if (isValid) {
        unlockVault();
        setPin('');
        toast.success(isUrdu ? 'والٹ کھل گیا' : 'Vault unlocked');
      } else {
        toast.error(isUrdu ? 'غلط پن' : 'Incorrect PIN');
      }
    } catch (error) {
      toast.error(isUrdu ? 'تصدیق میں ناکامی' : 'Verification failed');
    }
  };

  const handleLock = () => {
    lockVault();
    setPin('');
    toast.success(isUrdu ? 'والٹ بند ہو گیا' : 'Vault locked');
  };

  const handleViewDocument = (doc: VaultDocument) => {
    setSelectedDoc(doc);
    setShowViewDialog(true);
  };

  const handleDeleteDocument = (doc: VaultDocument) => {
    setSelectedDoc(doc);
    setShowDeleteDialog(true);
  };

  const confirmDelete = () => {
    if (selectedDoc) {
      storageService.deleteVaultDocument(selectedDoc.id);
      loadDocuments();
      setShowDeleteDialog(false);
      setSelectedDoc(null);
      toast.success(isUrdu ? 'حذف ہو گیا' : 'Document deleted');
    }
  };

  const handleRenameDocument = (doc: VaultDocument) => {
    setSelectedDoc(doc);
    setNewTitle(doc.title);
    setShowRenameDialog(true);
  };

  const confirmRename = () => {
    if (selectedDoc && newTitle.trim()) {
      storageService.updateVaultDocument(selectedDoc.id, { title: newTitle });
      loadDocuments();
      setShowRenameDialog(false);
      setSelectedDoc(null);
      toast.success(isUrdu ? 'نام تبدیل ہو گیا' : 'Document renamed');
    }
  };

  if (!isVaultUnlocked) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
              <Lock className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className={isUrdu ? 'font-urdu' : ''}>
              {isUrdu ? 'محفوظ والٹ' : 'Private Vault'}
            </CardTitle>
            <CardDescription className={isUrdu ? 'font-urdu' : ''}>
              {isUrdu 
                ? 'اپنے دستاویزات تک رسائی کے لیے پن درج کریں' 
                : 'Enter your PIN to access your documents'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <Label htmlFor="pin" className={isUrdu ? 'font-urdu' : ''}>
                  {isUrdu ? 'پن' : 'PIN'}
                </Label>
                <Input
                  id="pin"
                  type="password"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleUnlock()}
                  placeholder={isUrdu ? 'پن درج کریں' : 'Enter PIN'}
                  className={isUrdu ? 'font-urdu text-right' : ''}
                />
              </div>
              <Button onClick={handleUnlock} className="w-full">
                <Unlock className="h-4 w-4 mr-2" />
                {isUrdu ? 'کھولیں' : 'Unlock'}
              </Button>
              <Button variant="outline" onClick={() => navigate('/')} className="w-full">
                <ArrowLeft className="h-4 w-4 mr-2" />
                {isUrdu ? 'واپس' : 'Back'}
              </Button>
            </div>
          </CardContent>
        </Card>

        <Dialog open={showPinSetup} onOpenChange={setShowPinSetup}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className={isUrdu ? 'font-urdu text-right' : ''}>
                {isUrdu ? 'پن سیٹ کریں' : 'Set Up PIN'}
              </DialogTitle>
              <DialogDescription className={isUrdu ? 'font-urdu text-right' : ''}>
                {isUrdu 
                  ? 'اپنے والٹ کے لیے ایک محفوظ پن بنائیں' 
                  : 'Create a secure PIN for your vault'}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label className={isUrdu ? 'font-urdu' : ''}>
                  {isUrdu ? 'نیا پن' : 'New PIN'}
                </Label>
                <Input
                  type="password"
                  value={newPin}
                  onChange={(e) => setNewPin(e.target.value)}
                  placeholder={isUrdu ? 'کم از کم 4 ہندسے' : 'At least 4 digits'}
                />
              </div>
              <div>
                <Label className={isUrdu ? 'font-urdu' : ''}>
                  {isUrdu ? 'پن کی تصدیق' : 'Confirm PIN'}
                </Label>
                <Input
                  type="password"
                  value={confirmPin}
                  onChange={(e) => setConfirmPin(e.target.value)}
                  placeholder={isUrdu ? 'پن دوبارہ درج کریں' : 'Re-enter PIN'}
                />
              </div>
            </div>
            <DialogFooter>
              <Button onClick={handleSetupPin}>
                {isUrdu ? 'سیٹ کریں' : 'Set PIN'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => navigate('/')}>
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <div>
                <h1 className={`text-2xl font-bold ${isUrdu ? 'font-urdu' : ''}`}>
                  {isUrdu ? 'محفوظ والٹ' : 'Private Vault'}
                </h1>
                <p className={`text-sm text-muted-foreground ${isUrdu ? 'font-urdu' : ''}`}>
                  {isUrdu 
                    ? `${documents.length} دستاویزات` 
                    : `${documents.length} documents`}
                </p>
              </div>
            </div>
            <Button variant="outline" onClick={handleLock}>
              <Lock className="h-4 w-4 mr-2" />
              {isUrdu ? 'بند کریں' : 'Lock'}
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        {documents.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <FileText className="h-16 w-16 text-muted-foreground mb-4" />
              <p className={`text-muted-foreground ${isUrdu ? 'font-urdu' : ''}`}>
                {isUrdu ? 'کوئی دستاویز نہیں' : 'No documents in vault'}
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {documents.map((doc) => (
              <Card key={doc.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className={`text-lg ${isUrdu ? 'font-urdu text-right' : ''}`}>
                    {doc.title}
                  </CardTitle>
                  <CardDescription className={isUrdu ? 'font-urdu text-right' : ''}>
                    {new Date(doc.updatedAt).toLocaleDateString()}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => handleViewDocument(doc)}
                      className="flex-1"
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      {isUrdu ? 'دیکھیں' : 'View'}
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => handleRenameDocument(doc)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => handleDeleteDocument(doc)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>

      <Dialog open={showViewDialog} onOpenChange={setShowViewDialog}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className={isUrdu ? 'font-urdu text-right' : ''}>
              {selectedDoc?.title}
            </DialogTitle>
          </DialogHeader>
          <div 
            className="prose prose-sm max-w-none"
            dangerouslySetInnerHTML={{ __html: selectedDoc?.content || '' }}
          />
        </DialogContent>
      </Dialog>

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className={isUrdu ? 'font-urdu text-right' : ''}>
              {isUrdu ? 'حذف کریں؟' : 'Delete Document?'}
            </AlertDialogTitle>
            <AlertDialogDescription className={isUrdu ? 'font-urdu text-right' : ''}>
              {isUrdu 
                ? 'کیا آپ واقعی یہ دستاویز حذف کرنا چاہتے ہیں؟ یہ عمل واپس نہیں ہو سکتا۔' 
                : 'Are you sure you want to delete this document? This action cannot be undone.'}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{isUrdu ? 'منسوخ' : 'Cancel'}</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete}>
              {isUrdu ? 'حذف کریں' : 'Delete'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <Dialog open={showRenameDialog} onOpenChange={setShowRenameDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className={isUrdu ? 'font-urdu text-right' : ''}>
              {isUrdu ? 'نام تبدیل کریں' : 'Rename Document'}
            </DialogTitle>
          </DialogHeader>
          <div>
            <Label className={isUrdu ? 'font-urdu' : ''}>
              {isUrdu ? 'نیا نام' : 'New Title'}
            </Label>
            <Input
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className={isUrdu ? 'font-urdu text-right' : ''}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowRenameDialog(false)}>
              {isUrdu ? 'منسوخ' : 'Cancel'}
            </Button>
            <Button onClick={confirmRename}>
              {isUrdu ? 'تبدیل کریں' : 'Rename'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Vault;
