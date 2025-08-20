import DailyEngagements from "@/components/dashboard/dailyEngagements";
import GenderDistribution from "@/components/dashboard/genderDistribution";
import SocialMetrics from "@/components/dashboard/socialMetrics";
import StatsComponent, { type statsInterface } from "@/components/dashboard/stats";
import UserAnalyticsChart from "@/components/dashboard/userChart";
import UsersTable from "@/components/dashboard/userstable";
import BoxIcon from "@/components/icons/box";
import GraphIcon from "@/components/icons/graph";
import RecentIcon from "@/components/icons/recent";
import UserIcon from "@/components/icons/user";

import { Component, type ReactNode } from "react";





class DashBoard extends Component{

    
    render(): ReactNode {

        let n:Array<statsInterface> = [
            {
                title:'Total User',
                icon:UserIcon,
                numbers:'150,000',
                rate:'+3,200',
                caption:'Users this month',
                class:'bg-purple-500/10',
                iconClass:'bg-orange-500',
                trend:true
            },
            {
                title:'Active Users',
                icon:BoxIcon,
                numbers:'45,000',
                rate:'30%',
                caption:'Users in past week',
                class:'bg-green-500/10',
                iconClass:'bg-orange-500',
                trend:true
            },
            {
                title:'Total User',
                icon:GraphIcon,
                numbers:'500,000',
                rate:'10,500',
                caption:'Post this month',
                class:'bg-teal-500/10',
                trend:false

            },
            {
                title:'New Companies',
                icon:RecentIcon,
                numbers:'1,200',
                rate:'+45',
                caption:'New companies this week',
                class:'bg-orange-500/10',
                trend:true
            },
        ];

        return(
            <>
            
            
            <div className="flex flex-col gap-5 ">

                <StatsComponent stats={n}></StatsComponent>

                <div className="w-full flex gap-5">

                    <div className="w-3/4 h-auto p-6 flex items-center justify-center bg-white shadow-[var(--shadow-lg-up)] rounded-2xl">
                        <DailyEngagements></DailyEngagements>
                    </div>
                    <div className="w-2/4 h-auto p-6 bg-white shadow-[var(--shadow-lg-up)] rounded-2xl">
                        <SocialMetrics></SocialMetrics>
                    </div>

                </div>
                <div className="w-full flex gap-5">

                    <div className="w-3/4 h-auto p-6 bg-white shadow-[var(--shadow-lg-up)] rounded-2xl">
                        <UserAnalyticsChart></UserAnalyticsChart>
                    </div>
                    <div className="w-2/4 h-auto p-6 bg-white shadow-[var(--shadow-lg-up)] rounded-2xl">
                        <GenderDistribution></GenderDistribution>
                    </div>

                </div>
            </div>

            <UsersTable></UsersTable>
            </>

                
           
        );
    }
}

export default DashBoard;