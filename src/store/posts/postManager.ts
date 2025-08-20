import { createSlice } from "@reduxjs/toolkit";
import type { Comment } from "@/components/comments/comment";

export interface User {
    userId: string;
    username: string | null;
    displayName: string;
    avatar: string | null;
    isDeleted: boolean;
    isWarned: boolean;
    warningCount: number;
    isActive: boolean;
    location: string | null;
    isSuspended: boolean;
    suspendedUntil: string | null;
    createdAt: string;
    updatedAt: string;
  }
  
  export interface Post {
    id: string;
    user: User;
    content: string;
    postType: 'text' | 'image' | 'video' | 'poll'; // Expand as needed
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
    otherAttachments: string[] | null; // Can adjust type if structured
    pollId: string | null;
    originalPostId: string | null;
    retweetComment: string | null;
    isRetweet: boolean;
    visibility: 'Everyone' | 'Followers' | 'OnlyMe'; // Adjust if more options
    createdAt: string;
    updatedAt: string;
    media: string[] | null; // Can be an array of URLs or a Media type
  }
  
export interface PostInterface {
  postDetails: Post |null;
  postComments:Comment[];
  postID:string;
  postDetailsLoading:boolean;
}

const initialState:PostInterface = {
    postDetails:null,
    postComments:[],
    postID:'',
    postDetailsLoading:true

};



const singlePostSLice = createSlice({
    name: 'postmanager',
    initialState,
    reducers: {
        setPost: (state, action: { payload: { post: Post } }) => {
            state.postDetails = action.payload.post;
            state.postID = action.payload.post.id;
        },
        setPostComments: (state, action: { payload: { comments: Comment[] } }) => {
            state.postComments = action.payload.comments;
        },
        setLoadingState:(state,action:{payload:{loading:boolean}})=>{
          state.postDetailsLoading = action.payload.loading;
        }
    }
})

export const {setPost,setPostComments,setLoadingState} = singlePostSLice.actions;
export default singlePostSLice.reducer;