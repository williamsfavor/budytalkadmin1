import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { useMemo, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { type RootState } from "@/store/store";
import { legalSetRowSelection, legalSetSorting, type LegalDocument } from "@/store/legal/legal";
import Notification from "@/components/ui/notificatins";
import { useLegalDocuments } from "@/hooks";
import {  SquareArrowOutUpRightIcon, Trash2Icon } from "lucide-react";

const LegalTable = () => {
  const dispatch = useDispatch();
  const { legalRowSelection, legalSorting } = useSelector(
    (state: RootState) => state.legalContent
  );
  
  // Use the custom hook for data management
  const {
    documents: legalList,
    error: legalError,
    deleteDocument,
    clearError
  } = useLegalDocuments();

  const [showConfirmDelete, setShowConfirmDelete] = useState<string | null>(null);
  const [showBulkActions, setShowBulkActions] = useState(false);
  const [showBulkConfirmDelete, setShowBulkConfirmDelete] = useState(false);
  const [notification, setNotification] = useState<{
    message: string;
    type: "success" | "error" | "info" | "warning";
  } | null>(null);

  const columnHelper = createColumnHelper<LegalDocument>();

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

  function formatDate(dateString: string) {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }

  const filteredData = useMemo(() => {
    return [...legalList];
  }, [legalList]);

  const selectedCount = Object.keys(legalRowSelection).filter(key => legalRowSelection[key]).length;

  const handleDelete = async (id: string) => {
    try {
      const success = await deleteDocument(id);
      if (success) {
        setShowConfirmDelete(null);
        
        // Show success message
        setNotification({
          message: "Document deleted successfully",
          type: "success"
        });
      } else {
        // Show error message
        setNotification({
          message: "Failed to delete document",
          type: "error"
        });
      }
    } catch {
      setNotification({
        message: "An error occurred while deleting the document",
        type: "error"
      });
    }
  };

  const handleEdit = () => {
    // Show info message when editing
    setNotification({
      message: "Opening document for editing",
      type: "info"
    });
  };

  const handleBulkDelete = async () => {
    const selectedIds = Object.keys(legalRowSelection).filter(key => legalRowSelection[key]);
    
    try {
      let successCount = 0;
      for (const id of selectedIds) {
        const success = await deleteDocument(id);
        if (success) successCount++;
      }
      
      // Show success message
      setNotification({
        message: `${successCount} out of ${selectedIds.length} document(s) deleted successfully`,
        type: successCount === selectedIds.length ? "success" : "warning"
      });
      
      // Clear selection
      dispatch(legalSetRowSelection({}));
      setShowBulkActions(false);
      setShowBulkConfirmDelete(false);
    } catch {
      setNotification({
        message: "An error occurred during bulk delete",
        type: "error"
      });
    }
  };

  const handleClearSelection = () => {
    dispatch(legalSetRowSelection({}));
    setShowBulkActions(false);
    
    // Show info message
    setNotification({
      message: "Selection cleared",
      type: "info"
    });
  };



  // Show error notification when there's an error
  useEffect(() => {
    if (legalError) {
      setNotification({
        message: legalError,
        type: "error"
      });
      clearError();
    }
  }, [legalError, clearError]);

  const columns = useMemo(
    () => [
     
      columnHelper.accessor('title', {
        cell: (info) => (
          <div className="flex flex-col gap-1 w-full">
            <span className="font-medium">{info.getValue()}</span>
            <span className="text-xs text-gray-500">{info.row.original.legalType.replace(/_/g, ' ').toLowerCase().slice(0,16)}...</span>
          </div>
        ),
        header: () => <>Document</>,
        size: 200,
      }),
      columnHelper.accessor("status", {
        cell: (info) => (
          <div className="flex items-center justify-center w-full">
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
              info.getValue() === 'published' ? 'bg-green-100 text-green-800' :
              info.getValue() === 'draft' ? 'bg-yellow-100 text-yellow-800' :
              info.getValue() === 'archived' ? 'bg-gray-100 text-gray-800' :
              'bg-blue-100 text-blue-800'
            }`}>
              {info.getValue().charAt(0).toUpperCase() + info.getValue().slice(1)}
            </span>
          </div>
        ),
        header: () => <>Status</>,
   
      }),
      columnHelper.accessor("version", {
        cell: (info) => (
          <div className="flex items-center justify-center w-full">
            <span className="text-xs">{info.getValue()}</span>
          </div>
        ),
        header: () => <>Version</>,
        
      }),
      columnHelper.accessor("effectiveDate", {
        cell: (info) => (
          <div className="flex items-center text-xs justify-center w-full">
            <span >{formatDate(info.getValue())}</span>
          </div>
        ),
        header: () => <>Effective</>,
        
      }),
      columnHelper.accessor("nextReviewDate", {
        cell: (info) => (
          <div className="flex items-center text-xs justify-center w-full">
            <span >{formatDate(info.getValue())}</span>
          </div>
        ),
        header: () => <>Reviewed</>,
      
      }),
      columnHelper.accessor("metadata.author", {
        cell: (info) => (
          <div className="flex items-center text-xs justify-center w-full">
            <span >{info.row.original.metadata.author}</span>
          </div>
        ),
        header: () => <>Author</>,
    
      }),
      columnHelper.accessor("updatedAt", {
        cell: (info) => (
          <div className="flex items-center text-xs justify-center w-full">
            <span >{dateFormat(info.getValue())}</span>
          </div>
        ),
        header: () => <>Updated</>,
    
      }),
      columnHelper.display({
        id: "actions",
        header: () => <>Actions</>,
        cell: (info) => (
          <div className="flex items-center justify-center  w-full gap-1">
               <Link
              to={`/legal-page/details?id=${info.row.original.id}`}
              replace
              className=" flex items-center justify-center"
            >
                <button 
                  onClick={handleEdit}
                  className="text-blue-500 text-sm  flex items-center px-2 py-1  cursor-pointer rounded-full  "
                > 
                <span className="w-[20px]">
                  <SquareArrowOutUpRightIcon width={'100%'}/>
                </span>
                </button>
            </Link>
           
            {/* <button 
              onClick={() => setShowConfirmDelete(info.row.original.id)}
              className="text-red-500 flex items-center justify-center   cursor-pointer rounded-full text-sm "
            >
              <span className="w-[20px] ">
                <Trash2Icon width={'100%'} />
              </span>
            </button> */}
          </div>
        ),
       
      }),
    ],
    [showConfirmDelete, selectedCount]
  );

  const table = useReactTable({
    data: filteredData,
    columns,
    state: {
      rowSelection: legalRowSelection,
      sorting: legalSorting
    },
    onRowSelectionChange: (updater) => {
      const newSelection = typeof updater === "function" ? updater(legalRowSelection) : updater;
      dispatch(legalSetRowSelection(newSelection));
      
      // Show bulk actions when items are selected
      const selectedCount = Object.keys(newSelection).filter(key => newSelection[key]).length;
      setShowBulkActions(selectedCount > 0);
    },
    onSortingChange: () => {
      dispatch(legalSetSorting(legalSorting));
    },
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    enableRowSelection: true,
    enableSorting: true,
  });

  return (
    <div className="w-full">
      {/* Success/Info Notifications */}
      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}

      {/* Bulk Actions Bar */}
      {showBulkActions && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-blue-800">
                {selectedCount} document(s) selected
              </span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleClearSelection}
                className="px-3 py-1 text-sm text-blue-600 border border-blue-300 rounded-md hover:bg-blue-100"
              >
                Clear Selection
              </button>
              <button
                onClick={() => setShowBulkConfirmDelete(true)}
                className="px-3 py-1 text-sm bg-red-600 text-white rounded-md hover:bg-red-700"
              >
                Delete Selected
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bulk Delete Confirmation Modal */}
      {showBulkConfirmDelete && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-xl max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold mb-4">Confirm Bulk Delete</h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete {selectedCount} selected document(s)? This action cannot be undone.
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowBulkConfirmDelete(false)}
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleBulkDelete}
                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
              >
                Delete {selectedCount} Document(s)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Single Delete Confirmation Modal */}
      {showConfirmDelete && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-xl max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold mb-4">Confirm Delete</h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete this document? This action cannot be undone.
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowConfirmDelete(null)}
                className="px-3 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(showConfirmDelete)}
                className="px-3 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      <div role="table" className="overflow-x-auto">  
        <div role="rowgroup">
          {table.getHeaderGroups().map((headerGroup) => (
            <div
              key={headerGroup.id}
              role="row"
              className="flex w-full bg-gray-100 p-2 py-4 rounded-t-lg"
            >
              {headerGroup.headers.map((header) => (
                <div
                  key={header.id}
                  role="columnheader"
                  className={"flex items-center text-sm justify-center  px-2 font-semibold"}
                  style={{ width: header.getSize() }}
                  onClick={
                    header.column.getCanSort()
                      ? header.column.getToggleSortingHandler()
                      : undefined
                  }
                >
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                </div>
              ))}
            </div>
          ))}
        </div>
        <div role="rowgroup">
          {table.getRowModel().rows.map((row) => (
            <div
              key={row.id}
              role="row"
              className={`flex w-full p-3 py-3.5 hover:bg-gray-50 ${
                row.getIsSelected() ? "bg-blue-50" : ""
              }`}
            >
              {row.getVisibleCells().map((cell) => (
                <div
                  key={cell.id}
                  role="cell"
                  className="px-2 text-sm flex items-center"
                  style={{ width: cell.column.getSize() }}
                >
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LegalTable;