import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { SortingState } from "@tanstack/react-table";
import { apiRequests } from "@/utils/http";

export enum LegalDocumentType {
  PRIVACY_POLICY = 'privacy_policy',
  USER_AGREEMENT = 'user_agreement',
  TRUSTED_AT_ETHICAL_CODE = 'trusted_at_ethical_code',
  CHILD_SAFETY_STANDARD_POLICY = 'child_safety_standard_policy',
  COOKIE_POLICY = 'cookie_policy'
}

export enum LegalDocumentStatus {
  DRAFT = 'draft',
  PUBLISHED = 'published',
  ARCHIVED = 'archived',
  PENDING_REVIEW = 'pending_review'
}

export interface LegalDocument {
  id: string;
  legalType: LegalDocumentType;
  title: string;
  content: string;
  summary: string;
  status: LegalDocumentStatus;
  version: string;
  effectiveDate: string;
  expiryDate: string;
  lastReviewedDate: string | null;
  nextReviewDate: string;
  reviewCycle: number;
  metadata: {
    author: string;
    department: string;
  };
  changeLog: Record<string, unknown> | null;
  createdBy: string | null;
  updatedBy: string | null;
  approvedBy: string | null;
  approvalDate: string | null;
  rejectionReason: string | null;
  notes: string;
  isActive: boolean;
  requiresUserConsent: boolean;
  consentVersion: string;
  tags: string[];
  attachments: Array<{
    url: string;
    size: number;
    type: string;
    filename: string;
  }>;
  creator: string | null;
  updater: string | null;
  approver: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface PaginationInterface {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface LegalTableState {
  legalList: Array<LegalDocument>;
  legalSorting: SortingState;
  legalRowSelection: Record<string, boolean>;
  legalLoadingData: boolean;
  legalStatusFilter: string;
  legalFiltersOn: boolean;
  legalCurrentTab: number;
  legalError: string | null;
  legalSearchValue: string;
  dataList: LegalDocument[];
  pagination: PaginationInterface | null;
}

const initialState: LegalTableState = {
  legalList: [
    {
      id: "0e2bb5cb-b933-4525-a010-31da9cc9611a",
      legalType: LegalDocumentType.PRIVACY_POLICY,
      title: "Privacy Policy",
      content: "This privacy policy explains how we collect, use, and protect your personal data.",
      summary: "Overview of our privacy policy",
      status: LegalDocumentStatus.PUBLISHED,
      version: "1.0",
      effectiveDate: "2024-12-31T21:00:00.000Z",
      expiryDate: "2025-12-31T21:00:00.000Z",
      lastReviewedDate: null,
      nextReviewDate: "2025-08-28T21:43:49.161Z",
      reviewCycle: 12,
      metadata: {
        author: "Legal Team",
        department: "Compliance"
      },
      changeLog: null,
      createdBy: null,
      updatedBy: null,
      approvedBy: null,
      approvalDate: null,
      rejectionReason: null,
      notes: "First release of the privacy policy document.",
      isActive: true,
      requiresUserConsent: true,
      consentVersion: "1.0",
      tags: ["privacy", "compliance", "policy"],
      attachments: [
        {
          url: "https://example.com/docs/privacy_policy.pdf",
          size: 102400,
          type: "application/pdf",
          filename: "privacy_policy.pdf"
        }
      ],
      creator: null,
      updater: null,
      approver: null,
      createdAt: "2025-08-16T18:43:51.259Z",
      updatedAt: "2025-08-16T18:43:51.259Z"
    },
    {
      id: "9b59ff2d-46ee-41a5-a3f4-c361298ff8fe",
      legalType: LegalDocumentType.USER_AGREEMENT,
      title: "User Agreement",
      content: "This privacy policy explains how we collect, use, and protect your personal data.",
      summary: "Overview of our privacy policy",
      status: LegalDocumentStatus.PUBLISHED,
      version: "1.0",
      effectiveDate: "2024-12-31T21:00:00.000Z",
      expiryDate: "2025-12-31T21:00:00.000Z",
      lastReviewedDate: null,
      nextReviewDate: "2025-08-29T17:40:49.154Z",
      reviewCycle: 12,
      metadata: {
        author: "Legal Team",
        department: "Compliance"
      },
      changeLog: null,
      createdBy: null,
      updatedBy: null,
      approvedBy: null,
      approvalDate: null,
      rejectionReason: null,
      notes: "First release of the privacy policy document.",
      isActive: true,
      requiresUserConsent: true,
      consentVersion: "1.0",
      tags: ["privacy", "compliance", "policy"],
      attachments: [
        {
          url: "https://example.com/docs/privacy_policy.pdf",
          size: 102400,
          type: "application/pdf",
          filename: "privacy_policy.pdf"
        }
      ],
      creator: null,
      updater: null,
      approver: null,
      createdAt: "2025-08-17T14:40:51.326Z",
      updatedAt: "2025-08-17T14:40:51.326Z"
    },
    {
      id: "966f05d2-cf32-4b66-bd66-0189ff85131e",
      legalType: LegalDocumentType.TRUSTED_AT_ETHICAL_CODE,
      title: "trusted at ethitical",
      content: "This privacy policy explains how we collect, use, and protect your personal data.",
      summary: "Overview of our privacy policy",
      status: LegalDocumentStatus.PUBLISHED,
      version: "1.0",
      effectiveDate: "2024-12-31T21:00:00.000Z",
      expiryDate: "2025-12-31T21:00:00.000Z",
      lastReviewedDate: null,
      nextReviewDate: "2025-08-29T17:41:34.128Z",
      reviewCycle: 12,
      metadata: {
        author: "Legal Team",
        department: "Compliance"
      },
      changeLog: null,
      createdBy: null,
      updatedBy: null,
      approvedBy: null,
      approvalDate: null,
      rejectionReason: null,
      notes: "First release of the privacy policy document.",
      isActive: true,
      requiresUserConsent: true,
      consentVersion: "1.0",
      tags: ["privacy", "compliance", "policy"],
      attachments: [
        {
          url: "https://example.com/docs/privacy_policy.pdf",
          size: 102400,
          type: "application/pdf",
          filename: "privacy_policy.pdf"
        }
      ],
      creator: null,
      updater: null,
      approver: null,
      createdAt: "2025-08-17T14:41:36.422Z",
      updatedAt: "2025-08-17T14:41:36.422Z"
    },
    {
      id: "882c5a85-d164-444a-8b32-36ad81f8903a",
      legalType: LegalDocumentType.CHILD_SAFETY_STANDARD_POLICY,
      title: "Child safety ",
      content: "This privacy policy explains how we collect, use, and protect your personal data.",
      summary: "Overview of our privacy policy",
      status: LegalDocumentStatus.PUBLISHED,
      version: "1.0",
      effectiveDate: "2024-12-31T21:00:00.000Z",
      expiryDate: "2025-12-31T21:00:00.000Z",
      lastReviewedDate: null,
      nextReviewDate: "2025-08-29T17:43:01.095Z",
      reviewCycle: 12,
      metadata: {
        author: "Legal Team",
        department: "Compliance"
      },
      changeLog: null,
      createdBy: null,
      updatedBy: null,
      approvedBy: null,
      approvalDate: null,
      rejectionReason: null,
      notes: "First release of the privacy policy document.",
      isActive: true,
      requiresUserConsent: true,
      consentVersion: "1.0",
      tags: ["privacy", "compliance", "policy"],
      attachments: [
        {
          url: "https://example.com/docs/privacy_policy.pdf",
          size: 102400,
          type: "application/pdf",
          filename: "privacy_policy.pdf"
        }
      ],
      creator: null,
      updater: null,
      approver: null,
      createdAt: "2025-08-17T14:43:03.639Z",
      updatedAt: "2025-08-17T14:43:03.639Z"
    },
    {
      id: "6acd463c-2ebe-4486-8756-3da5d85d64ab",
      legalType: LegalDocumentType.COOKIE_POLICY,
      title: "cookie policy ",
      content: "This privacy policy explains how we collect, use, and protect your personal data.",
      summary: "Overview of our privacy policy",
      status: LegalDocumentStatus.PUBLISHED,
      version: "1.0",
      effectiveDate: "2024-12-31T21:00:00.000Z",
      expiryDate: "2025-12-31T21:00:00.000Z",
      lastReviewedDate: null,
      nextReviewDate: "2025-08-29T17:43:45.097Z",
      reviewCycle: 12,
      metadata: {
        author: "Legal Team",
        department: "Compliance"
      },
      changeLog: null,
      createdBy: null,
      updatedBy: null,
      approvedBy: null,
      approvalDate: null,
      rejectionReason: null,
      notes: "First release of the privacy policy document.",
      isActive: true,
      requiresUserConsent: true,
      consentVersion: "1.0",
      tags: ["privacy", "compliance", "policy"],
      attachments: [
        {
          url: "https://example.com/docs/privacy_policy.pdf",
          size: 102400,
          type: "application/pdf",
          filename: "privacy_policy.pdf"
        }
      ],
      creator: null,
      updater: null,
      approver: null,
      createdAt: "2025-08-17T14:43:48.915Z",
      updatedAt: "2025-08-17T14:43:48.915Z"
    }
  ],
  legalError: null,
  legalSorting: [],
  legalRowSelection: {},
  legalLoadingData: false,
  legalStatusFilter: "All",
  legalFiltersOn: false,
  legalCurrentTab: 1,
  legalSearchValue: "",
  dataList: [],
  pagination: null,
};

export const fetchLegalContent = createAsyncThunk<any, any, { rejectValue: string }>(
  "all_legal/fetchLegal",
  async ({ page }, { rejectWithValue }) => {
    try {
      const response = await apiRequests.getPosts(page);
      if (response.status !== 200) throw new Error("Failed to fetch posts");
      // console.log(response.data);
      return response.data;
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error ? error.message : "Unknown error occurred";
      return rejectWithValue(errorMessage);
    }
  }
);

const legalSlice = createSlice({
  name: "all_legal",
  initialState,
  reducers: {
    legalSetRowSelection: (state, action) => {
      state.legalRowSelection = { ...action.payload };
    },

    legalSetSorting: (state, action) => {
      state.legalSorting = [...action.payload];
    },
    legalSetStatusFilter: (state, action) => {
      state.legalStatusFilter = action.payload;
      state.legalFiltersOn = state.legalStatusFilter === "All";
    },
    legalChangeTab: (state, action) => {
      state.legalCurrentTab = action.payload;
    },
    setSearchValue: (state, action) => {
      state.legalSearchValue = action.payload;
    },
    updateLegalDocument: (state, action) => {
      const { id, updates } = action.payload;
      const index = state.legalList.findIndex(doc => doc.id === id);
      if (index !== -1) {
        state.legalList[index] = { ...state.legalList[index], ...updates };
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchLegalContent.pending, (state) => {
        // state.pagination =null;
        state.legalLoadingData = true;
      })
      .addCase(fetchLegalContent.fulfilled, (state, action) => {
        state.legalError = null;

        // Add null checks to prevent the error
        const results = action.payload.data.data || [];

        // if(typeof(results) !== 'object')
        // console.log(results);
        state.dataList = results;
        state.pagination = action.payload.data["meta"] || {
          total: 0,
          page: 1,
          limit: 10,
          totalPages: 1,
        };

        state.legalList = results.map((item: Record<string, unknown>) => {
          return item as unknown as LegalDocument;
        });
        // state.postsList = [];
        state.legalLoadingData = false;
      })
      .addCase(fetchLegalContent.rejected, (state) => {
        state.legalLoadingData = false;
        state.legalError = "Failed to fetch posts";
      });
  },
});

export const {
  legalSetRowSelection,
  legalSetSorting,
  setSearchValue,
  legalSetStatusFilter,
  legalChangeTab,
  updateLegalDocument,
} = legalSlice.actions;
export default legalSlice.reducer;
