import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ArrowLeft, Download, Upload, Moon, Sun } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { storageService } from '@/services/storage.service';
import { toast } from 'sonner';
import { useTheme } from 'next-themes';

const Settings: React.FC = () => {
  const navigate = useNavigate();
  const { settings, updateSettings } = useApp();
  const { theme, setTheme } = useTheme();
  const isUrdu = settings.language === 'ur';

  const handleLanguageChange = (language: 'en' | 'ur') => {
    updateSettings({ language });
    toast.success(isUrdu ? 'زبان تبدیل ہو گئی' : 'Language changed');
  };

  const handleFontSizeChange = (fontSize: 'small' | 'medium' | 'large') => {
    updateSettings({ fontSize });
    toast.success(isUrdu ? 'فونٹ سائز تبدیل ہو گیا' : 'Font size changed');
  };

  const handleThemeToggle = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    updateSettings({ theme: newTheme as 'light' | 'dark' });
  };

  const handleExportData = () => {
    try {
      const data = storageService.exportData();
      const blob = new Blob([data], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `stampform-backup-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast.success(isUrdu ? 'ڈیٹا ایکسپورٹ ہو گیا' : 'Data exported successfully');
    } catch (error) {
      toast.error(isUrdu ? 'ایکسپورٹ میں ناکامی' : 'Export failed');
    }
  };

  const handleImportData = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json';
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        try {
          const text = await file.text();
          storageService.importData(text);
          toast.success(isUrdu ? 'ڈیٹا امپورٹ ہو گیا' : 'Data imported successfully');
          window.location.reload();
        } catch (error) {
          toast.error(isUrdu ? 'امپورٹ میں ناکامی' : 'Import failed');
        }
      }
    };
    input.click();
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate('/')}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className={`text-2xl font-bold ${isUrdu ? 'font-urdu' : ''}`}>
                {isUrdu ? 'ترتیبات' : 'Settings'}
              </h1>
              <p className={`text-sm text-muted-foreground ${isUrdu ? 'font-urdu' : ''}`}>
                {isUrdu 
                  ? 'اپنی ترجیحات کو منظم کریں' 
                  : 'Manage your preferences'}
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 max-w-2xl">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className={isUrdu ? 'font-urdu text-right' : ''}>
                {isUrdu ? 'ظاہری شکل' : 'Appearance'}
              </CardTitle>
              <CardDescription className={isUrdu ? 'font-urdu text-right' : ''}>
                {isUrdu 
                  ? 'تھیم اور ڈسپلے کی ترتیبات' 
                  : 'Theme and display settings'}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className={isUrdu ? 'text-right flex-1' : ''}>
                  <Label className={isUrdu ? 'font-urdu' : ''}>
                    {isUrdu ? 'ڈارک موڈ' : 'Dark Mode'}
                  </Label>
                  <p className={`text-sm text-muted-foreground ${isUrdu ? 'font-urdu' : ''}`}>
                    {isUrdu 
                      ? 'ڈارک تھیم استعمال کریں' 
                      : 'Use dark theme'}
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handleThemeToggle}
                >
                  {theme === 'dark' ? (
                    <Sun className="h-5 w-5" />
                  ) : (
                    <Moon className="h-5 w-5" />
                  )}
                </Button>
              </div>

              <div className="space-y-2">
                <Label className={isUrdu ? 'font-urdu' : ''}>
                  {isUrdu ? 'فونٹ سائز' : 'Font Size'}
                </Label>
                <Select value={settings.fontSize} onValueChange={handleFontSizeChange}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="small">
                      {isUrdu ? 'چھوٹا' : 'Small'}
                    </SelectItem>
                    <SelectItem value="medium">
                      {isUrdu ? 'درمیانہ' : 'Medium'}
                    </SelectItem>
                    <SelectItem value="large">
                      {isUrdu ? 'بڑا' : 'Large'}
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className={isUrdu ? 'font-urdu text-right' : ''}>
                {isUrdu ? 'زبان' : 'Language'}
              </CardTitle>
              <CardDescription className={isUrdu ? 'font-urdu text-right' : ''}>
                {isUrdu 
                  ? 'اپنی پسندیدہ زبان منتخب کریں' 
                  : 'Choose your preferred language'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Select value={settings.language} onValueChange={handleLanguageChange}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="ur">اردو (Urdu)</SelectItem>
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className={isUrdu ? 'font-urdu text-right' : ''}>
                {isUrdu ? 'بیک اپ اور بحالی' : 'Backup & Restore'}
              </CardTitle>
              <CardDescription className={isUrdu ? 'font-urdu text-right' : ''}>
                {isUrdu 
                  ? 'اپنے ڈیٹا کا بیک اپ لیں یا بحال کریں' 
                  : 'Backup or restore your data'}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button onClick={handleExportData} variant="outline" className="w-full">
                <Download className="h-4 w-4 mr-2" />
                {isUrdu ? 'ڈیٹا ایکسپورٹ کریں' : 'Export Data'}
              </Button>
              <Button onClick={handleImportData} variant="outline" className="w-full">
                <Upload className="h-4 w-4 mr-2" />
                {isUrdu ? 'ڈیٹا امپورٹ کریں' : 'Import Data'}
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className={isUrdu ? 'font-urdu text-right' : ''}>
                {isUrdu ? 'ایپ کے بارے میں' : 'About'}
              </CardTitle>
            </CardHeader>
            <CardContent className={isUrdu ? 'text-right' : ''}>
              <p className={`text-sm text-muted-foreground ${isUrdu ? 'font-urdu' : ''}`}>
                {isUrdu ? 'سٹیمپ فارم ورژن 1.0.0' : 'StampForm Version 1.0.0'}
              </p>
              <p className={`text-sm text-muted-foreground mt-2 ${isUrdu ? 'font-urdu' : ''}`}>
                {isUrdu 
                  ? 'پاکستان کے لیے دستاویزات لکھنے اور ای سٹیمپ جنریٹر' 
                  : 'Document Writer & e-Stamp Generator for Pakistan'}
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Settings;
