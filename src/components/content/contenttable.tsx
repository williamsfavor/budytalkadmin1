import { useState } from "react";
import { Link } from "react-router-dom";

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

interface TableUser {
  id: string;
  name: string;
  contentType: string;
  reportedOn: string;
  status: string;
  reason: string;
  content: string;
}

const ContentTable: React.FC<{posts:PostReport[]}> = ({posts}) => {
  const [selectAll, setSelectAll] = useState(false);
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);

  const users: TableUser[] = posts?.map((post:PostReport)=>{
    return {
      id: post.id,
      name: post.user.displayName,
      contentType: post.post.postType,
      reportedOn: post.createdAt,
      status: post.status,
      reason: post.reason,
      content: post.post.content
    }
  })

  // handle select all
  const handleSelectAll = () => {
    const newSelectAll = !selectAll;
    setSelectAll(newSelectAll);
    if (newSelectAll) {
      setSelectedUsers(users?.map((user:TableUser)=> user.id) || []);
    } else {
      setSelectedUsers([]);
    }
  };

  const handleRowSelect = (id:string) => {
    setSelectedUsers((prev:string[]) =>
      prev.includes(id) ? prev.filter((userId:string) => userId !== id) : [...prev, id]
    );
    setSelectAll(users.length === selectedUsers.length + 1);
  };

  return (
    <div className="overflow-x-auto">
      <div className="min-w-full">
        {/* Header */}
        <div className="bg-gray-100 flex items-center text-left font-semibold mb-2 p-2">
          <div className="w-1/12 px-2 py-2.5 flex items-center justify-center">
            <input
              type="checkbox"
              className="form-checkbox"
              checked={selectAll}
              onChange={handleSelectAll}
            />
          </div>
          <div className="w-2/12 px-2 flex items-center">Content Type</div>
          <div className="w-2/12 px-2 flex items-center justify-center">Name</div>
          <div className="w-2/12 px-2 flex items-center justify-center">Content</div>
          <div className="w-2/12 px-2 flex items-center justify-center">Reason</div>
          <div className="w-2/12 px-2 flex items-center justify-center">Reported On</div>
          <div className="w-1/12 px-2 flex items-center justify-center">Status</div>
          <div className="w-2/12 px-2 flex items-center justify-center">Actions</div>
        </div>

        {/* Rows */}
        {users?.map((user) => (
          <div
            key={user.id}
            className={`flex text-left text-sm p-2 py-3.5 hover:bg-gray-50 rounded-xl`}
          >
            <div className="w-1/12 px-2 flex items-center justify-center">
              <input
                type="checkbox"
                className="form-checkbox"
                checked={selectedUsers.includes(user.id)}
                onChange={() => handleRowSelect(user.id)}
              />
            </div>
            <div className="w-2/12 px-2 flex items-center justify-center">{user.contentType}</div>
            
            <div className="w-2/12 flex items-center gap-2 justify-center">
              <div className="w-[26px] h-[26px] bg-gray-200 rounded-full"></div>
              <span className="w-auto overflow-hidden whitespace-nowrap text-ellipsis">
                {user.name}
              </span>
            </div>
            
            <div className="w-2/12 px-2 flex items-center justify-center">
              <span className="truncate max-w-[120px]" title={user.content}>
                {user.content.length > 50 ? `${user.content.substring(0, 50)}...` : user.content}
              </span>
            </div>
            
            <div className="w-2/12 px-2 flex items-center justify-center">
              <span className="truncate max-w-[120px]" title={user.reason}>
                {user.reason.length > 30 ? `${user.reason.substring(0, 30)}...` : user.reason}
              </span>
            </div>
            
            <div className="w-2/12 px-2 flex items-center justify-center">
              {new Date(user.reportedOn).toLocaleDateString()}
            </div>
            
            <div className="w-1/12 px-2 flex items-center justify-center">
              <span className={`inline-flex items-center ${user.status === "Reviewed" ? "text-green-700 bg-green-100" : user.status === "Rejected" ? "text-red-700 bg-red-100" : "text-orange-700 bg-orange-100"} pl-2 px-3 py-1 w-[80%] flex items-center justify-start rounded text-xs`}>
                {user.status}
              </span>
            </div>
            
            <div className="w-2/12 px-2 flex items-center justify-center">
              <Link to={`/content-moderation/details/${user.id}`} className="w-full flex items-center justify-center">
                <p className="text-primary px-4 text-sm py-1 rounded-full">View details</p>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContentTable;