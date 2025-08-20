import type { ComponentType } from "react";
import { TrendingDown, TrendingUp } from "lucide-react";

export interface statsProp {
  stats: Array<statsInterface>;
}

export interface statsInterface {
  title: string;
  icon: ComponentType;
  numbers: string;
  rate: string;
  caption: string;
  class?: string;
  iconClass?: string;
  trend: boolean;
}

export default function StatsComponent(props: statsProp) {
  return (
    <div className="w-full flex space-x-4">
      {props.stats.map((item: statsInterface) => (
        <div
          key={item.numbers}
          className={`w-1/4 bg-gray-100 h-[145px] flex flex-col justify-between shadow-md  p-4 rounded-xl ${item.class}`}
        >
          <div className="flex w-full justify-between">
            <div className=" flex flex-col space-y-3">
              <span className="text-gray-600">{item.title}</span>

              <h1 className="font-bold text-2xl">{item.numbers}</h1>
            </div>

            <div>
              <item.icon></item.icon>
            </div>
          </div>

          <div className="w-full flex gap-2 items-center">
            <span>
              {item.trend ? (
                <TrendingUp className="stroke-green-500"></TrendingUp>
              ) : (
                <TrendingDown className="stroke-red-500"></TrendingDown>
              )}
            </span>
            <span className="text-xs">
              {item.rate} {item.caption}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
