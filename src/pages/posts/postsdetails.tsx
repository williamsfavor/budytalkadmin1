import CommentsIcon from "@/components/icons/comments";
import LikesIcon from "@/components/icons/likes";
import RepostIcon from "@/components/icons/repost";
import viewsIcon from "@/components/icons/views";
import PostComponent from "@/components/posts/postOutline";
import type { RootState } from "@/store/store";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

interface StatItem {
  icon: React.ComponentType;
  label: string;
  value: string;
  bgColor: string;
  textColor: string;
}

export default function PostDetails() {
  const [stats, setStats] = useState<StatItem[]>([
    {
      icon: viewsIcon,
      label: "Views",
      value: "30,000",
      bgColor: "bg-yellow-100/50",
      textColor: "text-yellow-800",
    },
    {
      icon: LikesIcon,
      label: "Likes",
      value: "400,000",
      bgColor: "bg-indigo-100/50",
      textColor: "text-indigo-800",
    },
    {
      icon: CommentsIcon,
      label: "Comments",
      value: "40",
      bgColor: "bg-pink-100/50",
      textColor: "text-pink-800",
    },
    {
      icon: RepostIcon,
      label: "Reposted",
      value: "4000",
      bgColor: "bg-teal-100/50",
      textColor: "text-teal-800",
    },
  ]);

  const { postDetails } = useSelector((item: RootState) => item.postview);

  useEffect(() => {
    if (!postDetails) return;
    
    const newdata = stats.map((item) => {
      if (item.label === "Likes") {
        return { ...item, value: postDetails.totalLikes?.toString() || "0" };
      } else if (item.label === "Comments") {
        return { ...item, value: postDetails.totalComments?.toString() || "0" };
      } else if (item.label === "Reposted") {
        return { ...item, value: postDetails.totalRetweets?.toString() || "0" };
      }
      return item;
    });
    setStats(newdata);
  }, [postDetails]);

  return (
    <div className="w-full space-y-6">
      {/* stats */}
      <div className="py-4">
        <div className="flex space-x-4">
          {stats.length !== 0 ? (
            stats.map((stat: StatItem) => (
              <div
                key={stat.label}
                className={`flex items-center p-3 w-1/3 py-6.5 pl-7 gap-4 rounded-3xl ${stat.bgColor}`}
              >
                <stat.icon />
                <div className="space-y-1">
                  <div className="font-medium text-gray-500">{stat.label}</div>
                  <div className="text-2xl font-bold text-gray-700">
                    {stat.value}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <></>
          )}
        </div>
      </div>

      <PostComponent />
    </div>
  );
}