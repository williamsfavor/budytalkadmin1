import { Heart, Verified } from "lucide-react";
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

export interface ParentComment {
  id: string;
  content: string;
  mentions: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  id: string;
  user: User;
  content: string;
  parentComment: ParentComment | null;
  mentions: string[];
  createdAt: string;
  updatedAt: string;
}






    export default function CommentComponent(props:Comment  ){

    const comment = props;

    return(
        <div  className="flex items-start mb-4">
        <div className="w-10 h-10 bg-gray-300 rounded-2xl mr-2"></div>
        <div className="flex-1">
          <div className="flex justify-between items-center">
            <div>
              <div className="font-bold text-md flex gap-1 items-center">
                <span>
                {comment.user.displayName}
                </span>
                <div>
                  <Verified className="fill-primary stroke-white"></Verified>
                </div>
                <span className="text-gray-400 text-xs">
                  {comment.createdAt}d
                </span>
              </div>
              <div className="text-gray-500 text-xs">{comment.parentComment?.content}</div>
            </div>
            
          </div>
          <p className="text-gray-700 mt-1 text-[14px]">{comment.content}</p>
          <div className="space-x-5 text-sm flex items-center mt-2">
                <span className="text-gray-400 font-bold">12h</span>
                <div className="text-pink-500 flex items-center gap-1">
                    <Heart className="fill-pink-500 stroke-transparent" size={18}></Heart>
                    <span>
                        {comment.parentComment?.mentions?.length} likes
                    </span>
                </div>
                <div className="gap-2 flex text-sm  items-center ">
                    <span className="hover:underline cursor-pointer">
                        Reply
                    </span>
                    <span className="w-[4px] h-[4px] rounded-full bg-gray-400"></span>
                    <span className="text-gray-400">
                        {comment.parentComment?.mentions?.length} replies
                    </span>
                    
                    </div>
          </div>
        </div>
      </div>
    );
}