import React, { useState, useEffect, useCallback } from 'react';
import { useDispatch } from 'react-redux';
// import { updateLegalDocument, LegalDocument, LegalDocumentType, LegalDocumentStatus } from '@/store/legal/legal';
import { createEditor, Transforms, Editor, Element as SlateElement, Text } from 'slate';
import type { Descendant } from 'slate';
import { Slate, Editable, withReact } from 'slate-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardHeader, CardTitle,CardContentPreview } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Save, Edit3, Bold, Italic, Underline, List, Heading1, Quote, Code } from 'lucide-react';

// Define types locally until the store types are available
export enum LegalDocumentStatus {
  DRAFT = 'draft',
  PENDING_REVIEW = 'pending_review',
  PUBLISHED = 'published',
  ARCHIVED = 'archived'
}

export enum LegalDocumentType {
  PRIVACY_POLICY = 'privacy_policy',
  TERMS_OF_SERVICE = 'terms_of_service',
  COOKIE_POLICY = 'cookie_policy',
  GDPR_COMPLIANCE = 'gdpr_compliance',
  OTHER = 'other'
}

export interface LegalDocument {
  id: string;
  title: string;
  type: LegalDocumentType;
  status: LegalDocumentStatus;
  content: string;
  summary?: string;
  version?: string;
  author?: string;
  lastUpdated: string;
  requiresUserConsent?: boolean;
  consentVersion?: string;
  createdAt: string;
  updatedAt: string;
}

// Mock action for now - replace with actual import when available
const updateLegalDocument = (payload: { id: string; updates: Partial<LegalDocument> }) => ({
  type: 'legal/updateLegalDocument',
  payload
});

// Slate.js editor setup
const createSlateEditor = () => withReact(createEditor());

// Custom types for Slate
type CustomElement = { type: 'paragraph' | 'heading' | 'list-item' | 'blockquote' | 'code'; children: CustomText[] };
type CustomText = { text: string; bold?: boolean; italic?: boolean; underline?: boolean; code?: boolean };

interface LegalPageEditorProps {
  document: LegalDocument;
  onSave?: (document: LegalDocument) => void;
  onCancel?: () => void;
}

const LegalPageEditor: React.FC<LegalPageEditorProps> = ({ document: legalDoc, onSave, onCancel }) => {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<Partial<LegalDocument>>(legalDoc);
  const [isSaving, setIsSaving] = useState(false);
  const [editor] = useState(() => createSlateEditor());

  useEffect(() => {
    setFormData(legalDoc);
  }, [legalDoc]);

  // Convert HTML content to Slate value
  const htmlToSlateValue = useCallback((html: string): Descendant[] => {
    if (!html) return [{ type: 'paragraph', children: [{ text: '' }] }];

    // Parse HTML string into a DOM tree
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = html;

    // Helper to convert DOM nodes to Slate nodes
    function domNodeToSlate(node: ChildNode): Descendant | null {
      if (node.nodeType === Node.TEXT_NODE) {
        return { text: node.textContent || '' };
      }
      if (node.nodeType !== Node.ELEMENT_NODE) return null;

      const el = node as HTMLElement;
      const children = Array.from(el.childNodes)
        .map(domNodeToSlate)
        .filter(Boolean) as CustomText[];

      switch (el.tagName.toLowerCase()) {
        case 'h1':
          return { type: 'heading', children: children.length ? children : [{ text: '' }] };
        case 'li':
          return { type: 'list-item', children: children.length ? children : [{ text: '' }] };
        case 'blockquote':
          return { type: 'blockquote', children: children.length ? children : [{ text: '' }] };
        case 'pre':
          return { type: 'code', children: children.length ? children : [{ text: '' }] };
        case 'strong':
          return children.map(child =>
            typeof child === 'object' && 'text' in child
              ? { ...child, bold: true }
              : child
          )[0];
        case 'em':
          return children.map(child =>
            typeof child === 'object' && 'text' in child
              ? { ...child, italic: true }
              : child
          )[0];
        case 'u':
          return children.map(child =>
            typeof child === 'object' && 'text' in child
              ? { ...child, underline: true }
              : child
          )[0];
        case 'code':
          return children.map(child =>
            typeof child === 'object' && 'text' in child
              ? { ...child, code: true }
              : child
          )[0];
        case 'p':
        default:
          return { type: 'paragraph', children: children.length ? children : [{ text: '' }] };
      }
    }

    // Flatten top-level nodes
    const slateNodes: Descendant[] = [];
    tempDiv.childNodes.forEach(node => {
      const slateNode = domNodeToSlate(node);
      if (slateNode) {
        // If domNodeToSlate returns an array (for inline marks), flatten it
        if (Array.isArray(slateNode)) {
          slateNodes.push(...slateNode);
        } else {
          slateNodes.push(slateNode);
        }
      }
    });

    return slateNodes.length ? slateNodes : [{ type: 'paragraph', children: [{ text: '' }] }];
  }, []);

  // Convert Slate value to HTML
  const slateValueToHtml = useCallback((value: Descendant[]): string => {
    return value.map(node => {
      if (SlateElement.isElement(node)) {
        const tag = node.type === 'heading' ? 'h1' : 
                   node.type === 'list-item' ? 'li' : 
                   node.type === 'blockquote' ? 'blockquote' : 
                   node.type === 'code' ? 'pre' : 'p';
        
        const children = node.children.map(child => {
          if (Text.isText(child)) {
            let text = child.text;
            if (child.bold) text = `<strong>${text}</strong>`;
            if (child.italic) text = `<em>${text}</em>`;
            if (child.underline) text = `<u>${text}</u>`;
            if (child.code) text = `<code>${text}</code>`;
            return text;
          }
          return '';
        }).join('');
        
        return `<${tag}>${children}</${tag}>`;
      }
      return '';
    }).join('');
  }, []);

  // Toolbar button handlers
  const toggleMark = useCallback((format: keyof Omit<CustomText, 'text'>) => {
    const isActive = isMarkActive(editor, format);
    if (isActive) {
      Editor.removeMark(editor, format);
    } else {
      Editor.addMark(editor, format, true);
    }
  }, [editor]);

  const toggleBlock = useCallback((format: CustomElement['type']) => {
    const isActive = isBlockActive(editor, format);
    const newProperties: Partial<SlateElement> = {
      type: isActive ? 'paragraph' : format,
    };
    Transforms.setNodes<SlateElement>(editor, newProperties);
  }, [editor]);

  // Check if mark is active
  const isMarkActive = (editor: Editor, format: keyof Omit<CustomText, 'text'>) => {
    const marks = Editor.marks(editor);
    return marks ? marks[format] === true : false;
  };

  // Check if block is active
  const isBlockActive = (editor: Editor, format: CustomElement['type']) => {
    const { selection } = editor;
    if (!selection) return false;

    const [match] = Array.from(
      Editor.nodes(editor, {
        at: Editor.unhangRange(editor, selection),
        match: n =>
          !Editor.isEditor(n) && SlateElement.isElement(n) && n.type === format,
      })
    );

    return !!match;
  };

  // Render element function for Slate
  const renderElement = (props: any) => {
    const { attributes, children, element } = props;
    switch (element.type) {
      case 'heading':
        return <h1 {...attributes} className="text-2xl font-bold mb-2">{children}</h1>;
      case 'list-item':
        return <li {...attributes} className="ml-4">{children}</li>;
      case 'blockquote':
        return <blockquote {...attributes} className="border-l-4 border-gray-300 pl-4 italic">{children}</blockquote>;
      case 'code':
        return <pre {...attributes} className="bg-gray-100 p-2 rounded font-mono text-sm">{children}</pre>;
      default:
        return <p {...attributes}>{children}</p>;
    }
  };

  // Render leaf function for Slate
  const renderLeaf = (props: any) => {
    const { attributes, children, leaf } = props;
    let element = children;

    if (leaf.bold) {
      element = <strong>{element}</strong>;
    }
    if (leaf.italic) {
      element = <em>{element}</em>;
    }
    if (leaf.underline) {
      element = <u>{element}</u>;
    }
    if (leaf.code) {
      element = <code className="bg-gray-100 px-1 rounded text-sm">{element}</code>;
    }

    return <span {...attributes}>{element}</span>;
  };

  const handleInputChange = (field: keyof LegalDocument, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      dispatch(updateLegalDocument({
        id: legalDoc.id,
        updates: formData
      }));

      if (onSave) {
        onSave({ ...legalDoc, ...formData } as LegalDocument);
      }

      setIsEditing(false);
    } catch (error) {
      console.error('Error saving document:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setFormData(legalDoc);
    setIsEditing(false);
    if (onCancel) {
      onCancel();
    }
  };

  const getStatusColor = (status: LegalDocumentStatus) => {
    switch (status) {
      case LegalDocumentStatus.PUBLISHED:
        return 'bg-green-100 text-green-800';
      case LegalDocumentStatus.DRAFT:
        return 'bg-yellow-100 text-yellow-800';
      case LegalDocumentStatus.PENDING_REVIEW:
        return 'bg-blue-100 text-blue-800';
      case LegalDocumentStatus.ARCHIVED:
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (!isEditing) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{legalDoc.title}</h1>
            <div className="flex items-center gap-2 mt-2">
              <Badge className={getStatusColor(legalDoc.status)}>
                {legalDoc.status}
              </Badge>
            </div>
          </div>
          <Button onClick={() => setIsEditing(true)} className="flex items-center gap-2">
            <Edit3 className="w-4 h-4" />
            Edit Page
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Document Information</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-sm font-medium text-gray-700">Version</Label>
              <p className="text-sm text-gray-900">{legalDoc.version || 'Not specified'}</p>
            </div>
            <div>
              <Label className="text-sm font-medium text-gray-700">Author</Label>
              <p className="text-sm text-gray-900">{legalDoc.author || 'Not specified'}</p>
            </div>
            <div>
              <Label className="text-sm font-medium text-gray-700">Last Updated</Label>
              <p className="text-sm text-gray-900">{legalDoc.lastUpdated}</p>
            </div>
            <div>
              <Label className="text-sm font-medium text-gray-700">Requires User Consent</Label>
              <p className="text-sm text-gray-900">{legalDoc.requiresUserConsent ? 'Yes' : 'No'}</p>
            </div>
          </CardContent>
        </Card>

        {legalDoc.summary && (
          <Card>
            <CardHeader>
              <CardTitle>Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700">{legalDoc.summary}</p>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle>Content</CardTitle>
          </CardHeader>
          <CardContentPreview>
            <div className="prose max-w-none">
              <div dangerouslySetInnerHTML={{ __html: legalDoc.content }} />
            </div>
          </CardContentPreview>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Edit {legalDoc.title}</h1>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleCancel}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={isSaving} className="flex items-center gap-2">
            <Save className="w-4 h-4" />
            {isSaving ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
        <div className="space-y-6">
          <div className='flex'>

            <Card className='w-full'>
              <CardHeader>
                <CardTitle>Basic Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    value={formData.title || ''}
                    onChange={(e) => handleInputChange('title', e.target.value)}
                    placeholder="Enter document title"
                  />
                </div>

                <div>
                  <Label htmlFor="status">Status</Label>
                  <Select
                    value={formData.status}
                    onChange={(event) => handleInputChange('status', (event.target as HTMLSelectElement).value as LegalDocumentStatus)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.values(LegalDocumentStatus).map((status) => (
                        <SelectItem key={status} value={status}>
                          {status.charAt(0).toUpperCase() + status.slice(1).replace('_', ' ')}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="version">Version</Label>
                  <Input
                    id="version"
                    value={formData.version || ''}
                    onChange={(e) => handleInputChange('version', e.target.value)}
                    placeholder="e.g., 1.0"
                  />
                </div>
              </CardContent>
            </Card>

            <Card className='w-full'>
              <CardHeader>
                <CardTitle>Additional Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="requiresUserConsent">Requires User Consent</Label>
                  <Switch
                    id="requiresUserConsent"
                    checked={formData.requiresUserConsent || false}
                    onChange={(event) => handleInputChange('requiresUserConsent', event.target.checked)}
                  />
                </div>

                {formData.requiresUserConsent && (
                  <div>
                    <Label htmlFor="consentVersion">Consent Version</Label>
                    <Input
                      id="consentVersion"
                      value={formData.consentVersion || ''}
                      onChange={(e) => handleInputChange('consentVersion', e.target.value)}
                      placeholder="e.g., 1.0"
                    />
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

           <Card>
            <CardHeader>
              <CardTitle>Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                value={formData.summary || ''}
                onChange={(e) => handleInputChange('summary', e.target.value)}
                placeholder="Enter a brief summary of this document"
                rows={3}
              />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
         

          <Card>
            <CardHeader>
              <CardTitle>Content</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-md">
                {/* Toolbar */}
                <div className="border-b p-2 flex flex-wrap gap-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleMark('bold')}
                    className={isMarkActive(editor, 'bold') ? 'bg-gray-200' : ''}
                  >
                    <Bold className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleMark('italic')}
                    className={isMarkActive(editor, 'italic') ? 'bg-gray-200' : ''}
                  >
                    <Italic className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleMark('underline')}
                    className={isMarkActive(editor, 'underline') ? 'bg-gray-200' : ''}
                  >
                    <Underline className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleMark('code')}
                    className={isMarkActive(editor, 'code') ? 'bg-gray-200' : ''}
                  >
                    <Code className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleBlock('heading')}
                    className={isBlockActive(editor, 'heading') ? 'bg-gray-200' : ''}
                  >
                    <Heading1 className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleBlock('list-item')}
                    className={isBlockActive(editor, 'list-item') ? 'bg-gray-200' : ''}
                  >
                    <List className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleBlock('blockquote')}
                    className={isBlockActive(editor, 'blockquote') ? 'bg-gray-200' : ''}
                  >
                    <Quote className="w-4 h-4" />
                  </Button>
                </div>
                
                {/* Editor */}
                <div className="p-4 min-h-[400px]">
                  <Slate
                    editor={editor}
                    initialValue={htmlToSlateValue(formData.content || '')}
                    onChange={(value) => {
                      const html = slateValueToHtml(value);
                      handleInputChange('content', html);
                    }}
                  >
                    <Editable
                      placeholder="Start writing your document..."
                      className="min-h-[350px] outline-none"
                      renderElement={renderElement}
                      renderLeaf={renderLeaf}
                    />
                  </Slate>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default LegalPageEditor;