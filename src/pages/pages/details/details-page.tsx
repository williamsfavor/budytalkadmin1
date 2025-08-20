import LegalPageEditor from "@/components/legal/LegalPageEditor";
import type { RootState } from "@/store/store";
import { ArrowLeft } from "lucide-react";
import { useSelector } from "react-redux";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useLegalDocument } from "@/hooks/useLegalDocuments";
import { useEffect, useCallback } from "react";
import type { LegalDocument } from "@/types/legal"; // Adjust import path as needed

export default function PageDetails() {
    const user = useSelector((state:RootState)=>state.auth.user);
    console.log(user);
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const id = searchParams.get('id');
    const { updateDocument, fetchDocumentById, document,isLoading  } = useLegalDocument(id || "");

    // const isLoading = true;

    // Optionally, keep the redux list for fallback or context, but not for main data
    // const { legalList } = useSelector((state: RootState) => state.legalContent);

    // Fetch the document on mount or id change
    useEffect(() => {
        console.log(id);
        if (id) {
            fetchDocumentById(id);
        }
    }, [id, fetchDocumentById]);

    const handleSave = useCallback(
        async (updatedDocument: Partial<LegalDocument>) => {
            try {
                const response = await updateDocument(updatedDocument);
                console.log(response);
            } catch (error) {
                console.log(error);
            }
        },
        [updateDocument]
    );

    const handleCancel = useCallback(() => {
        console.log("Edit cancelled");
    }, []);

    if (isLoading) {
        return (
            <div className="w-full h-auto py-4 pt-0 px-4 flex flex-col gap-2">
                
                <div className="w-full flex justify-between items-center h-[15vh] rounded-md">
                    <div className="flex flex-col gap-2">

                    <div className="w-[150px] h-[40px] rounded-full loading"></div>
                    <div className="w-[150px] h-[25px] rounded-full loading"></div>
                    </div>


                    <div className="loading w-[80px] rounded-full h-[30px]"></div>
                </div>
                <div className="w-full loading h-[20vh] rounded-md"></div>
                <div className="w-full loading h-[15vh] rounded-md"></div>
                <div className="w-full loading h-[40vh] rounded-md"></div>

            </div>
        );
    }

    if (!document) {
        return (
            <div className="w-full h-auto py-4 px-4">
                <p className="text-red-500">Page not found</p>
            </div>
        );
    }

    return (
        <div className="w-full h-auto py-4 px-4">
            <button
                onClick={() => navigate("/legal-page")}
                className="flex text-primary items-center gap-2 cursor-pointer mb-6"
            >
                <ArrowLeft />
                <p>Back to Pages </p>
            </button>

            <LegalPageEditor
                document={document}
                onSave={handleSave}
                onCancel={handleCancel}
            />
        </div>
    );
}