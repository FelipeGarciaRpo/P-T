import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import ReCAPTCHA from 'react-google-recaptcha';
import Swal from 'sweetalert2';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import './login.css';
import ShieldModel from '../../components/shield/shield';

const RECAPTCHA_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY || '6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI';

const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'El correo es obligatorio')
    .email('Ingresa un correo válido'),
  password: z
    .string()
    .min(1, 'La contraseña es obligatoria')
    .min(4, 'Mínimo 4 caracteres'),
});

const SPARKS = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  left: `${(i * 6.3 + 3) % 100}%`,
  top:  `${(i * 5.7 + 8) % 100}%`,
  sd:   `${3.5 + (i % 5) * 0.6}s`,
  delay: `${(i % 4) * 0.4}s`,
}));

export default function Login() {
  const navigate = useNavigate();
  const [captchaValido, setCaptchaValido] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

const handleLogin = async (data) => {
  if (!captchaValido) {
    return Swal.fire({
      title: 'Atención',
      text: 'Por favor, resuelve el Captcha para continuar',
      icon: 'warning',
      background: '#111',
      color: '#f0f0f0',
      confirmButtonColor: '#e23636',
    });
  }

  setLoading(true);

  try {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: data.email, password: data.password }),
    });

    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.message || 'Credenciales incorrectas');
    }

    const { token, user } = await res.json();

    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));

    Swal.fire({
      title: '¡Acceso autorizado!',
      text: 'Bienvenido al portal de S.H.I.E.L.D.',
      icon: 'success',
      timer: 1500,
      showConfirmButton: false,
      background: '#111',
      color: '#f0f0f0',
      iconColor: '#e23636',
    }).then(() => navigate('/dashboard'));

  } catch (err) {
    Swal.fire({
      title: 'Acceso denegado',
      text: err.message || 'Error al conectar con el servidor.',
      icon: 'error',
      background: '#111',
      color: '#f0f0f0',
      confirmButtonColor: '#e23636',
    });
  } finally {
    setLoading(false);
  }
};

  return (
    <Container fluid className="login-page p-0 m-0">
      <Row className="h-100 m-0">
        <Col lg={7} className="login-shield-col d-none d-lg-block p-0">

          <div className="login-shield-brand">
            <span className="login-shield-logo">MARVEL</span>
            <span className="login-shield-tagline">Portal S.H.I.E.L.D.</span>
          </div>
          <ShieldModel />
        </Col>

        <Col xs={12} className="login-mobile-banner d-lg-none p-0">
          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            <ShieldModel />
            <div style={{ position: 'absolute', top: '1.25rem', left: '1.25rem', zIndex: 10 }}>
              <span className="login-shield-logo marvel-logo">MARVEL</span>
            </div>
          </div>
        </Col>
        <Col xs={12} lg={5} className="login-form-col">
          <div className="login-form-inner">

            <div className="mb-4 d-none d-lg-block">
              <span className="marvel-logo">MARVEL</span>
            </div>

            <h3 className="login-title">Iniciar sesión</h3>
            <p className="login-subtitle mb-4">Bienvenido al portal de S.H.I.E.L.D.</p>
            <Form onSubmit={handleSubmit(handleLogin)} noValidate>
              <Form.Group className="mb-3">
                <Form.Label className="login-label">
                  Correo electrónico <span style={{ color: '#e23636' }}>*</span>
                </Form.Label>
                <Form.Control
                  className={`login-input ${errors.email ? 'login-input--error' : ''}`}
                  type="email"
                  placeholder="admin@admin.com"
                  {...register('email')}
                />
                {errors.email && (
                  <span className="login-error">{errors.email.message}</span>
                )}
              </Form.Group>
              <Form.Group className="mb-2">
                <Form.Label className="login-label">
                  Contraseña <span style={{ color: '#e23636' }}>*</span>
                </Form.Label>
                <Form.Control
                  className={`login-input ${errors.password ? 'login-input--error' : ''}`}
                  type="password"
                  placeholder="••••••••"
                  {...register('password')}
                />
                {errors.password && (
                  <span className="login-error">{errors.password.message}</span>
                )}
              </Form.Group>

              <div className="d-flex justify-content-end mb-4">
                <a href="#" className="forgot-link">¿Olvidaste tu contraseña?</a>
              </div>

              <div className="recaptcha-wrap mb-4">
                <ReCAPTCHA
                  sitekey={RECAPTCHA_KEY}
                  theme="dark"
                  onChange={(token) => setCaptchaValido(!!token)}
                  onExpired={() => setCaptchaValido(false)}
                />
              </div>

              <Button
                type="submit"
                className="w-100 login-btn text-white"
                disabled={loading}
              >
                {loading ? 'Verificando...' : 'Iniciar sesión →'}
              </Button>

            </Form>

            <p className="login-footer-text">
              © {new Date().getFullYear()} — Podria estar haciendo esto todo el día
            </p>

          </div>
        </Col>
      </Row>
    </Container>
  );
}