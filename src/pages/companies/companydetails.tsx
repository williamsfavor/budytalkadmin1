import CompanyDashboard from "@/components/companies/companydashboard";
import CompanyPosts from "@/components/posts/details/companyPosts";

export default function CompanyDetails(){
    return(
        <>
        <div className=" h-auto p-6 px-0 space-y-4">

            <CompanyDashboard></CompanyDashboard>
            <CompanyPosts></CompanyPosts>
        </div>

        </>
    );
}