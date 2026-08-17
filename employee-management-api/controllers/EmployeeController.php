<?php

require_once __DIR__ . "/../models/Employee.php";

class EmployeeController
{
    private Employee $employeeModel;

    public function __construct(PDO $db)
    {
        $this->employeeModel = new Employee($db);
    }

    // GET all employees
    public function index(): void
    {
        $employees = $this->employeeModel->getAll();

        echo json_encode([
            "success" => true,
            "employees" => $employees
        ]);
    }

    // GET single employee
    public function show(int $id): void
    {
        $employee = $this->employeeModel->getById($id);

        if (!$employee) {
            http_response_code(404);

            echo json_encode([
                "success" => false,
                "message" => "Employee not found"
            ]);

            return;
        }

        echo json_encode([
            "success" => true,
            "employee" => $employee
        ]);
    }

    // POST employee
    public function store(array $data): void
    {
        if (
            empty($data["name"]) ||
            empty($data["email"])
        ) {
            http_response_code(400);

            echo json_encode([
                "success" => false,
                "message" => "Name and email are required"
            ]);

            return;
        }

        $id = $this->employeeModel->create($data);

        echo json_encode([
            "success" => true,
            "message" => "Employee created successfully",
            "employee" => $employee
        ]);
    }

    // PUT employee
    public function update(int $id, array $data): void
    {
        if (
            empty($data["name"]) ||
            empty($data["email"])
        ) {
            http_response_code(400);

            echo json_encode([
                "success" => false,
                "message" => "Name and email are required"
            ]);

            return;
        }

        $employee = $this->employeeModel->getById($id);

        if (!$employee) {
            http_response_code(404);

            echo json_encode([
                "success" => false,
                "message" => "Employee not found"
            ]);

            return;
        }

        $this->employeeModel->update($id, $data);

        echo json_encode([
            "success" => true,
            "message" => "Employee updated successfully"
        ]);
    }

    // DELETE employee
    public function destroy(int $id): void
    {
        $employee = $this->employeeModel->getById($id);

        if (!$employee) {
            http_response_code(404);

            echo json_encode([
                "success" => false,
                "message" => "Employee not found"
            ]);

            return;
        }

        $this->employeeModel->delete($id);

        echo json_encode([
            "success" => true,
            "message" => "Employee deleted successfully"
        ]);
    }
}