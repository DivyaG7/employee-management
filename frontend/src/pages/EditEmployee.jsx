import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";

import {
  UserCog,
  User,
  Mail,
  Phone,
  Building2,
  Briefcase,
  IndianRupee,
  ArrowLeft,
  Save,
  AlertCircle,
} from "lucide-react";

import {
  fetchEmployeeById,
  updateEmployee,
} from "../redux/slices/employeeSlice";

function EditEmployee() {
  const { id } = useParams();

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    loading,
    error,
  } = useSelector((state) => state.employees);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    position: "",
    salary: "",
  });

  const [pageLoading, setPageLoading] = useState(true);

  // Fetch employee
  useEffect(() => {
    const loadEmployee = async () => {
      const result = await dispatch(
        fetchEmployeeById(id)
      );

      if (
        fetchEmployeeById.fulfilled.match(result)
      ) {
        const employee = result.payload.employee;

        setFormData({
          name: employee.name || "",
          email: employee.email || "",
          phone: employee.phone || "",
          department: employee.department || "",
          position: employee.position || "",
          salary: employee.salary || "",
        });
      }

      setPageLoading(false);
    };

    loadEmployee();
  }, [dispatch, id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = await dispatch(
      updateEmployee({
        id,
        employeeData: formData,
      })
    );

    if (
      updateEmployee.fulfilled.match(result)
    ) {
      navigate("/employees");
    }
  };

  // Page loading
  if (pageLoading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">

        <div className="text-center">

          <div className="w-9 h-9 mx-auto border-4 border-gray-200 border-t-slate-900 rounded-full animate-spin">
          </div>

          <p className="text-gray-500 mt-4">
            Loading employee details...
          </p>

        </div>

      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6 md:p-8">

      <div className="max-w-4xl mx-auto">

        

        <div className="mb-6">

          <button
            type="button"
            onClick={() => navigate("/employees")}
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 transition mb-4"
          >
            <ArrowLeft size={17} />
            Back to Employees
          </button>

          <div className="flex items-center gap-3">

            <div className="w-11 h-11 bg-slate-900 rounded-xl flex items-center justify-center">

              <UserCog
                size={21}
                className="text-white"
              />

            </div>

            <div>

              <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
                Edit Employee
              </h1>

              <p className="text-gray-500 mt-1">
                Update employee information
              </p>

            </div>

          </div>

        </div>


        

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm">

          

          <div className="px-6 md:px-8 py-5 border-b border-gray-200">

            <h2 className="text-lg font-semibold text-gray-800">
              Employee Information
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Update the employee details below.
            </p>

          </div>


          

          {error && (

            <div className="mx-6 md:mx-8 mt-6 flex items-start gap-3 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">

              <AlertCircle
                size={19}
                className="mt-0.5 shrink-0"
              />

              <p className="text-sm">
                {error}
              </p>

            </div>

          )}


          

          <form
            onSubmit={handleSubmit}
            className="p-6 md:p-8"
          >

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              

              <div>

                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                  <span className="text-red-500 ml-1">
                    *
                  </span>
                </label>

                <div className="relative">

                  <User
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter employee name"
                    className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-2.5 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-100 transition"
                    required
                  />

                </div>

              </div>


              

              <div>

                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                  <span className="text-red-500 ml-1">
                    *
                  </span>
                </label>

                <div className="relative">

                  <Mail
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="employee@example.com"
                    className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-2.5 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-100 transition"
                    required
                  />

                </div>

              </div>


              

              <div>

                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>

                <div className="relative">

                  <Phone
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-2.5 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-100 transition"
                  />

                </div>

              </div>


              

              <div>

                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Department
                </label>

                <div className="relative">

                  <Building2
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="text"
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    placeholder="e.g. Engineering"
                    className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-2.5 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-100 transition"
                  />

                </div>

              </div>


              

              <div>

                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Position
                </label>

                <div className="relative">

                  <Briefcase
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="text"
                    name="position"
                    value={formData.position}
                    onChange={handleChange}
                    placeholder="e.g. Software Developer"
                    className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-2.5 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-100 transition"
                  />

                </div>

              </div>


              

              <div>

                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Salary
                </label>

                <div className="relative">

                  <IndianRupee
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="number"
                    name="salary"
                    value={formData.salary}
                    onChange={handleChange}
                    placeholder="Enter salary"
                    min="0"
                    className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-2.5 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-100 transition"
                  />

                </div>

              </div>

            </div>


            

            <p className="text-xs text-gray-500 mt-6">
              <span className="text-red-500">*</span>{" "}
              Required fields
            </p>


            
            <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 mt-8 pt-6 border-t border-gray-200">

              <button
                type="button"
                onClick={() => navigate("/employees")}
                className="px-5 py-2.5 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-slate-900 text-white rounded-lg font-medium hover:bg-slate-800 disabled:opacity-60 disabled:cursor-not-allowed transition"
              >

                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    Updating...
                  </>
                ) : (
                  <>
                    <Save size={17} />
                    Update Employee
                  </>
                )}

              </button>

            </div>

          </form>

        </div>

      </div>

    </div>
  );
}

export default EditEmployee;