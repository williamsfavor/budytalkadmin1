import { apiRequests } from "@/utils/http";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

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
  content: string;
  postType: 'text' | 'image' | 'video' | 'poll';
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
  otherAttachments: string[] | null;
  pollId: string | null;
  originalPostId: string | null;
  retweetComment: string | null;
  isRetweet: boolean;
  visibility: 'Everyone' | 'Followers' | 'OnlyMe';
  createdAt: string;
  updatedAt: string;
  media: string[] | null;
}

export interface PostReport {
  id: string;
  post: Post;
  user: User;
  reason: string;
  notes: string;
  attachments: string[];
  createdAt: string;
  status: 'Pending' | 'Reviewed' | 'Rejected';
}

export default function ContentDetails() {
  const { id } = useParams();
  const [post, setPost] = useState<PostReport | null>(null);
  const navigate = useNavigate();
  const fetchPost = async () => {
    const response = await apiRequests.getContentReportById(id || "");
    setPost(response.data.data);
  }

  useEffect(() => {
    fetchPost();
  }, [id]);

  if (!post) {
    return <div>Loading...</div>;
  }

  return (
    <div className="flex gap-8">
      <div className="bg-white flex w-[60%]  flex-row rounded-[8px] gap-8 shadow-[var(--shadow-lg-up)] p-5 ">
        <div className="w-full mx-auto flex gap-8">
          <div className="w-full pr-6">
            {/* Post Header */}
            <div className="flex  items-center justify-between mb-2">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gray-300 rounded-lg mr-2"></div>
                <div>
                  <div className="font-semibold">
                    {post.user.displayName} ·{" "}
                    <span className="text-xs text-gray-400">{post.createdAt}</span>{" "}
                  </div>
                  <div className="text-gray-500 text-sm">{post.post.postType} </div>
                </div>
              </div>
              <span className="text-purple-600 hover:underline text-sm">
                View Profile
              </span>
            </div>

            {/* Post Content */}
            <div className="mb-4 space-y-6">
              <p className=" whitespace-break-spaces text-primary2/60 leading-7.5">
                {post.post.content}
              </p>

              <div className="bg-white shadow rounded-lg">
                {post.post.media?.[0] && (
                  <img
                    src={post.post.media[0]}
                    alt={post.post.postType}
                    className="w-full bg-gray-200 h-48 object-cover rounded"
                  />
                )}
                <div className="p-2">
                  <div className="text-sm text-gray-500 ">{post.post.postType}</div>
                </div>
              </div>
            </div>

            <div className="py-4 w-full flex justify-end " onClick={() => {
              navigate(`/posts/details/${post.post.id}`);
            }}>
              <p className="font-bold text-primary2 w-auto">view post details</p>
            </div>
          </div>
        </div>
      </div>

      {/* report details */}
      <div className="w-[40%] shadow-[var(--shadow-lg-up)] mx-auto bg-white rounded-lg overflow-hidden">
        {/* Header */}
        <div className="bg-white px-6 py-4">
          <h1 className="text-xl font-bold text-gray-900 uppercase tracking-wide">
            Report Detail
          </h1>
        </div>

        {/* Report Information */}
        <div className="p-6 space-y-1 text-sm">
          <div className="flex gap-16 items-center py-3">
            <span className="text-gray-600 ">Report Reason</span>
            <span className="text-gray-900 text-xs">{post.reason}</span>
          </div>

          <div className="flex gap-10 items-center py-3">
            <span className="text-gray-600 font-medium">Number of reports</span>
            <span className="text-gray-900 font-semibold text-xs">3</span>
          </div>

          <div className="flex gap-20 items-center py-3">
            <span className="text-gray-600">Reported on</span>
            <span className="text-gray-900 text-xs ">{post.createdAt}</span>
          </div>

          <div className="flex gap-20 items-center py-3">
            <span className="text-gray-600 font-medium">Reported by</span>
            <span className="text-gray-900 font-semibold text-xs">{post.user.displayName}</span>
          </div>

          <div className="py-3 flex gap-20">
            <span className="text-gray-600 font-medium block mb-2">
              Report's comment
            </span>
            <p className="text-gray-900 text-xs leading-relaxed">
              {post.notes}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="p-6 space-y-3">
          <div className="w-full bg-red-500 hover:bg-red-600 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200">
            Delete Post
          </div>

          <div className="w-full bg-orange-400 hover:bg-orange-500 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200">
            Warn User
          </div>

          <div className="w-full bg-red-300 hover:bg-red-400 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200">
            Dismiss Report
          </div>
        </div>
      </div>
    </div>
  );
}