import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  BookOpen, 
  Building2, 
  Briefcase, 
  Scale, 
  Landmark, 
  FileCheck, 
  User,
  Lock,
  Settings,
  FileText,
  LogOut
} from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { TEMPLATE_CATEGORIES, templatesService } from '@/services/templates.service';
import { toast } from 'sonner';

const Home: React.FC = () => {
  const { settings, logout, currentUser } = useApp();
  const navigate = useNavigate();
  const isUrdu = settings.language === 'ur';

  const handleLogout = () => {
    logout();
    toast.success(isUrdu ? 'لاگ آؤٹ کامیاب' : 'Logged out successfully');
    navigate('/login');
  };

  const categoryIcons: Record<string, React.ReactNode> = {
    education: <BookOpen className="h-8 w-8" />,
    government: <Building2 className="h-8 w-8" />,
    hr: <Briefcase className="h-8 w-8" />,
    legal: <Scale className="h-8 w-8" />,
    banking: <Landmark className="h-8 w-8" />,
    certificates: <FileCheck className="h-8 w-8" />,
    personal: <User className="h-8 w-8" />,
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className={isUrdu ? 'text-right' : ''}>
              <h1 className={`text-3xl font-bold text-primary ${isUrdu ? 'font-urdu' : ''}`}>
                {isUrdu ? 'سٹیمپ فارم' : 'StampForm'}
              </h1>
              <p className={`text-muted-foreground mt-1 ${isUrdu ? 'font-urdu' : ''}`}>
                {isUrdu 
                  ? 'دستاویزات لکھنے اور ای سٹیمپ جنریٹر' 
                  : 'Document Writer & e-Stamp Generator'}
              </p>
              {currentUser && (
                <p className="text-sm text-muted-foreground mt-1">
                  {isUrdu ? 'صارف: ' : 'User: '}{currentUser.username}
                </p>
              )}
            </div>
            <div className="flex gap-2">
              <Link to="/vault">
                <Button variant="outline" size="icon">
                  <Lock className="h-5 w-5" />
                </Button>
              </Link>
              <Link to="/settings">
                <Button variant="outline" size="icon">
                  <Settings className="h-5 w-5" />
                </Button>
              </Link>
              <Button variant="outline" size="icon" onClick={handleLogout}>
                <LogOut className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Link to="/editor">
            <Card className="bg-primary text-primary-foreground hover:opacity-90 transition-opacity cursor-pointer">
              <CardContent className="flex items-center justify-center gap-4 py-8">
                <FileText className="h-12 w-12" />
                <div className={isUrdu ? 'text-right' : ''}>
                  <h2 className={`text-2xl font-bold ${isUrdu ? 'font-urdu' : ''}`}>
                    {isUrdu ? 'نیا دستاویز بنائیں' : 'Create New Document'}
                  </h2>
                  <p className={`text-primary-foreground/80 ${isUrdu ? 'font-urdu' : ''}`}>
                    {isUrdu 
                      ? 'خالی دستاویز سے شروع کریں' 
                      : 'Start with a blank document'}
                  </p>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>

        <div className="mb-6">
          <h2 className={`text-2xl font-bold mb-2 ${isUrdu ? 'font-urdu text-right' : ''}`}>
            {isUrdu ? 'ٹیمپلیٹ کیٹیگریز' : 'Template Categories'}
          </h2>
          <p className={`text-muted-foreground ${isUrdu ? 'font-urdu text-right' : ''}`}>
            {isUrdu 
              ? 'اپنی ضرورت کے مطابق ٹیمپلیٹ منتخب کریں' 
              : 'Choose a template category to get started'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {TEMPLATE_CATEGORIES.map((category) => {
            const count = templatesService.getCategoryCount(category.value as any);
            return (
              <Link key={category.value} to={`/templates?category=${category.value}`}>
                <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <div className="text-primary">
                        {categoryIcons[category.value]}
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {count} {isUrdu ? 'ٹیمپلیٹس' : 'templates'}
                      </span>
                    </div>
                    <CardTitle className={isUrdu ? 'font-urdu text-right' : ''}>
                      {isUrdu ? category.labelUrdu : category.label}
                    </CardTitle>
                    <CardDescription className={isUrdu ? 'font-urdu text-right' : ''}>
                      {isUrdu 
                        ? `${count} دستیاب ٹیمپلیٹس` 
                        : `${count} available templates`}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link to="/templates">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <CardTitle className={isUrdu ? 'font-urdu text-right' : ''}>
                  {isUrdu ? '📚 تمام ٹیمپلیٹس براؤز کریں' : '📚 Browse All Templates'}
                </CardTitle>
                <CardDescription className={isUrdu ? 'font-urdu text-right' : ''}>
                  {isUrdu 
                    ? 'تمام دستیاب ٹیمپلیٹس دیکھیں اور تلاش کریں' 
                    : 'View and search all available templates'}
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link to="/vault">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <CardTitle className={isUrdu ? 'font-urdu text-right' : ''}>
                  {isUrdu ? '🔒 محفوظ والٹ' : '🔒 Private Vault'}
                </CardTitle>
                <CardDescription className={isUrdu ? 'font-urdu text-right' : ''}>
                  {isUrdu 
                    ? 'اپنے محفوظ دستاویزات تک رسائی حاصل کریں' 
                    : 'Access your securely stored documents'}
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>
        </div>
      </main>
    </div>
  );
};

export default Home;
