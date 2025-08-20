import { apiRequests } from "@/utils/http";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { SortingState } from "@tanstack/react-table";
import type { PaginationInterface } from "../posts/posts";

export interface User {
  id: string;
  email: string;
  user_name: string | null;
  firstName: string;
  lastName: string;
  country: string | null;
  position: string | null;
  company: string | null;
  role: string;
  about: string | null;
  userBio: string | null;
  birthDate: string | null;
  profilePhotoUrl: string | null;
  gender: string | null;
  coverPhotoUrl: string | null;
  phone_Number: string | null;
  location: string | null;
  userHeadline: string | null;
  username: string | null;
  currentPosition: string | null;
  industry: string | null;
  websiteUrl: string | null;
  fcm_token: string | null;
  authenticationSource: string;
  isSuspended: boolean | null;
  warning_count: number | null;
  isVerified: boolean | null;
  suspension_reason: string | null;
  suspensionUntil: string | null;
  is_online: boolean;
  last_seen: string | null;
  adminRole: string;
  dateCreated: string;
  headLine: string | null;
  city: string | null;
}

export interface UserTableState {
  usersList: Array<User>;
  usersSorting: SortingState;
  usersRowSelection: Record<string, boolean>;
  usersLoadingData: boolean;
  usersStatusFilter: string;
  usersFiltersOn: boolean;
  usersCurrentTab: number;
  usersOnlineStatus: boolean | null;
  requestError: string | null;
  dataList: User[];
  pagination: PaginationInterface | null;
}

const initialState: UserTableState = {
  usersList: [],
  usersSorting: [],
  usersRowSelection: {},
  usersLoadingData: false,
  usersStatusFilter: "All",
  usersOnlineStatus: null,
  usersFiltersOn: false,
  usersCurrentTab: 1,
  requestError: null,
  dataList: [],
  pagination: null,
};

export const fetchUsers = createAsyncThunk<any, any, { rejectValue: string }>(
  "allusers/fetchUsers",
  async ({ page }, { rejectWithValue }) => {
    try {
      const response = await apiRequests.getUsers(page);
      if (response.status !== 200) throw new Error("Failed to fetch Users");
      return response.data;
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error ? error.message : "Unknown error occured";
      return rejectWithValue(errorMessage);
    }
  }
);

const usersSlice = createSlice({
  name: "allusers",
  initialState,
  reducers: {
    usersSetRowSelection: (state, action) => {
      // console.log(action.payload);
      state.usersRowSelection = { ...action.payload };
    },

    usersSetSorting: (state, action) => {
      state.usersSorting = [...action.payload];
    },
    usersSetStatusFilter: (state, action) => {
      state.usersStatusFilter = action.payload;
      state.usersFiltersOn = state.usersStatusFilter === "All";
    },
    usersChangeTab: (state, action) => {
      state.usersCurrentTab = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.usersLoadingData = true;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.requestError = null;

        const results = action.payload.data || [];
        state.pagination = action.payload["meta"] ?? {
          total: 0,
          page: 1,
          limit: 10,
          totalPages: 1,
        };
        // console.log(results);
        state.dataList = results;

        state.usersList = results.map((item: Record<string, unknown>) => {
          return {
            id: item["id"] as User["id"],
            email: item["email"] as User["email"],
            user_name: item["user_name"] as User["user_name"],
            firstName: item["firstname"] as User["firstName"],
            lastName: item["lastName"] as User["lastName"],
            country: item["country"] as User["country"],
            position: item["position"] as User["position"],
            company: item["company"] as User["company"],
            role: item["role"] as User["role"],
            about: item["about"] as User["about"],
            userBio: item["userBio"] as User["userBio"],
            birthDate: item["birthDate"] as User["birthDate"],
            profilePhotoUrl: item["profilePhotoUrl"] as User["profilePhotoUrl"],
            gender: item["gender"] as User["gender"],
            coverPhotoUrl: item["coverPhotoUrl"] as User["coverPhotoUrl"],
            phone_Number: item["phone_Number"] as User["phone_Number"],
            location: item["location"] as User["location"],
            userHeadline: item["userHeadline"] as User["userHeadline"],
            username: item["username"] as User["username"],
            currentPosition: item["currentPosition"] as User["currentPosition"],
            industry: item["industry"] as User["industry"],
            websiteUrl: item["websiteUrl"] as User["websiteUrl"],
            fcm_token: item["fcm_token"] as User["fcm_token"],
            authenticationSource: item[
              "authenticationSource"
            ] as User["authenticationSource"],
            isSuspended: item["isSuspended"] as User["isSuspended"],
            warning_count: item["warning_count"] as User["warning_count"],
            isVerified: item["isVerified"] as User["isVerified"],
            suspension_reason: item[
              "suspension_reason"
            ] as User["suspension_reason"],
            suspensionUntil: item["suspensionUntil"] as User["suspensionUntil"],
            is_online: item["is_online"] as User["is_online"],
            last_seen: item["last_seen"] as User["last_seen"],
            adminRole: item["adminRole"] as User["adminRole"],
            dateCreated: item["dateCreated"] as User["dateCreated"],
            headLine: item["headLine"] as User["headLine"],
            city: item["city"] as User["city"],
          };
        });

        state.usersLoadingData = false;
      })
      .addCase(fetchUsers.rejected, (state) => {
        state.usersLoadingData = false;
        state.requestError = "Failed to fetch users";
      });
  },
});

export const {
  usersSetRowSelection,
  usersSetSorting,
  usersSetStatusFilter,
  usersChangeTab,
} = usersSlice.actions;
export default usersSlice.reducer;
