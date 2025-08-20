import { useEffect, useState } from "react";
import CommentComponent, { type Comment } from "../comments/comment";
// import ReplyComponent from "../comments/repliescomponent";
import EngagementDashboard from "./engagements";
import { useSelector } from "react-redux";
import type { RootState } from "@/store/store";
import MediaGrid from "./details/photogrid";
import {
  setLoadingState,
  setPost,
  setPostComments,
} from "@/store/posts/postManager";
import { apiRequests } from "@/utils/http";
import { useDispatch } from "react-redux";
import { useSearchParams } from "react-router-dom";

const PostComponent = () => {
  const [showMore, setShowMore] = useState(false);
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const { postDetails, postComments, postDetailsLoading } = useSelector(
    (state: RootState) => state.postview
  );
  const id = searchParams.get('post')||'';
  
  function isLink(string: string | null | undefined): boolean {
    if (!string) return false;
    // Regular expression pattern for URL validation
    const urlPattern =
      /^(https?:\/\/)?([\w-]+\.[\w-]+(\.[\w-]+)*)(\/[\w-./?%&=]*)?$/;
    return urlPattern.test(string.trim());
  }

  function dateFormat(dateString: string) {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    const secondsInMinute = 60;
    const secondsInHour = secondsInMinute * 60;
    const secondsInDay = secondsInHour * 24;
    const secondsInWeek = secondsInDay * 7;

    if (diffInSeconds < secondsInHour) {
      const minutes = Math.floor(diffInSeconds / secondsInMinute);
      return `${minutes} minute${minutes !== 1 ? "s" : ""} ago`;
    } else if (diffInSeconds < secondsInDay) {
      const hours = Math.floor(diffInSeconds / secondsInHour);
      return `${hours} hour${hours !== 1 ? "s" : ""} ago`;
    } else if (diffInSeconds < secondsInWeek) {
      const days = Math.floor(diffInSeconds / secondsInDay);
      return `${days} day${days !== 1 ? "s" : ""} ago`;
    } else if (diffInSeconds < secondsInWeek * 3) {
      const weeks = Math.floor(diffInSeconds / secondsInWeek);
      return `${weeks} week${weeks !== 1 ? "s" : ""} ago`;
    } else {
      return date.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        year: "numeric",
      });
    }
  }

  const fetchPostDetails = async (id: string): Promise<boolean> => {
    dispatch(setLoadingState({ loading: true }));

    try {
      const response = await apiRequests.getPostById(id);
      const postComments = await apiRequests.getPostComments(id);
      dispatch(setPost({ post: response.data.data }));
      dispatch(setPostComments({ comments: postComments.data.data }));
      dispatch(setLoadingState({loading:false}));

      return true;
    } catch (error) {
      console.error(error);
      dispatch(setLoadingState({loading:false}));

      return false;
    }
  };
  // console.log(postDetails);
  useEffect(() => {
    if (id) {
      fetchPostDetails(id);
    }
  }, [id]);

  if (postDetailsLoading || !postDetails || !postDetails.user) {
    return (
      <>
        <div className="flex flex-row gap-5 rounded-[8px] h-[55vh] p-4">
          {/* Left Side: Post Details */}
          <div className="w-[50%] flex flex-col gap-4">
            {/* User Profile Section */}
            <div className="flex items-center gap-3">
              <div className="loading h-12 w-12 rounded-full bg-gray-100"></div>
              <div className="flex flex-col gap-2 w-[60%]">
                <div className="loading h-4 w-[40%] bg-gray-100 rounded"></div>
                <div className="loading h-3 w-[20%] bg-gray-100 rounded"></div>
              </div>
            </div>
            {/* Post Content */}
            <div className="loading h-[70%] w-full bg-gray-100 rounded-[9px] opacity-80"></div>
          </div>

          {/* Right Side: Comments */}
          <div className="w-[50%] flex flex-col gap-3">
            {[1,2, 3, 4, 5].map((n:number) => (
              <div key={n} className="flex items-start gap-3">
                <div className="loading h-8 w-8 rounded-full bg-gray-100"></div>
                <div className="flex flex-col gap-2 w-[80%]">
                  <div className="loading h-3 w-[30%] bg-gray-100 rounded"></div>
                  <div className="loading h-10 w-full bg-gray-100 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-4">
          <div className="loading h-10 w-[20%] bg-gray-100 rounded"></div>
          <div className="flex gap-4">
            <div className="loading h-40 w-[30%] bg-gray-100 rounded-[9px] opacity-80"></div>
            <div className="loading h-40 w-[30%] bg-gray-100 rounded-[9px] opacity-80"></div>
            <div className="loading h-40 w-[30%] bg-gray-100 rounded-[9px] opacity-80"></div>
          </div>
        </div>
      </>
    );
  }

  return (
    <div className=" flex flex-col rounded-[8px] gap-8 shadow-[var(--shadow-lg-up)] p-5 px-8">
      <div className="w-full  flex gap-8">
        <div className="w-[60%] pr-6">
          {/* Post Header */}
          <div className="flex  items-center justify-between mb-2">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-gray-300 rounded-lg mr-2 overflow-hidden">
                {postDetails.user.avatar && isLink(postDetails.user.avatar) && (
                  <img src={postDetails.user.avatar} alt="User avatar" />
                )}
              </div>
              <div>
                <div className="font-semibold">
                  {postDetails.user.username === null
                    ? postDetails.user.displayName
                    : postDetails.user.username}{" "}
                  ·{" "}
                  <span className="text-xs text-gray-400">
                    {dateFormat(postDetails.createdAt)}
                  </span>
                </div>
                <div className="text-gray-500 text-sm">
                  {postDetails.user.displayName}
                </div>
              </div>
            </div>
            <span className="text-purple-600 hover:underline text-sm">
              View Profile
            </span>
          </div>

          {/* Post Content */}
          <div className="mb-2 space-y-2">
            <p className="whitespace-break-spaces text-primary2/60 leading-7.5">
              {postDetails.content && postDetails.content.length > 200 ? (
                <>
                  {showMore
                    ? postDetails.content
                    : `${postDetails.content.slice(0, 400)}...`}
                  <button
                    className="text-purple-600 hover:underline ml-2"
                    onClick={() => setShowMore(!showMore)}
                  >
                    {showMore ? "Show Less" : "View More"}
                  </button>
                </>
              ) : (
                postDetails.content
              )}
            </p>
              
              <ul className="flex gap-2">
                {
               postDetails.hashtags != null  ?
                postDetails.hashtags.map((item)=>(
                  <>
                  <li key={item} className="text-primary cursor-pointer">
                    {item}
                  </li>
                  </>
                ))
                  :<></>
                }
              </ul>

              {/* mentions */}
              <ul className="flex gap-2">
                {
                   postDetails.mentions != null?
                postDetails.mentions.map((item)=>(
                  <>
                  <li key={item} className="bg-primary/10 text-sm py-1 text-primary/80 rounded-full px-3 cursor-pointer">
                    {item}
                  </li>
                  </>
                ))
                  :<></>
                }
              </ul>

              

            <MediaGrid postDetails={postDetails}></MediaGrid>
          </div>
        </div>

        {/* Comments Section */}
        <div className=" w-[45%] space-y-6 ">
          <div className="pl-12">
            <h3 className="text-lg font-semibold px-4 py-2 bg-white shadow-[var(--shadow-lg-up)] w-min rounded-lg">
              Comments
            </h3>
          </div>
          <div className="py-3 pb-0 px-4 pl-8 border-l border-l-gray-200">
            {postComments && postComments.length > 0 ? (
              postComments.map((comment: Comment) => (
                <div key={comment.id}>
                  <CommentComponent
                    id={comment.id}
                    user={comment.user}
                    content={comment.content}
                    parentComment={comment.parentComment}
                    mentions={comment.mentions}
                    createdAt={comment.createdAt}
                    updatedAt={comment.updatedAt}
                  ></CommentComponent>
                </div>
              ))
            ) : (
              <>
                <h1>No comments</h1>
              </>
            )}
          </div>
        </div>
      </div>

      <EngagementDashboard></EngagementDashboard>
    </div>
  );
};

export default PostComponent;
