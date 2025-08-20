import { Heart, Verified } from "lucide-react";
import type { Comment } from "./comment";

export default function ReplyComponent(props: Comment) {
  const comment = props;

  return (
    <div className="flex items-start mb-4">
      <div className="w-10 h-10 bg-gray-300 rounded-full mr-2"></div>
      <div className="flex-1">
        <div className="flex justify-between items-center">
          <div>
            <div className="font-bold text-md flex gap-1 items-center">
              <span>{comment.user.displayName}</span>
              <div>
                <Verified className="fill-primary stroke-white"></Verified>
              </div>
              <span className="text-gray-400 text-xs">{comment.createdAt}d</span>
            </div>
            <div className="text-gray-500 text-xs">{comment.parentComment?.content}</div>
          </div>
        </div>
        <p className="text-gray-700 mt-1 text-[14px]">{comment.content}</p>
        <div className="space-x-5 text-sm flex items-center mt-2">
          <span className="text-gray-400 font-bold">12h</span>
          <div className="text-pink-500 flex items-center gap-1">
            <Heart
              className="fill-pink-500 stroke-transparent"
              size={18}
            ></Heart>
            <span>2 likes</span>
          </div>
          <div className="t text-sm hover:underline">
            <span>Reply</span>
          </div>
        </div>
      </div>
    </div>
  );
}
