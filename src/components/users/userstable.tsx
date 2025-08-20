import {  useMemo } from "react";
import { Link } from "react-router-dom";
import { useReactTable, getCoreRowModel, getSortedRowModel, createColumnHelper, flexRender } from '@tanstack/react-table';
import type { RootState } from "@/store/store";
import { useDispatch, useSelector } from "react-redux";
import { usersSetRowSelection, usersSetSorting, type User } from "@/store/users/userState";
import { dateFormat } from "@/lib/utils";

function UserTable(){
  
  const dispatch = useDispatch();
  const { usersList, usersRowSelection, usersSorting, usersStatusFilter,usersOnlineStatus } = useSelector(
    (state: RootState) => state.users
  );

 

  const columnHelper = createColumnHelper<User>();

  const filteredData = useMemo(() => {
    if (usersStatusFilter === "All") return [...usersList];
    return usersList.filter((user) => user.is_online === usersOnlineStatus);
  }, [usersOnlineStatus, usersList]);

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
      columnHelper.accessor("username", {
        cell: (info) => (
          <div className="flex gap-2 w-full">
            <div className="w-[26px] h-[26px] bg-gray-200 rounded-full flex items-center justify-center">
              <span className="text-gray-600 text-sm">
                
              </span>
            </div>
            <span>{info.getValue() == null?`${info.row.original.firstName??'-'} ${info.row.original.lastName??'-'}`:info.getValue()}
                </span>
          </div>
        ),
        header: () => (
          <div className="flex items-center justify-center w-full cursor-pointer">
            username
          </div>
        ),
        footer: (info) => info.column.id,
        enableSorting: true,
      }),
      columnHelper.accessor("email", {
        cell: (info) => (
          <div className="flex items-center justify-center w-full">
            {info.getValue()}
          </div>
        ),
        header: () => (
          <div className="flex items-center justify-center w-full cursor-pointer">
            Email
          </div>
        ),
        footer: (info) => info.column.id,
        enableSorting: true,
      }),
      columnHelper.accessor("dateCreated", {
        cell: (info) => (
          <div className="flex items-center justify-center w-full">
            { dateFormat(info.getValue())}
          </div>
        ),
        header: () => (
          <div className="flex items-center justify-center w-full cursor-pointer">
            Joined
          </div>
        ),
        footer: (info) => info.column.id,
        enableSorting: true,
      }),
      columnHelper.accessor("is_online", {
        cell: (info) => (
          <div className="flex items-center justify-center w-full">
            <span
              className={`inline-flex items-center ${
                info.getValue()??'Active'
                  ? "text-green-700 bg-green-100"
                  : "text-red-700 bg-red-100"
              } pl-2 px-3 py-1 w-[60%] flex items-center justify-start rounded`}
            >
              {info.getValue()?'Active':'Inactive'}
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
          <div className="flex items-center px-2 justify-center w-full">
            <Link
              to={`/users/details?user=${info.row.original.id}`}
              className="w-full flex items-center justify-center"
            >
              <button className="bg-purple-600 text-white px-4 py-1 w-full cursor-pointer rounded-full">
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
     rowSelection:usersRowSelection,
    sorting:usersSorting
    },
    onRowSelectionChange: (updater) => {
      // Handle both direct state and updater function
      const newSelection = typeof updater === "function" ? updater(usersRowSelection) : updater;
      
      dispatch(usersSetRowSelection(newSelection));
    },
    onSortingChange: () => {
      dispatch(usersSetSorting(usersSorting));
    },
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    enableRowSelection: true,
    enableSorting: true,
  });
 
  return (
    <>
      
      <div className="p-4 mt-8 px-5">
      
        <div role="table" className="overflow-x-auto">
          <div role="rowgroup">
            {table.getHeaderGroups().map(headerGroup => (
              <div
                key={headerGroup.id}
                role="row"
                className="flex w-full bg-gray-100 p-3 rounded-t-lg"
              >
                {headerGroup.headers.map(header => (
                  <div
                    key={header.id}
                    role="columnheader"
                    className={`flex items-center justify-center ${
                      header.id === 'email' ? 'w-3/12 text-left' : (header.id === 'select' ? 'w-1/12' : 'w-2/12')
                    } px-2 font-semibold`}
                    onClick={header.column.getCanSort() ? header.column.getToggleSortingHandler() : undefined}
                  >
                    {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div role="rowgroup">
            {table.getRowModel().rows.map(row => (
              <div
                key={row.id}
                role="row"
                className={`flex w-full p-3 py-3.5 hover:bg-gray-50 ${row.getIsSelected() ? 'bg-blue-50' : ''}`}
              >
                {row.getVisibleCells().map(cell => (
                  <div
                    key={cell.id}
                    role="cell"
                    className={`${cell.column.id === 'email' ? 'w-3/12' : (cell.column.id === 'select' ? 'w-1/12' : 'w-2/12')} px-2 text-sm flex items-center justify-center`}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default UserTable;