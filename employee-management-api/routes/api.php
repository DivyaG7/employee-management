<?php

session_start();

header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Credentials: true");
header("Content-Type: application/json");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit;
}

require_once __DIR__ . "/../config/database.php";
require_once __DIR__ . "/../controllers/AuthController.php";
require_once __DIR__ . "/../controllers/EmployeeController.php";
require_once __DIR__ . "/../middleware/authMiddleware.php";

$method = $_SERVER["REQUEST_METHOD"];

$uri = parse_url(
    $_SERVER["REQUEST_URI"],
    PHP_URL_PATH
);

$db = $pdo;

$authController = new AuthController($db);
$employeeController = new EmployeeController($db);



// LOGIN


if (
    $method === "POST" &&
    str_ends_with($uri, "/api/login")
) {
    $data = json_decode(
        file_get_contents("php://input"),
        true
    );

    $authController->login($data ?? []);

    exit;
}

// LOGOUT

if (
    $method === "POST" &&
    str_ends_with($uri, "/api/logout")
) {
    $authController->logout();

    exit;
}



// GET ALL EMPLOYEES


if (
    $method === "GET" &&
    str_ends_with($uri, "/api/employees")
) {
    requireAuth();

    $employeeController->index();

    exit;
}


// EMPLOYEE ID ROUTES

if (
    preg_match(
        '#/api/employees/([0-9]+)$#',
        $uri,
        $matches
    )
) {
    $employeeId = (int) $matches[1];


    // GET SINGLE EMPLOYEE
    if ($method === "GET") {

    requireAuth();

    $employeeController->show(
        $employeeId
    );

    exit;
}


    // UPDATE EMPLOYEE
    if ($method === "PUT") {

    requireAuth();

    $data = json_decode(
        file_get_contents("php://input"),
        true
    );

    $employeeController->update(
        $employeeId,
        $data ?? []
    );

    exit;
}


    // DELETE EMPLOYEE
    if ($method === "DELETE") {

    requireAuth();

    $employeeController->destroy(
        $employeeId
    );

    exit;
}
}


// CREATE EMPLOYEE


if (
    $method === "POST" &&
    str_ends_with($uri, "/api/employees")
) {
    requireAuth();

    $data = json_decode(
        file_get_contents("php://input"),
        true
    );

    $employeeController->store(
        $data ?? []
    );

    exit;
}



// NOT FOUND

http_response_code(404);

echo json_encode([
    "success" => false,
    "message" => "API endpoint not found",
    "method" => $method,
    "uri" => $uri
]);