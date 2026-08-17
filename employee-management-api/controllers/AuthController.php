<?php

require_once __DIR__ . "/../models/User.php";

class AuthController
{
    private User $userModel;

    public function __construct(PDO $db)
    {
        $this->userModel = new User($db);
    }

    public function login(array $data): void
    {
        if (
            empty($data["email"]) ||
            empty($data["password"])
        ) {
            http_response_code(400);

            echo json_encode([
                "success" => false,
                "message" => "Email and password are required"
            ]);

            return;
        }

        $email = trim($data["email"]);
        $password = $data["password"];

        $user = $this->userModel->findByEmail($email);

        if (!$user) {
            http_response_code(401);

            echo json_encode([
                "success" => false,
                "message" => "Invalid email or password"
            ]);

            return;
        }

        if (!password_verify($password, $user["password"])) {
            http_response_code(401);

            echo json_encode([
                "success" => false,
                "message" => "Invalid email or password"
            ]);

            return;
        }

        $_SESSION["user"] = [
           "id" => $user["id"],
           "name" => $user["name"],
           "email" => $user["email"]
        ];

        echo json_encode([
            "success" => true,
            "message" => "Login successful",
            "user" => [
                "id" => $user["id"],
                "name" => $user["name"],
                "email" => $user["email"]
            ]
        ]);
    }


    public function logout(): void
{
    $_SESSION = [];

    if (ini_get("session.use_cookies")) {

        $params = session_get_cookie_params();

        setcookie(
            session_name(),
            "",
            time() - 42000,
            $params["path"],
            $params["domain"],
            $params["secure"],
            $params["httponly"]
        );
    }

    session_destroy();

    echo json_encode([
        "success" => true,
        "message" => "Logout successful"
    ]);
}
}