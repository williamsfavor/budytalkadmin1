import { useState, useEffect, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { apiRequests } from '@/utils/http';
import type { 
  LegalDocument, 
  LegalDocumentType, 
  LegalDocumentStatus
} from '@/store/legal/legal';
import { updateLegalDocument as updateLegalDocumentAction } from '@/store/legal/legal';
import type { AppDispatch } from '@/store/store';

interface UseLegalDocumentsOptions {
  page?: number;
  limit?: number;
  search?: string;
  status?: LegalDocumentStatus;
  type?: LegalDocumentType;
}

interface UseLegalDocumentsReturn {
  // Data
  documents: LegalDocument[];
  currentDocument: LegalDocument | null;
  
  // Loading states
  isLoading: boolean;
  isFetching: boolean;
  isUpdating: boolean;
  isCreating: boolean;
  isDeleting: boolean;
  
  // Pagination
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  } | null;
  
  // Error states
  error: string | null;
  
  // Actions
  fetchDocuments: (options?: UseLegalDocumentsOptions) => Promise<void>;
  fetchDocumentById: (id: string) => Promise<LegalDocument | null>;
  updateDocument: (id: string, updates: Partial<LegalDocument>) => Promise<LegalDocument | null>;
  createDocument: (document: Omit<LegalDocument, 'id' | 'createdAt' | 'updatedAt'>) => Promise<LegalDocument | null>;
  deleteDocument: (id: string) => Promise<boolean>;
  
  // Utility functions
  clearError: () => void;
  refreshDocuments: () => Promise<void>;
}

interface ApiResponse<T> {
  documents: T;
  meta?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  message?: string;
}

export const useLegalDocuments = (): UseLegalDocumentsReturn => {
  const dispatch = useDispatch<AppDispatch>();
  
  // State
  const [documents, setDocuments] = useState<LegalDocument[]>([]);
  const [currentDocument, setCurrentDocument] = useState<LegalDocument | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState<{
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  } | null>(null);

  // Clear error function
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  // Fetch documents with pagination and filters
  const fetchDocuments = useCallback(async (options: UseLegalDocumentsOptions = {}) => {
    const { page = 1, limit = 10, search, status, type } = options;
    
    try {
      setIsFetching(true);
      setError(null);
      
      // Build query parameters
      const params = new URLSearchParams();
      params.append('page', page.toString());
      params.append('limit', limit.toString());
      
      if (search) params.append('search', search);
      if (status) params.append('status', status);
      if (type) params.append('type', type);
      
      const response = await apiRequests.getLegalDocuments(page);
      console.log(response.data);
      const apiResponse: ApiResponse<LegalDocument[]> = response.data;
      
      setDocuments(apiResponse.documents);
      
      if (apiResponse.meta) {
        setPagination({
          page: apiResponse.meta.page,
          limit: apiResponse.meta.limit,
          total: apiResponse.meta.total,
          totalPages: apiResponse.meta.totalPages,
        });
      }
      
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch documents';
      setError(errorMessage);
      console.error('Error fetching documents:', err);
    } finally {
      setIsFetching(false);
    }
  }, []);

  // Fetch single document by ID
  const fetchDocumentById = useCallback(async (id: string): Promise<LegalDocument | null> => {
    try {
      setIsLoading(true);
      setError(null);
      
      const response = await apiRequests.getLegalDocumentById(id);
      console.log(response.data);
      const document: LegalDocument = response.data.data || response.data;
      
      setCurrentDocument(document);
      return document;
      
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch document';
      setError(errorMessage);
      console.error('Error fetching document:', err);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Update document
  const updateDocument = useCallback(async (id: string, updates: Partial<LegalDocument>): Promise<LegalDocument | null> => {
    try {
      setIsUpdating(true);
      setError(null);
      
      // Get userId from localStorage or context
      const userId = localStorage.getItem('userId') || 'default';
      
      const response = await apiRequests.put(`/legal-documents/${id}/user/${userId}`, updates);
      const updatedDocument: LegalDocument = response.data || response.data;
      
      // Update local state
      setDocuments(prev => 
        prev.map(doc => 
          doc.id === id ? { ...doc, ...updatedDocument } : doc
        )
      );
      
      if (currentDocument?.id === id) {
        setCurrentDocument(prev => prev ? { ...prev, ...updatedDocument } : null);
      }
      
      // Update Redux store
      dispatch(updateLegalDocumentAction({ id, updates: updatedDocument }));
      
      return updatedDocument;
      
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update document';
      setError(errorMessage);
      console.error('Error updating document:', err);
      return null;
    } finally {
      setIsUpdating(false);
    }
  }, [dispatch, currentDocument]);

  // Create new document
  const createDocument = useCallback(async (document: Omit<LegalDocument, 'id' | 'createdAt' | 'updatedAt'>): Promise<LegalDocument | null> => {
    try {
      setIsCreating(true);
      setError(null);
      
      const response = await apiRequests.createLegalDocument(document);
      const newDocument: LegalDocument = response.data.data || response.data;
      
      // Add to local state
      setDocuments(prev => [newDocument, ...prev]);
      
      return newDocument;
      
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create document';
      setError(errorMessage);
      console.error('Error creating document:', err);
      return null;
    } finally {
      setIsCreating(false);
    }
  }, []);

  // Delete document
  const deleteDocument = useCallback(async (id: string): Promise<boolean> => {
    try {
      setIsDeleting(true);
      setError(null);
      
      await apiRequests.delete(`/admin/legal-documents/${id}`);
      
      // Remove from local state
      setDocuments(prev => prev.filter(doc => doc.id !== id));
      
      if (currentDocument?.id === id) {
        setCurrentDocument(null);
      }
      
      return true;
      
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete document';
      setError(errorMessage);
      console.error('Error deleting document:', err);
      return false;
    } finally {
      setIsDeleting(false);
    }
  }, [currentDocument]);

  // Refresh documents (re-fetch current page)
  const refreshDocuments = useCallback(async () => {
    if (pagination) {
      await fetchDocuments({
        page: pagination.page,
        limit: pagination.limit,
      });
    }
  }, [fetchDocuments, pagination]);

  // Initial fetch on mount
  useEffect(() => {
    fetchDocuments();
  }, [fetchDocuments]);

  return {
    // Data
    documents,
    currentDocument,
    
    // Loading states
    isLoading,
    isFetching,
    isUpdating,
    isCreating,
    isDeleting,
    
    // Pagination
    pagination,
    
    // Error states
    error,
    
    // Actions
    fetchDocuments,
    fetchDocumentById,
    updateDocument,
    createDocument,
    deleteDocument,
    
    // Utility functions
    clearError,
    refreshDocuments,
  };
};

// Specialized hook for single document operations
export const useLegalDocument = (id: string) => {
  const [document, setDocument] = useState<LegalDocument | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchDocument = useCallback(async () => {
    if (!id) return;
    
    try {
      setIsLoading(true);
      setError(null);
      
      const response = await apiRequests.getLegalDocumentById(id);
      const doc: LegalDocument = response.data.data || response.data;
      setDocument(doc);
      
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch document';
      setError(errorMessage);
      console.error('Error fetching document:', err);
    } finally {
      setIsLoading(false);
    }
  }, [id]);
  const fetchDocumentById = useCallback(async (id: string) => {
    if (!id) return null;
    const response = await apiRequests.getLegalDocumentById(id);
    const doc: LegalDocument = response.data.data || response.data;
    setDocument(doc);
  }, [id]); 

  const updateDocument = useCallback(async (updates: Partial<LegalDocument>): Promise<LegalDocument | null> => {
    if (!id) return null;
    
    try {
      setIsUpdating(true);
      setError(null);
      
      // Get userId from localStorage or context
      const userId = JSON.parse(localStorage.getItem('user') || '{}').id || 'default';
      
      // Ensure the request body matches the required structure for updating a legal document
      // We'll merge the provided updates with the required fields, using defaults if not present
      const body = {
        legalType: updates.legalType ?? "cookie_policy",
        title: updates.title ?? "cookie policy ",
        content: updates.content ?? "This privacy policy explains hgffgow we collect, use, and protect your personal data.",
        summary: updates.summary ?? "Overview of our privacy policy",
        status: updates.status ?? "published",
        version: updates.version ?? "1.0",
        effectiveDate: updates.effectiveDate ?? "2024-12-31T21:00:00.000Z",
        expiryDate: updates.expiryDate ?? "2025-12-31T21:00:00.000Z",
        reviewCycle: updates.reviewCycle ?? 12,
        metadata: updates.metadata ?? {
          author: "Legal Team",
          department: "Compliance"
        },
        notes: updates.notes ?? "First release of the privacy policy document.",
        requiresUserConsent: updates.requiresUserConsent ?? true,
        consentVersion: updates.consentVersion ?? "1.0",
        tags: updates.tags ?? ["privacy", "compliance", "policy"],
        attachments: updates.attachments ?? [
          {
            url: "https://example.com/docs/privacy_policy.pdf",
            size: 102400,
            type: "application/pdf",
            filename: "privacy_policy.pdf"
          }
        ]
      };
      const response = await apiRequests.updateLegalDocument(id, userId, body);
      console.log(response.data);
      const updatedDoc: LegalDocument = response.data.data || response.data;
      
      setDocument(updatedDoc);
      return updatedDoc;
      
    } catch (err:any) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update document';
      setError(errorMessage);
      console.log(err);
      console.error('Error updating document:', err.response.data);
      return null;
    } finally {
      setIsUpdating(false);
    }
  }, [id]);

  useEffect(() => {
    fetchDocument();
  }, [fetchDocument]);

  return {
    document,
    isLoading,
    isUpdating,
    error,
    fetchDocument,
    updateDocument,
    fetchDocumentById
  };
};
