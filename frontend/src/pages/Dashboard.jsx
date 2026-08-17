import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
    Users,
    Building2,
} from "lucide-react";


import { fetchEmployees } from "../redux/slices/employeeSlice";

function Dashboard() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { user } = useSelector(
        (state) => state.auth
    );

    const {
        employees,
        loading,
    } = useSelector(
        (state) => state.employees
    );

    // Fetch employees for dashboard statistics
    useEffect(() => {
        dispatch(fetchEmployees());
    }, [dispatch]);

    // Statistics
    const totalEmployees = employees.length;

    const departments = new Set(
        employees
            .map((employee) => employee.department)
            .filter(Boolean)
    ).size;

    // If your employee table doesn't have a status field,
    // consider all employees as active for now.
    const activeEmployees = employees.filter(
        (employee) =>
            !employee.status ||
            employee.status.toLowerCase() === "active"
    ).length;

    return (
        <div className="min-h-screen bg-gray-100">

            <main className="p-6 md:p-8">



                <div className="mb-8">

                    <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
                        Dashboard
                    </h2>

                    <p className="mt-2 text-gray-500">
                        Welcome back, {user?.name}! Here's what's
                        happening with your employees today.
                    </p>

                </div>




                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">


                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">

                        <div className="flex items-center justify-between">

                            <div>

                                <p className="text-sm font-medium text-gray-500">
                                    Total Employees
                                </p>

                                <h3 className="text-3xl font-bold text-gray-800 mt-2">
                                    {loading ? "..." : totalEmployees}
                                </h3>

                                <p className="text-sm text-gray-500 mt-2">
                                    Employees in the system
                                </p>

                            </div>

                            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">

                                <Users className="w-7 h-7 text-gray-400" />

                            </div>

                        </div>

                    </div>




                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">

                        <div className="flex items-center justify-between">

                            <div>

                                <p className="text-sm font-medium text-gray-500">
                                    Active Employees
                                </p>

                                <h3 className="text-3xl font-bold text-gray-800 mt-2">
                                    {loading ? "..." : activeEmployees}
                                </h3>

                                <p className="text-sm text-green-600 mt-2">
                                    Currently active
                                </p>

                            </div>

                            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">

                                <span className="text-xl">
                                    ✓
                                </span>

                            </div>

                        </div>

                    </div>




                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">

                        <div className="flex items-center justify-between">

                            <div>

                                <p className="text-sm font-medium text-gray-500">
                                    Departments
                                </p>

                                <h3 className="text-3xl font-bold text-gray-800 mt-2">
                                    {loading ? "..." : departments}
                                </h3>

                                <p className="text-sm text-gray-500 mt-2">
                                    Across the company
                                </p>

                            </div>

                            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">

                                <div className="w-11 h-11 rounded-lg bg-purple-100 flex items-center justify-center">
                                    <Building2 className="w-5 h-5 text-purple-600" />
                                </div>

                            </div>

                        </div>

                    </div>

                </div>


                {/* Dashboard Section */}

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">



                    <div className="lg:col-span-2 bg-slate-900 rounded-xl p-8 text-white">

                        <div className="max-w-xl">

                            <p className="text-sm text-slate-400 mb-2">
                                Employee Management
                            </p>

                            <h3 className="text-2xl md:text-3xl font-bold mb-4">
                                Manage your team efficiently
                            </h3>

                            <p className="text-slate-300 leading-relaxed mb-6">
                                Add new employees, update employee
                                information, search employee records
                                and manage your team from one place.
                            </p>

                            <button
                                onClick={() =>
                                    navigate("/employees")
                                }
                                className="bg-white text-slate-900 px-5 py-3 rounded-lg font-medium hover:bg-gray-100 transition"
                            >
                                Manage Employees →
                            </button>

                        </div>

                    </div>




                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">

                        <h3 className="text-lg font-semibold text-gray-800 mb-5">
                            Quick Actions
                        </h3>

                        <div className="space-y-3">

                            {/* Add Employee */}

                            <button
                                onClick={() =>
                                    navigate("/employees/add")
                                }
                                className="w-full text-left p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition border border-transparent hover:border-gray-200"
                            >

                                <div className="flex items-center gap-3">

                                    <div className="w-9 h-9 bg-blue-100 rounded-lg flex items-center justify-center">
                                        <span>+</span>
                                    </div>

                                    <div>

                                        <p className="font-medium text-gray-800">
                                            Add Employee
                                        </p>

                                        <p className="text-xs text-gray-500 mt-1">
                                            Create a new employee record
                                        </p>

                                    </div>

                                </div>

                            </button>




                            <button
                                onClick={() =>
                                    navigate("/employees")
                                }
                                className="w-full text-left p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition border border-transparent hover:border-gray-200"
                            >

                                <div className="flex items-center gap-3">

                                    <div className="w-9 h-9 bg-purple-100 rounded-lg flex items-center justify-center">
                                        <Users className="w-7 h-7 text-gray-400" />
                                    </div>

                                    <div>

                                        <p className="font-medium text-gray-800">
                                            View Employees
                                        </p>

                                        <p className="text-xs text-gray-500 mt-1">
                                            View and manage your team
                                        </p>

                                    </div>

                                </div>

                            </button>

                        </div>

                    </div>

                </div>



                <div className="mt-6 bg-white rounded-xl shadow-sm border border-gray-200">

                    <div className="p-6 border-b">

                        <div className="flex justify-between items-center">

                            <div>

                                <h3 className="text-lg font-semibold text-gray-800">
                                    Recent Employees
                                </h3>

                                <p className="text-sm text-gray-500 mt-1">
                                    Recently added employee records
                                </p>

                            </div>

                            <button
                                onClick={() =>
                                    navigate("/employees")
                                }
                                className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                            >
                                View All →
                            </button>

                        </div>

                    </div>


                    <div className="overflow-x-auto">

                        {employees.length === 0 ? (

                            <div className="p-8 text-center">

                                <p className="text-gray-500">
                                    No employees available.
                                </p>

                                <button
                                    onClick={() =>
                                        navigate("/employees/add")
                                    }
                                    className="mt-4 text-blue-600 font-medium"
                                >
                                    Add your first employee →
                                </button>

                            </div>

                        ) : (

                            <table className="w-full">

                                <thead className="bg-gray-50">

                                    <tr>

                                        <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">
                                            Name
                                        </th>

                                        <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">
                                            Email
                                        </th>

                                        <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">
                                            Department
                                        </th>

                                        <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">
                                            Position
                                        </th>

                                    </tr>

                                </thead>

                                <tbody>

                                    {employees
                                        .slice(-5)
                                        .reverse()
                                        .map((employee) => (

                                            <tr
                                                key={employee.id}
                                                className="border-t hover:bg-gray-50 transition"
                                            >

                                                <td className="px-6 py-4">

                                                    <p className="font-medium text-gray-800">
                                                        {employee.name}
                                                    </p>

                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-600">
                                                    {employee.email}
                                                </td>

                                                <td className="px-6 py-4">

                                                    <span className="px-3 py-1 text-xs font-medium bg-blue-100 text-blue-700 rounded-full">
                                                        {employee.department || "N/A"}
                                                    </span>

                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-600">
                                                    {employee.position || "N/A"}
                                                </td>

                                            </tr>

                                        ))}

                                </tbody>

                            </table>

                        )}

                    </div>

                </div>

            </main>

        </div>
    );
}

export default Dashboard;