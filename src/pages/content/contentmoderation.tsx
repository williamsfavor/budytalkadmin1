import ContentDashboard from "@/components/content/contentboard";
import ContentTable from "@/components/content/contenttable";
import CustomInput from "@/components/ui/inputComp";
import PaginationComponent from "@/components/ui/pagination";
import { apiRequests } from "@/utils/http";
import { ChevronDown, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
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

export default function ContentModeration(){



      const [posts, setPosts] = useState<PostReport[]>([]);
   

      const fetchPosts = async () => {
        try {
          const response = await apiRequests.getContentReports();
          setPosts(response.data.data);
        } catch (error) {
          console.error(error);
        }
      }

      useEffect(() => {
        fetchPosts();
      }, []);

        return (
            <>
            <ContentDashboard/>

            <div className="w-full h-auto space-y-4">
     


          {/* table */}
        <div className="w-full h-auto bg-white px-6 py-7 shadow-[var(--shadow-lg-up)] min-h-[20vh] rounded-[8px]">
          <div className="w-full flex justify-between items-center">
            {/* search */}
            <div className="w-[45%] flex items-center gap-4 justify-between">
                {/* heading */}
            

        
              <div className="w-[80%]">
                <CustomInput
                  parentStyle={true}
                  customStyle="h-[30px] w-full border-gray-300"
                  placeholder="search..."
                  inputType="search"
                  iconPosition="left"
                />
            
              </div>
            </div>

            {/* filter */}
            <div className="flex items-center space-x-4">
              <span className="text-gray-700 font-bold">Filter By</span>
              <div className="flex text-sm text-gray-500">

                <div className="relative">
                    <select className="border border-gray-300  px-5 py-1 appearance-none pr-8">
                    <option>Date</option>
                    {/* Add more options as needed */}
                    </select>
                    <ChevronDown
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
                    size={16}
                    />
                </div>
                <div className="relative flex items-center">
                    <select className="border border-gray-300 px-4 pr-8 py-1 appearance-none">
                    <option>Status</option>
                    {/* Add more options as needed */}
                    </select>
                    <ChevronDown
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
                    size={16}
                    />
                </div>

                <span className="flex items-center text-red-500 border border-gray-300 hover:text-red-700 font-semibold  text-sm px-3 py-1">
                    <RotateCcw className="mr-1" size={16} />
                    Reset Filter
                </span>
              </div>

            </div>
          </div>
          {/* users table */}
          <div className="mt-8 px-5">
            <ContentTable posts={posts}/>
          </div>
          {/* pagination */}
          <div className="py-4">
            <PaginationComponent
              total={100}
              page={1}
              limit={10}
              totalPages={10}
              isLoading={false}
              onPageChange={(page) => console.log('Page changed to:', page)}
            />
          </div>
           
          </div>

            </div>
            </>
        );
    }
  


  
  
    