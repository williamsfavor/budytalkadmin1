import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { type RootState } from "@/store/store";
import { postsSetRowSelection, postsSetSorting, type Posts } from "@/store/posts/posts";
// import { setPost } from "@/store/posts/postManager";
// import { fetchPosts } from "@/store/posts/posts";

const PostsTable = () => {
  const dispatch = useDispatch();
  const { postsList, postsRowSelection, postsSorting, postsStatusFilter, postSearchValue } = useSelector(
    (state: RootState) => state.posts
  );
  // const navigate = useNavigate();
  const columnHelper = createColumnHelper<Posts>();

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

  const filteredData = useMemo(() => {
    let data = [...postsList];
    if (postsStatusFilter !== "All") {
      data = data.filter((post) => post.isActive === true);
    }
    if (postSearchValue.length !== 0) {
      data = data.filter((post) =>
        post.content.toLowerCase().includes(postSearchValue.toLowerCase())
      );
    }
    return data;
  }, [postsStatusFilter, postSearchValue, postsList]);

  // const getPost = (id: string) => [...dataList].find((item) => item.id === id);

  const columns = useMemo(
    () => [
      columnHelper.display({
        id: "select",
        header: ({ table }) => (
          <div className="flex items-center justify-center w-full">
            <input
              type="checkbox"
              checked={table.getIsAllRowsSelected()}
              onChange={table.getToggleAllRowsSelectedHandler()}
            />
          </div>
        ),
        cell: ({ row }) => (
          <div className="flex items-center justify-center w-full">
            <input
              type="checkbox"
              checked={row.getIsSelected()}
              onChange={row.getToggleSelectedHandler()}
            />
          </div>
        ),
        footer: (info) => info.column.id,
      }),
      columnHelper.accessor('media', {
        cell: () => (
          <></>
        ),
        header: () => <></>
      }),
      columnHelper.accessor("content", {
        cell: (info) => (
          <div className="flex gap-2 w-full">
            <span>{info.getValue()!=null?info.getValue().slice(0,18):''}...</span>
          </div>
        ),
        header: () => (
          <div className="flex items-center pl-2 w-full cursor-pointer">
            Content
          </div>
        ),
        footer: (info) => info.column.id,
        enableSorting: true,
      }),
      columnHelper.accessor("postType", {
        cell: (info) => (
          <div className="flex items-center justify-center w-full">
            {info.getValue()}
          </div>
        ),
        header: () => (
          <div className="flex items-center justify-center w-full cursor-pointer">
            PostType
          </div>
        ),
        footer: (info) => info.column.id,
        enableSorting: true,
      }),
      columnHelper.accessor("createdAt", {
        cell: (info) => (
          <div className="flex items-center justify-center w-full">
            {dateFormat(info.getValue())}
          </div>
        ),
        header: () => (
          <div className="flex items-center justify-center w-full cursor-pointer">
            CreatedAt
          </div>
        ),
        footer: (info) => info.column.id,
        enableSorting: true,
      }),
      columnHelper.accessor("isActive", {
        cell: (info) => (
          <div className="flex items-center justify-center w-full">
            <span
              className={`inline-flex items-center ${
                info.getValue() === true
                  ? "text-green-700 bg-green-100"
                  : "text-red-700 bg-red-100"
              } pl-2 px-3 py-1 w-[60%] flex items-center justify-start rounded`}
            >
              {info.getValue() ? "Active" : "Inactive"}
            </span>
          </div>
        ),
        header: () => (
          <div className="flex items-center justify-center w-full cursor-pointer">
            Status
          </div>
        ),
        footer: (info) => info.column.id,
        enableSorting: true,
      }),
      columnHelper.display({
        id: "actions",
        header: () => <>Actions</>,
        cell: (info) => (
          <div className="flex items-center justify-center w-full">
            <Link
              to={`/posts/details?post=${info.row.original.id}`}
              className="w-full flex items-center justify-center"
            >
              <button 
                  
                className="text-purple-600 px-4 py-1 w-full cursor-pointer rounded-full"
              >
                View details
              </button>
            </Link>
          </div>
        ),
        footer: (info) => info.column.id,
        enableSorting: false,
      }),
    ],
    []
  );

  const table = useReactTable({
    data: filteredData,
    columns,
    state: {
      rowSelection: postsRowSelection,
      sorting: postsSorting
    },
    onRowSelectionChange: (updater) => {
      const newSelection = typeof updater === "function" ? updater(postsRowSelection) : updater;
      dispatch(postsSetRowSelection(newSelection));
    },
    onSortingChange: () => {
      dispatch(postsSetSorting(postsSorting));
    },
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    enableRowSelection: true,
    enableSorting: true,
  });

  // useEffect(() => {
  //   dispatch(fetchPosts({page:1}) as any);
  // }, [dispatch]);

  return (
    <div role="table" className="overflow-x-auto">  
      <div role="rowgroup">
        {table.getHeaderGroups().map((headerGroup) => (
          <div
            key={headerGroup.id}
            role="row"
            className="flex w-full bg-gray-100 p-3 rounded-t-lg"
          >
            {headerGroup.headers.map((header) => (
              <div
                key={header.id}
                role="columnheader"
                className={`flex items-center justify-center ${
                  header.id === "content"
                    ? "w-2/12 text-left"
                    : header.id === "select"
                    ? "w-1/12"
                    : header.id === "media"
                    ? "w-[30px] h-[30px]"
                    : "w-2/12"
                } px-2 font-semibold`}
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
                className={`${
                  cell.column.id === "content"
                    ? "w-2/12 text-left px-2 pl-4"
                    : cell.column.id === "select"
                    ? "w-1/12 px-2"
                    : cell.column.id === "media"
                    ? "w-[30px] h-[30px]"
                    : "w-2/12 px-2"
                } text-sm flex items-center`}
              >
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default PostsTable;