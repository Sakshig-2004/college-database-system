import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      toast.success("Login Successful");
      if (res.data.role === "admin") navigate("/admin");
      else if (res.data.role === "faculty") navigate("/faculty");
      else navigate("/student");
    } catch (err) {
      toast.error("Invalid Credentials");
    }
  };

  return (
    <div className="login-page">
      <Container>
        <Row className="justify-content-center align-items-center min-vh-100">
          <Col xs={11} sm={10} md={8} lg={5} xl={4}>
            <Card className="login-card shadow-lg">
              <Card.Body>
                <h2
                  className="text-center mb-4 login-title"
                  style={{ fontFamily: "C", fontSize: "2.5rem" }}
                >
                  Login
                </h2>
                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Control
                      type="email"
                      placeholder="Email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="rounded-pill"
                    />
                  </Form.Group>
                  <Form.Group className="mb-4">
                    <Form.Control
                      type="password"
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="rounded-pill"
                    />
                  </Form.Group>
                  <Button
                    type="submit"
                    className="w-100 rounded-pill fw-bold btn-login"
                  >
                    Login
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      <style>{`
        .login-page {
          background-image: url('/src/assets/bg.jpg');
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          min-height: 100vh;
          display: flex;
          align-items: center;
        }

        .login-card {
          background-color: rgba(0, 0, 0, 0.4);
          border: none;
          border-radius: 20px;
          padding: 30px;
          color: #fff;
        }

        .login-title {
          font-size: 2rem;
          font-weight: 700;
          color: #ffffff;
          font-family: 'Segoe UI', sans-serif;
        }

        .form-control::placeholder {
          color: #cccccc;
        }

        .btn-login {
          background-color: #007bff;
          border: none;
        }

        .btn-login:hover {
          background-color: #0056b3;
        }

        @media (max-width: 576px) {
          .login-title {
            font-size: 1.6rem;
          }

          .login-card {
            padding: 25px 20px;
          }
        }
      `}</style>
    </div>
  );
}

export default Login;
