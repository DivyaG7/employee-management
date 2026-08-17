import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
  Users,
  Search,
  UserPlus,
  Building2,
  Pencil,
  Trash2,
  X,
} from "lucide-react";


import {
  fetchEmployees,
  deleteEmployee,
} from "../redux/slices/employeeSlice";

function Employees() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    employees,
    loading,
    error,
  } = useSelector((state) => state.employees);

  const [search, setSearch] = useState("");

  useEffect(() => {
    dispatch(fetchEmployees());
  }, [dispatch]);

  // Search employees
  const filteredEmployees = employees.filter((employee) => {
    const searchValue = search.toLowerCase().trim();

    return (
      employee.name?.toLowerCase().includes(searchValue) ||
      employee.email?.toLowerCase().includes(searchValue) ||
      employee.department?.toLowerCase().includes(searchValue) ||
      employee.position?.toLowerCase().includes(searchValue)
    );
  });

  // Delete employee
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmed) {
      return;
    }

    const result = await dispatch(
      deleteEmployee(id)
    );

    if (deleteEmployee.fulfilled.match(result)) {
      console.log("Employee deleted successfully");
    }
  };

  // Get employee initials
  const getInitials = (name) => {
    if (!name) return "?";

    return name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .substring(0, 2)
      .toUpperCase();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 md:p-8">

      <div className="max-w-7xl mx-auto">

        {/* Page Header */}

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

          <div>

            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
              Employees
            </h1>

            <p className="text-gray-500 mt-1">
              Manage your employees and their information
            </p>

          </div>

          <button
            onClick={() =>
              navigate("/employees/add")
            }
            className="inline-flex items-center justify-center gap-2 bg-slate-900 text-white px-5 py-3 rounded-lg font-medium hover:bg-slate-800 transition shadow-sm"
          >
            <span className="text-lg">+</span>
            Add Employee
          </button>

        </div>




        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-gray-500">
                  Total Employees
                </p>

                <p className="text-2xl font-bold text-gray-800 mt-1">
                  {employees.length}
                </p>

              </div>

              <div className="w-11 h-11 rounded-lg bg-blue-100 flex items-center justify-center">
                <Users className="w-5 h-5 text-blue-600" />
              </div>

            </div>

          </div>


          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-gray-500">
                  Search Results
                </p>

                <p className="text-2xl font-bold text-gray-800 mt-1">
                  {filteredEmployees.length}
                </p>

              </div>

              <div className="w-11 h-11 rounded-lg bg-purple-100 flex items-center justify-center">
                <Search className="w-5 h-5 text-purple-600" />
              </div>

            </div>

          </div>

        </div>


        {/* Search & Table Card */}

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm">

          {/* Search Header */}

          <div className="p-5 md:p-6 border-b border-gray-200">

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

              <div>

                <h2 className="text-lg font-semibold text-gray-800">
                  Employee Directory
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  View and manage all employee records
                </p>

              </div>


              {/* Search */}

              <div className="relative w-full md:w-96">

                <Search
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  size={18}
                />

                <input
                  type="text"
                  value={search}
                  onChange={(e) =>
                    setSearch(e.target.value)
                  }
                  placeholder="Search employees..."
                  className="w-full border border-gray-300 rounded-lg pl-10 pr-10 py-2.5 text-sm outline-none focus:ring-2 focus:ring-slate-200 focus:border-slate-500 transition"
                />

                {search && (
                  <button
                    onClick={() => setSearch("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                  >
                    <X size={16} />
                  </button>
                )}

              </div>

            </div>

          </div>


          {/* Error */}

          {error && (

            <div className="mx-5 mt-5 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg">
              {error}
            </div>

          )}


          {/* Loading */}

          {loading ? (

            <div className="p-12 text-center">

              <div className="inline-block w-8 h-8 border-4 border-gray-200 border-t-slate-900 rounded-full animate-spin">
              </div>

              <p className="text-gray-500 mt-4">
                Loading employees...
              </p>

            </div>

          ) : employees.length === 0 ? (

            /* No employees */

            <div className="p-12 text-center">

              <Users className="w-7 h-7 text-gray-400" />

              <h3 className="text-lg font-semibold text-gray-800 mt-4">
                No employees yet
              </h3>

              <p className="text-gray-500 mt-2">
                Start by adding your first employee.
              </p>

              <button
                onClick={() => navigate("/employees/add")}
                className="inline-flex items-center justify-center gap-2 bg-slate-900 text-white px-5 py-3 rounded-lg font-medium hover:bg-slate-800 transition shadow-sm"
              >
                <UserPlus size={18} />
                Add Employee
              </button>

            </div>

          ) : filteredEmployees.length === 0 ? (

            /* No search results */

            <div className="p-12 text-center">

              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={18}
              />

              <h3 className="text-lg font-semibold text-gray-800 mt-4">
                No employees found
              </h3>

              <p className="text-gray-500 mt-2">
                Try searching with a different name,
                email, department or position.
              </p>

              <button
                onClick={() => setSearch("")}
                className="mt-4 text-blue-600 hover:text-blue-800 font-medium"
              >
                Clear Search
              </button>

            </div>

          ) : (

            /* Employee Table */

            <div className="overflow-x-auto">

              <table className="w-full">

                <thead className="bg-gray-50">

                  <tr>

                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      Employee
                    </th>

                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      Contact
                    </th>

                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      Department
                    </th>

                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      Position
                    </th>

                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      Salary
                    </th>

                    <th className="text-right px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>

                  </tr>

                </thead>


                <tbody>

                  {filteredEmployees.map((employee) => (

                    <tr
                      key={employee.id}
                      className="border-t border-gray-100 hover:bg-gray-50 transition"
                    >

                      {/* Employee */}

                      <td className="px-6 py-4">

                        <div className="flex items-center gap-3">

                          <div className="w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center text-sm font-semibold shrink-0">
                            {getInitials(employee.name)}
                          </div>

                          <div>

                            <p className="font-medium text-gray-800">
                              {employee.name}
                            </p>

                            <p className="text-xs text-gray-500 mt-0.5">
                              ID #{employee.id}
                            </p>

                          </div>

                        </div>

                      </td>


                      {/* Contact */}

                      <td className="px-6 py-4">

                        <p className="text-sm text-gray-700">
                          {employee.email}
                        </p>

                        <p className="text-xs text-gray-500 mt-1">
                          {employee.phone || "No phone"}
                        </p>

                      </td>


                      {/* Department */}

                      <td className="px-6 py-4">

                        <span className="inline-flex px-3 py-1 text-xs font-medium bg-blue-50 text-blue-700 rounded-full">
                          {employee.department || "N/A"}
                        </span>

                      </td>


                      {/* Position */}

                      <td className="px-6 py-4 text-sm text-gray-700">
                        {employee.position || "N/A"}
                      </td>


                      {/* Salary */}

                      <td className="px-6 py-4">

                        <span className="text-sm font-medium text-gray-800">
                          ₹
                          {Number(
                            employee.salary || 0
                          ).toLocaleString("en-IN")}
                        </span>

                      </td>


                      {/* Actions */}

                      <td className="px-6 py-4">

                        <div className="flex justify-end gap-2">

                          <button
                            onClick={() =>
                              navigate(`/employees/edit/${employee.id}`)
                            }
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition"
                          >
                            <Pencil size={14} />
                            Edit
                          </button>

                          <button
                            onClick={() =>
                              handleDelete(employee.id)
                            }
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition"
                          >
                            <Trash2 size={14} />
                            Delete
                          </button>

                        </div>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          )}

        </div>

      </div>

    </div>
  );
}

export default Employees;