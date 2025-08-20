import { ChevronDown, RotateCcw } from "lucide-react";
import Input from "../ui/inputComp";
import type { ChangeEvent } from "react";


interface TableHeaderProp{
    filter:Function,
    filterChanged:string
}

export default function TableHeader(props:TableHeaderProp){

    return (
        <div className="w-full flex justify-between items-center">
            {/* search */}
            <div className="w-[45%] flex items-center gap-4 justify-between">
                {/* heading */}
              {/* <h1 className="font-md text-2xl text-gray-600 font-bold">
                Users List
              </h1> */}

            {/* input */}
              <div className="w-[80%]">
                <Input
                  parentStyle={true}
                  customStyle="h-[30px] w-full border-gray-300"
                  placeholder="search"
                  inputType="search"
                  iconPosition="left"
                ></Input>
              </div>
            </div>

            {/* filter */}
            <div className="flex items-center space-x-4">
              <span className="text-gray-700 font-bold">Filter By</span>
              <div className="flex text-sm text-gray-500">

                <div className="relative">
                    <select className="border border-gray-300  px-5 py-1 appearance-none pr-8">
                    <option>Date</option>
                    {/* Add more options as needed */}
                    </select>
                    <ChevronDown
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
                    size={16}
                    />
                </div>
                <div className="relative flex items-center">
                    <select onChange={(e)=>props.filter(e.target.value)} className="border border-gray-300 px-4 pr-8 py-1 appearance-none">
                    <option value="All">All</option>
                    <option value="Active">Active</option>
                    <option value="Reported">Reported</option>
                    {/* Add more options as needed */}
                    </select>
                    <ChevronDown
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
                    size={16}
                    />
                </div>

                <button onClick={()=>props.filter('All')} className={`flex items-center ${ props.filterChanged !== 'All'?'text-red-500':'text-gray-3000'} border border-gray-300 hover:text-red-700 font-semibold  text-sm px-3 py-1`}>
                    <RotateCcw className="mr-1" size={16} />
                    Reset Filter
                </button>
              </div>

            </div>
          </div>
    );
}