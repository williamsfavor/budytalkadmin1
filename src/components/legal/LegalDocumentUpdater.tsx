import React, { useState } from 'react';
import { useLegalDocument } from '@/hooks';
import { LegalDocumentStatus, LegalDocumentType } from '@/store/legal/legal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Save, Loader2, AlertCircle, CheckCircle } from 'lucide-react';

interface LegalDocumentUpdaterProps {
  documentId: string;
  onUpdate?: (document: any) => void;
}

const LegalDocumentUpdater: React.FC<LegalDocumentUpdaterProps> = ({ 
  documentId, 
  onUpdate 
}) => {
  const {
    document,
    isLoading,
    isUpdating,
    error,
    updateDocument,
  } = useLegalDocument(documentId);

  const [formData, setFormData] = useState<Partial<any>>({});
  const [showSuccess, setShowSuccess] = useState(false);

  // Update form data when document loads
  React.useEffect(() => {
    if (document) {
      setFormData({
        title: document.title || '',
        summary: document.summary || '',
        content: document.content || '',
        status: document.status || '',
        version: document.version || '',
        effectiveDate: document.effectiveDate ? new Date(document.effectiveDate).toISOString().split('T')[0] : '',
        expiryDate: document.expiryDate ? new Date(document.expiryDate).toISOString().split('T')[0] : '',
        requiresUserConsent: document.requiresUserConsent || false,
        consentVersion: document.consentVersion || '',
        notes: document.notes || '',
      });
    }
  }, [document]);

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => {
      const newData = {
        ...prev,
        [field]: value
      };
      
      // Auto-generate summary from content
      if (field === 'content' && value) {
        const summary = generateSummary(value);
        newData.summary = summary;
      }
      
      return newData;
    });
  };

  const generateSummary = (content: string): string => {
    if (!content) return '';
    
    // Remove HTML tags if present and get plain text
    const plainText = content.replace(/<[^>]*>/g, '');
    
    // Take first 150 characters and add ellipsis if longer
    if (plainText.length <= 150) {
      return plainText;
    }
    
    // Find the last complete word within 150 characters
    const truncated = plainText.substring(0, 150);
    const lastSpaceIndex = truncated.lastIndexOf(' ');
    
    if (lastSpaceIndex > 0) {
      return truncated.substring(0, lastSpaceIndex) + '...';
    }
    
    return truncated + '...';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!document) return;

    try {
      const updated = await updateDocument(formData);
      if (updated) {
        setShowSuccess(true);
        onUpdate?.(updated);
        
        // Hide success message after 3 seconds
        setTimeout(() => setShowSuccess(false), 3000);
      }
    } catch (err) {
      console.error('Failed to update document:', err);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
        <span className="ml-2 text-gray-600">Loading document...</span>
      </div>
    );
  }

  if (!document) {
    return (
      <div className="flex items-center justify-center p-8">
        <AlertCircle className="h-8 w-8 text-red-500" />
        <span className="ml-2 text-gray-600">Document not found</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Success Message */}
      {showSuccess && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center">
          <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
          <span className="text-green-800">Document updated successfully!</span>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center">
          <AlertCircle className="h-5 w-5 text-red-600 mr-2" />
          <span className="text-red-800">{error}</span>
        </div>
      )}

      {/* Document Info */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span>Editing: {document.title}</span>
            <Badge variant={document.status === 'published' ? 'default' : 'secondary'}>
              {document.status}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
            <div>
              <span className="font-medium">Type:</span> {document.legalType.replace(/_/g, ' ')}
            </div>
            <div>
              <span className="font-medium">Version:</span> {document.version}
            </div>
            <div>
              <span className="font-medium">Author:</span> {document.metadata?.author}
            </div>
            <div>
              <span className="font-medium">Department:</span> {document.metadata?.department}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Update Form */}
      <Card>
        <CardHeader>
          <CardTitle>Update Document</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  value={formData.title || ''}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  placeholder="Document title"
                />
              </div>
              
              <div>
                <Label htmlFor="status">Status</Label>
                <Select
                  value={formData.status || ''}
                  onValueChange={(value) => handleInputChange('status', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.values(LegalDocumentStatus).map((status) => (
                      <SelectItem key={status} value={status}>
                        {status.charAt(0).toUpperCase() + status.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="summary">Summary (Auto-generated)</Label>
              <Textarea
                id="summary"
                value={formData.summary || ''}
                readOnly
                placeholder="Summary will be automatically generated from content"
                rows={3}
                className="bg-gray-50 cursor-not-allowed"
              />
              <p className="text-xs text-gray-500 mt-1">
                Summary is automatically generated from the content above
              </p>
            </div>

            <div>
              <Label htmlFor="content">Content</Label>
              <Textarea
                id="content"
                value={formData.content || ''}
                onChange={(e) => handleInputChange('content', e.target.value)}
                placeholder="Document content"
                rows={6}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="effectiveDate">Effective Date</Label>
                <Input
                  id="effectiveDate"
                  type="date"
                  value={formData.effectiveDate || ''}
                  onChange={(e) => handleInputChange('effectiveDate', e.target.value)}
                />
              </div>
              
              <div>
                <Label htmlFor="expiryDate">Expiry Date</Label>
                <Input
                  id="expiryDate"
                  type="date"
                  value={formData.expiryDate || ''}
                  onChange={(e) => handleInputChange('expiryDate', e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="version">Version</Label>
                <Input
                  id="version"
                  value={formData.version || ''}
                  onChange={(e) => handleInputChange('version', e.target.value)}
                  placeholder="1.0"
                />
              </div>
              
              <div>
                <Label htmlFor="consentVersion">Consent Version</Label>
                <Input
                  id="consentVersion"
                  value={formData.consentVersion || ''}
                  onChange={(e) => handleInputChange('consentVersion', e.target.value)}
                  placeholder="1.0"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="notes">Notes</Label>
              <Textarea
                id="notes"
                value={formData.notes || ''}
                onChange={(e) => handleInputChange('notes', e.target.value)}
                placeholder="Additional notes"
                rows={3}
              />
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                id="requiresUserConsent"
                checked={formData.requiresUserConsent || false}
                onCheckedChange={(checked) => handleInputChange('requiresUserConsent', checked)}
              />
              <Label htmlFor="requiresUserConsent">Requires User Consent</Label>
            </div>

            <div className="flex justify-end space-x-2">
              <Button
                type="submit"
                disabled={isUpdating}
                className="flex items-center gap-2"
              >
                {isUpdating ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Updating...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    Update Document
                  </>
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default LegalDocumentUpdater;
