import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { SortingState } from "@tanstack/react-table";
import { apiRequests } from "@/utils/http";

export interface Posts {
  id: string;
  content: string;
  postType: string;
  media: string | null;
  hashtags: string[];
  mentions: string[];
  isDeleted: boolean;
  isWarned: boolean;
  warningCount: number;
  isActive: boolean;
  location: string | null;
  isSuspended: boolean;
  reportedAt: string | null;
  reportedBy: string | null;
  reportedReason: string | null;
  reportedStatus: string | null;
  reportedNotes: string | null;
  isMarkedSpam: boolean;
  isMarkedOffensive: boolean;
  isMarkedNsfw: boolean;
  isMarkedOther: boolean;
  otherReason: string | null;
  otherNotes: string | null;
  totalLikes: number;
  totalComments: number;
  totalRetweets: number;
  otherAttachments: string | null;
  pollId: string | null;
  originalPostId: string | null;
  retweetComment: string | null;
  isRetweet: boolean;
  visibility: string;
  createdAt: string;
  updatedAt: string;
}

export interface PaginationInterface {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface PostsTableState {
  postsList: Array<Posts>;
  postsSorting: SortingState;
  postsRowSelection: Record<string, boolean>;
  postsLoadingData: boolean;
  postsStatusFilter: string;
  postsFiltersOn: boolean;
  postsCurrentTab: number;
  postError: string | null;
  postSearchValue: string;
  dataList: Posts[];
  pagination: PaginationInterface | null;
}

const initialState: PostsTableState = {
  postsList: [],
  postError: null,
  postsSorting: [],
  postsRowSelection: {},
  postsLoadingData: true,
  postsStatusFilter: "All",
  postsFiltersOn: false,
  postsCurrentTab: 1,
  postSearchValue: "",
  dataList: [],
  pagination: null,
};

export const fetchPosts = createAsyncThunk<any, any, { rejectValue: string }>(
  "allposts/fetchPosts",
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

const postsSlice = createSlice({
  name: "allposts",
  initialState,
  reducers: {
    postsSetRowSelection: (state, action) => {
      state.postsRowSelection = { ...action.payload };
    },

    postsSetSorting: (state, action) => {
      state.postsSorting = [...action.payload];
    },
    postsSetStatusFilter: (state, action) => {
      state.postsStatusFilter = action.payload;
      state.postsFiltersOn = state.postsStatusFilter === "All";
    },
    postsChangeTab: (state, action) => {
      state.postsCurrentTab = action.payload;
    },
    setSearchValue: (state, action) => {
      state.postSearchValue = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        // state.pagination =null;
        state.postsLoadingData = true;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.postError = null;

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

        state.postsList = results.map((item: Record<string, unknown>) => {
          return {
            id: item["id"] as string,
            content: item["content"] as string,
            postType: item["postType"] as string,
            media: item["media"] as string | null,
            hashtags: item["hashtags"] as string[],
            mentions: item["mentions"] as string[],
            isDeleted: item["isDeleted"] as boolean,
            isWarned: item["isWarned"] as boolean,
            warningCount: item["warningCount"] as number,
            isActive: item["isActive"] as boolean,
            location: item["location"] as string | null,
            isSuspended: item["isSuspended"] as boolean,
            reportedAt: item["reportedAt"] as string | null,
            reportedBy: item["reportedBy"] as string | null,
            reportedReason: item["reportedReason"] as string | null,
            reportedStatus: item["reportedStatus"] as string | null,
            reportedNotes: item["reportedNotes"] as string | null,
            isMarkedSpam: item["isMarkedSpam"] as boolean,
            isMarkedOffensive: item["isMarkedOffensive"] as boolean,
            isMarkedNsfw: item["isMarkedNsfw"] as boolean,
            isMarkedOther: item["isMarkedOther"] as boolean,
            otherReason: item["otherReason"] as string | null,
            otherNotes: item["otherNotes"] as string | null,
            totalLikes: item["totalLikes"] as number,
            totalComments: item["totalComments"] as number,
            totalRetweets: item["totalRetweets"] as number,
            otherAttachments: item["otherAttachments"] as string | null,
            pollId: item["pollId"] as string | null,
            originalPostId: item["originalPostId"] as string | null,
            retweetComment: item["retweetComment"] as string | null,
            isRetweet: item["isRetweet"] as boolean,
            visibility: item["visibility"] as string,
            createdAt: item["createdAt"] as string,
            updatedAt: item["updatedAt"] as string,
          };
        });
        // state.postsList = [];
        state.postsLoadingData = false;
      })
      .addCase(fetchPosts.rejected, (state) => {
        state.postsLoadingData = false;
        state.postError = "Failed to fetch posts";
      });
  },
});

export const {
  postsSetRowSelection,
  postsSetSorting,
  setSearchValue,
  postsSetStatusFilter,
  postsChangeTab,
} = postsSlice.actions;
export default postsSlice.reducer;
