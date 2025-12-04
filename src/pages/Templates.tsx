import React, { useState, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ArrowLeft, Search, FileText } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { templatesService, TEMPLATE_CATEGORIES } from '@/services/templates.service';
import type { Template } from '@/types';

const Templates: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { settings } = useApp();
  const isUrdu = settings.language === 'ur';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(
    searchParams.get('category') || 'all'
  );

  const filteredTemplates = useMemo(() => {
    let templates = templatesService.getAllTemplates();

    if (selectedCategory !== 'all') {
      templates = templates.filter(t => t.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      templates = templatesService.searchTemplates(searchQuery, isUrdu ? 'ur' : 'en');
    }

    return templates;
  }, [searchQuery, selectedCategory, isUrdu]);

  const handleTemplateSelect = (template: Template) => {
    navigate(`/editor?templateId=${template.id}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate('/')}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className={isUrdu ? 'text-right flex-1' : 'flex-1'}>
              <h1 className={`text-2xl font-bold ${isUrdu ? 'font-urdu' : ''}`}>
                {isUrdu ? 'ٹیمپلیٹس' : 'Templates'}
              </h1>
              <p className={`text-sm text-muted-foreground ${isUrdu ? 'font-urdu' : ''}`}>
                {isUrdu 
                  ? `${filteredTemplates.length} ٹیمپلیٹس دستیاب` 
                  : `${filteredTemplates.length} templates available`}
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        <div className="mb-6 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={isUrdu ? 'تلاش کریں...' : 'Search templates...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`pl-10 ${isUrdu ? 'font-urdu text-right' : ''}`}
            />
          </div>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className={`w-full md:w-[200px] ${isUrdu ? 'font-urdu' : ''}`}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">
                {isUrdu ? 'تمام کیٹیگریز' : 'All Categories'}
              </SelectItem>
              {TEMPLATE_CATEGORIES.map((cat) => (
                <SelectItem key={cat.value} value={cat.value}>
                  {isUrdu ? cat.labelUrdu : cat.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {filteredTemplates.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <FileText className="h-16 w-16 text-muted-foreground mb-4" />
              <p className={`text-muted-foreground ${isUrdu ? 'font-urdu' : ''}`}>
                {isUrdu ? 'کوئی ٹیمپلیٹ نہیں ملا' : 'No templates found'}
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTemplates.map((template) => (
              <Card 
                key={template.id} 
                className="hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => handleTemplateSelect(template)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <CardTitle className={`text-lg ${isUrdu ? 'font-urdu text-right flex-1' : ''}`}>
                      {isUrdu ? template.titleUrdu : template.title}
                    </CardTitle>
                    {template.isStampRequired && (
                      <Badge variant="secondary" className="shrink-0">
                        {isUrdu ? 'سٹیمپ' : 'Stamp'}
                      </Badge>
                    )}
                  </div>
                  <CardDescription className={isUrdu ? 'font-urdu text-right' : ''}>
                    {isUrdu ? template.descriptionUrdu : template.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <Badge variant="outline">
                      {TEMPLATE_CATEGORIES.find(c => c.value === template.category)?.[isUrdu ? 'labelUrdu' : 'label']}
                    </Badge>
                    {template.isStampRequired && template.stampValue && (
                      <span className="text-xs text-muted-foreground">
                        {template.stampValue}
                      </span>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Templates;
