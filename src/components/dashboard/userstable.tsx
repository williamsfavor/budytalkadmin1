import { useState } from "react";
import CustomInput from "../ui/inputComp";

export default function UsersTable(){

    const users = [
        { id: 1, username: "JohnDoe123", email: "john.doe@email.com", joined: "01/05/2024", status: "Offline" },
        { id: 2, username: "JohnDoe123", email: "john.doe@email.com", joined: "01/05/2024", status: "Online" },
        { id: 3, username: "JohnDoe123", email: "john.doe@email.com", joined: "01/05/2024", status: "Offline" },
        { id: 4, username: "JohnDoe123", email: "john.doe@email.com", joined: "01/05/2024", status: "Online" },
      ];

      const [search, setSearch] = useState('');

      return (
      
          <div className="bg-white rounded-lg shadow-[var(--shadow-lg-up)] p-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Daily New users</h2>
              <div className="flex space-x-2">
                <CustomInput value={search} onChange={(e)=>setSearch(e.target.value)} parentStyle={true} inputType="search" iconPosition="left" customStyle="bg-gray-100 border-2 border-gray-400 rounded-full"/>
                <select className="border border-gray-300 rounded-lg px-3 py-1">
                  <option>October</option>
                </select>
              </div>
            </div>
            <div className="p-6">
                <table className="w-full">
                <thead>
                    <tr className="bg-gray-200">
                    <th className="p-2 border-x-4 border-x-white"></th>
                    <th className="p-2 border-x-4 border-x-white">Username</th>
                    <th className="p-2 border-x-4 border-x-white">Email</th>
                    <th className="p-2 border-x-4 border-x-white">Joined on</th>
                    <th className="p-2 border-x-4 border-x-white">Status</th>
                    <th className="p-2 border-x-4 border-x-white">Actions</th>
                    </tr>
                </thead>
                <tbody >
                    {users.map((user) => (
                    <tr key={user.id} className="text-[14px]" >
                        <td className="p-2">
                        <input type="checkbox" className="form-checkbox" />
                        </td>
                        <td className="p-2">

                            <span className="flex justify-start gap-4">
                            <div className="w-[27px] h-[27px] bg-gray-200 rounded-full"></div>
                            <p>

                            {user.username}
                            </p>
                            </span>
                            </td>
                        <td className="p-2">
                            <span className="flex justify-center">
                            {user.email}
                            </span>
                            </td>
                        <td className="p-2"> 
                            <span className="flex justify-center">
                            {user.joined}
                            </span> 
                            </td>
                        <td className="p-2">
                        <span
                            className={`px-2 py-1 rounded-full flex items-center justify-center  ${
                            user.status === "Online" ? "text-green-500" : "text-gray-500"
                            }`}
                        >
                            {user.status}
                        </span>
                        </td>
                        
                        <td className="p-2 flex items-center justify-center">
                        <button className="bg-purple-600 text-white px-4 py-1 rounded-full">
                            View
                        </button>
                        </td>
                    </tr>
                    ))}
                </tbody>
                </table>
            </div>
          </div>
        
      );
}