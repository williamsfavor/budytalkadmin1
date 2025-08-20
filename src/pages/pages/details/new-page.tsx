import { ArrowLeft } from "lucide-react"
import { useNavigate } from "react-router-dom";
import MarkdownEditor from "@/components/ui/mymarkd";



export default function CreateNewPage(){

    const navigate = useNavigate();






    return(
        <div className="w-full h-auto py-4 px-4">

            <button onClick={()=>navigate("/legal-page")} className="flex text-gray-600 items-center gap-2 cursor-pointer">
                <ArrowLeft></ArrowLeft>
                <p>Back to Pages </p>
            </button>

            <div className="gap-2 flex flex-col mt-6">

                <p className="text-gray-600">Page title: </p>
                <input className="py-2 w-full border border-gray-400 rounded-md" type="text" />
            </div>

            <div className="gap-2 flex flex-col mt-6">

                <p className="text-gray-600">Page Slug* (Pre-filled auto-generated slug like budytalk.com/pages/privacy-policy) </p>
                <input className="py-2 w-full border border-gray-400 rounded-md" type="text" />
            </div>

            <div className="gap-2 flex flex-col mt-6">

                <p className="text-gray-600">Content</p>
                <div className="w-full border border-gray-400 overflow-hidden h-[60vh] relative rounded-md">
                    
                    <MarkdownEditor/>
                    
                </div>
            </div>

            <div className="gap-4 flex mt-8 w-full">
                <button className="bg-primary py-3 px-8 rounded-full text-white text-sm">Publish Page</button>
                <button className="border-primary border rounded-full text-sm text-primary py-3 px-8">Save Draft</button>
            </div>





           
        </div>
    );
}