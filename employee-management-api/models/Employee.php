<?php

class Employee
{
    private PDO $db;

    public function __construct(PDO $db)
    {
        $this->db = $db;
    }

    // Get all employees
    public function getAll()
    {
        $sql = "
            SELECT
                id,
                name,
                email,
                phone,
                department,
                position,
                salary,
                created_at,
                updated_at
            FROM employees
            ORDER BY id DESC
        ";

        $stmt = $this->db->prepare($sql);
        $stmt->execute();

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    // Get one employee
    public function getById(int $id)
    {
        $sql = "
            SELECT
                id,
                name,
                email,
                phone,
                department,
                position,
                salary,
                created_at,
                updated_at
            FROM employees
            WHERE id = :id
            LIMIT 1
        ";

        $stmt = $this->db->prepare($sql);

        $stmt->execute([
            ":id" => $id
        ]);

        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    // Create employee
    public function create(array $data)
    {
        $sql = "
            INSERT INTO employees
            (
                name,
                email,
                phone,
                department,
                position,
                salary
            )
            VALUES
            (
                :name,
                :email,
                :phone,
                :department,
                :position,
                :salary
            )
        ";

        $stmt = $this->db->prepare($sql);

        $stmt->execute([
            ":name" => $data["name"],
            ":email" => $data["email"],
            ":phone" => $data["phone"] ?? null,
            ":department" => $data["department"] ?? null,
            ":position" => $data["position"] ?? null,
            ":salary" => $data["salary"] ?? null
        ]);

        return $this->db->lastInsertId();
    }

    // Update employee
    public function update(int $id, array $data)
    {
        $sql = "
            UPDATE employees
            SET
                name = :name,
                email = :email,
                phone = :phone,
                department = :department,
                position = :position,
                salary = :salary
            WHERE id = :id
        ";

        $stmt = $this->db->prepare($sql);

        return $stmt->execute([
            ":id" => $id,
            ":name" => $data["name"],
            ":email" => $data["email"],
            ":phone" => $data["phone"] ?? null,
            ":department" => $data["department"] ?? null,
            ":position" => $data["position"] ?? null,
            ":salary" => $data["salary"] ?? null
        ]);
    }

    // Delete employee
    public function delete(int $id)
    {
        $sql = "
            DELETE FROM employees
            WHERE id = :id
        ";

        $stmt = $this->db->prepare($sql);

        return $stmt->execute([
            ":id" => $id
        ]);
    }
}