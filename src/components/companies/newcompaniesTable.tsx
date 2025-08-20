import {
    createColumnHelper,
    flexRender,
    getCoreRowModel,
    getSortedRowModel,
    useReactTable,
   
  } from "@tanstack/react-table";
  import {  useMemo } from "react";
  import { Link } from "react-router-dom";
  import { useSelector, useDispatch } from "react-redux";
  import { type RootState } from "@/store/store"; // Adjust the path to your store file
  import { nsetRowSelection, nsetSorting } from "@/store/companies/newCompanies"; // Adjust the path to your slice file
  
  interface Company {
    companyname: string;
    industry: string;
    joinedOn: string;
    status: string;
    [key: string]: string | any;
  }
  
  const NewCompaniesTable = () => {
    const dispatch = useDispatch();
    const { companies, rowSelection, sorting, statusFilter } = useSelector(
      (state: RootState) => state.newcompanies
    );


  
    const columnHelper = createColumnHelper<Company>();
  
    const filteredData = useMemo(() => {
      if (statusFilter === "All") return [...companies];
      return companies.filter((company) => company.status === statusFilter);
    }, [statusFilter, companies]);
  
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
        columnHelper.accessor("companyname", {
          cell: (info) => (
            <div className="flex gap-2 w-full">
              <div className="w-[26px] h-[26px] bg-gray-200 rounded-full flex items-center justify-center">
                <span className="text-gray-600 text-sm">
                  {info.getValue().charAt(0).toUpperCase()}
                </span>
              </div>
              <span>{info.getValue()}</span>
            </div>
          ),
          header: () => (
            <div className="flex items-center justify-center w-full cursor-pointer">
              Company Name
            </div>
          ),
          footer: (info) => info.column.id,
          enableSorting: true,
        }),
        columnHelper.accessor("industry", {
          cell: (info) => (
            <div className="flex items-center justify-center w-full">
              {info.getValue()}
            </div>
          ),
          header: () => (
            <div className="flex items-center justify-center w-full cursor-pointer">
              Industry
            </div>
          ),
          footer: (info) => info.column.id,
          enableSorting: true,
        }),
        columnHelper.accessor("joinedOn", {
          cell: (info) => (
            <div className="flex items-center justify-center w-full">
              {info.getValue()}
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
        columnHelper.accessor("status", {
          cell: (info) => (
            <div className="flex items-center justify-center w-full">
              <span
                className={`inline-flex items-center ${
                  info.getValue() === "Active"
                    ? "text-green-700 bg-green-100"
                    : "text-red-700 bg-red-100"
                } pl-2 px-3 py-1 w-[60%] flex items-center justify-start rounded`}
              >
                {info.getValue()}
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
          cell: () => (
            <div className="flex items-center justify-center w-full">
              <Link
                to={`/companies/details`}
                className="w-full flex items-center justify-center"
              >
                <button className="text-purple-600 px-4 py-1 w-full cursor-pointer rounded-full">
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
        rowSelection,
        sorting 
      },
      onRowSelectionChange: (updater) => {
        const newSelection = typeof updater === "function" ? updater(rowSelection) : updater;
      
        dispatch(nsetRowSelection(newSelection));
      },
      onSortingChange: () => {
        dispatch(nsetSorting(sorting));
      },
      getCoreRowModel: getCoreRowModel(),
      getSortedRowModel: getSortedRowModel(),
      enableRowSelection: true,
      enableSorting: true,
    });
  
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
                    header.id === "companyname"
                      ? "w-3/12 text-left"
                      : header.id === "select"
                      ? "w-1/12"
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
                    cell.column.id === "companyname"
                      ? "w-3/12"
                      : cell.column.id === "select"
                      ? "w-1/12"
                      : "w-2/12"
                  } px-2 text-sm flex items-center justify-center`}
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
  
  export default NewCompaniesTable;