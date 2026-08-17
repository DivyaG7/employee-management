import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "http://localhost/employee-management-api";



// GET ALL EMPLOYEES


export const fetchEmployees = createAsyncThunk(
    "employees/fetchEmployees",
    async (_, { rejectWithValue }) => {
        try {
            const response = await axios.get(
                `${API_URL}/api/employees`,
                {
                    withCredentials: true,
                }
            );

            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                "Failed to fetch employees"
            );
        }
    }
);


// GET SINGLE EMPLOYEE


export const fetchEmployeeById = createAsyncThunk(
    "employees/fetchEmployeeById",
    async (id, { rejectWithValue }) => {
        try {
            const response = await axios.get(
                `${API_URL}/api/employees/${id}`,
                {
                    withCredentials: true,
                }
            );

            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                "Failed to fetch employee"
            );
        }
    }
);



// ADD EMPLOYEE


export const addEmployee = createAsyncThunk(
    "employees/addEmployee",
    async (employeeData, { rejectWithValue }) => {
        try {
            const response = await axios.post(
                `${API_URL}/api/employees`,
                employeeData,
                {
                    withCredentials: true,
                }
            );

            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                "Failed to add employee"
            );
        }
    }
);



// UPDATE EMPLOYEE


export const updateEmployee = createAsyncThunk(
    "employees/updateEmployee",
    async (
        { id, employeeData },
        { rejectWithValue }
    ) => {
        try {
            const response = await axios.put(
                `${API_URL}/api/employees/${id}`,
                employeeData,
                {
                    withCredentials: true,
                }
            );

            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                "Failed to update employee"
            );
        }
    }
);


// DELETE EMPLOYEE


export const deleteEmployee = createAsyncThunk(
    "employees/deleteEmployee",
    async (id, { rejectWithValue }) => {
        try {
            const response = await axios.delete(
                `${API_URL}/api/employees/${id}`,
                {
                    withCredentials: true,
                }
            );

            return {
                ...response.data,
                id,
            };
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                "Failed to delete employee"
            );
        }
    }
);



// INITIAL STATE


const initialState = {
    employees: [],
    loading: false,
    error: null,
};



// SLICE


const employeeSlice = createSlice({
    name: "employees",

    initialState,

    reducers: {},

    extraReducers: (builder) => {

        // GET EMPLOYEES
        builder
            .addCase(fetchEmployees.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(fetchEmployees.fulfilled, (state, action) => {
                state.loading = false;
                state.employees =
                    action.payload.employees || [];
            })

            .addCase(fetchEmployees.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });


        // ADD EMPLOYEE
        builder
            .addCase(addEmployee.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(addEmployee.fulfilled, (state, action) => {
                state.loading = false;

                if (action.payload.employee) {
                    state.employees.push(action.payload.employee);
                }
            })

            .addCase(addEmployee.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });


        // UPDATE EMPLOYEE
        builder
            .addCase(updateEmployee.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(updateEmployee.fulfilled, (state, action) => {
                state.loading = false;

                const updatedEmployee =
                    action.payload.employee;

                if (updatedEmployee) {
                    const index = state.employees.findIndex(
                        (employee) =>
                            String(employee.id) ===
                            String(updatedEmployee.id)
                    );

                    if (index !== -1) {
                        state.employees[index] = updatedEmployee;
                    }
                }
            })

            .addCase(updateEmployee.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });


        // DELETE EMPLOYEE
        builder
            .addCase(deleteEmployee.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(deleteEmployee.fulfilled, (state, action) => {
                state.loading = false;

                state.employees =
                    state.employees.filter(
                        (employee) =>
                            employee.id !== action.payload.id
                    );
            })

            .addCase(deleteEmployee.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export default employeeSlice.reducer;