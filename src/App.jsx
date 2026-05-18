import React from "react";

export default function TrustLayer() {
  const [formData, setFormData] = React.useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    role: '',
    terms: false,
  });

  const [logs, setLogs] = React.useState([]);
  const [submitted, setSubmitted] = React.useState(false);

  const pushLog = (message) => {
    const time = new Date().toLocaleTimeString();
    setLogs((prev) => [`[${time}] ${message}`, ...prev.slice(0, 7)]);
  };

  const validators = {
    length: formData.password.length >= 8,
    uppercase: /[A-Z]/.test(formData.password),
    lowercase: /[a-z]/.test(formData.password),
    number: /[0-9]/.test(formData.password),
    special: /[^A-Za-z0-9]/.test(formData.password),
  };

  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);
  const passwordsMatch = formData.password === formData.confirmPassword && formData.confirmPassword !== '';
  const validPhone = /^[0-9]{11}$/.test(formData.phone);

  const completedFields = [
    formData.fullName,
    formData.email,
    formData.password,
    formData.confirmPassword,
    formData.phone,
    formData.role,
  ].filter(Boolean).length;

  const validationScore = [
    validEmail,
    passwordsMatch,
    validPhone,
    validators.length,
    validators.uppercase,
    validators.lowercase,
    validators.number,
    validators.special,
    formData.terms,
  ].filter(Boolean).length;

  const strength = validationScore <= 4
    ? 'Weak'
    : validationScore <= 7
    ? 'Stable'
    : 'Secure';

  React.useEffect(() => {
    if (formData.email) {
      pushLog(validEmail ? 'Email syntax verified' : 'Invalid email pattern detected');
    }
  }, [formData.email]);

  React.useEffect(() => {
    if (formData.password) {
      pushLog(`Password strength: ${strength.toUpperCase()}`);
    }
  }, [formData.password]);

  React.useEffect(() => {
    if (formData.confirmPassword) {
      pushLog(passwordsMatch ? 'Password confirmation approved' : 'Confirm password mismatch');
    }
  }, [formData.confirmPassword]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const isFormValid =
    validEmail &&
    passwordsMatch &&
    validPhone &&
    Object.values(validators).every(Boolean) &&
    formData.terms;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    if (isFormValid) {
      pushLog('Payload approved and secured');
    } else {
      pushLog('Validation failed — payload rejected');
    }
  };

  const ValidationItem = ({ label, valid }) => (
    <div className={`rule ${valid ? 'success' : 'error'}`}>
      <span>{valid ? '✔' : '✖'}</span>
      <p>{label}</p>
    </div>
  );

  return (
    <div className="app-shell">
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: Inter, sans-serif;
          background: #0f1115;
          color: #e5e7eb;
        }

        .app-shell {
          min-height: 100vh;
          background:
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px),
            #0f1115;
          background-size: 40px 40px;
          padding: 40px;
        }

        .hero {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 60px;
          border: 1px solid rgba(255,255,255,0.08);
          padding: 40px;
          background: #151922;
          position: relative;
          overflow: hidden;
        }

        .hero::after {
          content: '';
          position: absolute;
          width: 300px;
          height: 300px;
          background: rgba(59,130,246,0.08);
          border-radius: 50%;
          right: -100px;
          top: -100px;
        }

        .hero h1 {
          font-size: 52px;
          line-height: 1;
          max-width: 700px;
          margin-bottom: 16px;
        }

        .hero p {
          color: #9ca3af;
          max-width: 600px;
          line-height: 1.7;
        }

        .badge {
          border: 1px solid rgba(34,197,94,0.4);
          color: #4ade80;
          padding: 12px 18px;
          font-size: 13px;
          letter-spacing: 1px;
          text-transform: uppercase;
          background: rgba(34,197,94,0.08);
          font-family: monospace;
        }

        .grid {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 24px;
          margin-bottom: 50px;
        }

        .panel {
          background: #151922;
          border: 1px solid rgba(255,255,255,0.07);
          padding: 28px;
        }

        .panel-title {
          display: flex;
          justify-content: space-between;
          margin-bottom: 24px;
          font-size: 14px;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: #9ca3af;
          font-family: monospace;
        }

        form {
          display: grid;
          gap: 18px;
        }

        input,
        select {
          width: 100%;
          padding: 14px;
          background: #0d1016;
          border: 1px solid #2b313d;
          color: white;
          outline: none;
        }

        input:focus,
        select:focus {
          border-color: #4ade80;
        }

        label {
          font-size: 14px;
          color: #d1d5db;
          margin-bottom: 6px;
          display: block;
        }

        .checkbox {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 14px;
        }

        button {
          padding: 16px;
          background: ${isFormValid ? '#22c55e' : '#f97316'};
          border: none;
          color: white;
          font-weight: 600;
          cursor: pointer;
          transition: 0.3s ease;
        }

        button:hover {
          opacity: 0.9;
          transform: translateY(-2px);
        }

        .console {
          background: #0d1016;
          border: 1px solid #232834;
          height: 100%;
          min-height: 400px;
          padding: 18px;
          overflow: hidden;
        }

        .log {
          padding: 12px 0;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          font-family: monospace;
          color: #9ca3af;
          font-size: 13px;
        }

        .strength {
          margin-top: 24px;
        }

        .meter {
          height: 10px;
          background: #20242d;
          margin-top: 10px;
          overflow: hidden;
        }

        .meter-fill {
          height: 100%;
          width: ${validationScore * 10}%;
          background:
            ${strength === 'Weak'
              ? '#ef4444'
              : strength === 'Stable'
              ? '#f59e0b'
              : '#22c55e'};
          transition: 0.3s ease;
        }

        .rules {
          display: grid;
          gap: 10px;
          margin-top: 20px;
        }

        .rule {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px;
          font-size: 14px;
          border: 1px solid rgba(255,255,255,0.05);
        }

        .success {
          color: #4ade80;
          background: rgba(34,197,94,0.05);
        }

        .error {
          color: #f87171;
          background: rgba(248,113,113,0.05);
        }

        .workflow {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          margin-top: 20px;
        }

        .workflow-card {
          background: #151922;
          border: 1px solid rgba(255,255,255,0.07);
          padding: 24px;
        }

        .workflow-card h3 {
          margin-bottom: 14px;
          color: white;
        }

        .workflow-card p {
          color: #9ca3af;
          line-height: 1.7;
        }

        .status-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          margin-top: 50px;
        }

        .status-card {
          padding: 20px;
          background: #151922;
          border: 1px solid rgba(255,255,255,0.06);
        }

        .status-card span {
          display: inline-block;
          margin-top: 12px;
          color: #4ade80;
          font-family: monospace;
        }

        .submit-state {
          margin-top: 18px;
          padding: 16px;
          border: 1px solid rgba(255,255,255,0.06);
          background: ${isFormValid
            ? 'rgba(34,197,94,0.06)'
            : 'rgba(248,113,113,0.06)'};
          color: ${isFormValid ? '#4ade80' : '#f87171'};
          font-weight: 600;
        }

        @media(max-width: 950px) {
          .grid,
          .workflow,
          .status-grid {
            grid-template-columns: 1fr;
          }

          .hero {
            flex-direction: column;
            align-items: flex-start;
            gap: 20px;
          }

          .hero h1 {
            font-size: 40px;
          }
        }
      `}</style>

      <section className="hero">
        <div>
          <div className="badge">Validation Engine Active</div>
          <h1>Architecting Trust in User Input</h1>
          <p>
            Real-time frontend validation engine inspired by modern application
            security systems and production-grade UX architecture.
          </p>
        </div>

        <div className="badge">SYS-ID // TR-9821A</div>
      </section>

      <section className="grid">
        <div className="panel">
          <div className="panel-title">
            <span>Input Gateway</span>
            <span>{completedFields}/6 Fields Completed</span>
          </div>

          <form onSubmit={handleSubmit}>
            <div>
              <label>Full Name</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                aria-invalid={!formData.fullName && submitted}
              />
            </div>

            <div>
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                aria-invalid={!validEmail && formData.email}
              />
            </div>

            <div>
              <label>Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
              />
            </div>

            <div>
              <label>Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
            </div>

            <div>
              <label>Phone Number</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div>
              <label>Security Role</label>
              <select name="role" value={formData.role} onChange={handleChange}>
                <option value="">Select role</option>
                <option>Frontend Engineer</option>
                <option>QA Inspector</option>
                <option>System Analyst</option>
              </select>
            </div>

            <div className="checkbox">
              <input
                type="checkbox"
                name="terms"
                checked={formData.terms}
                onChange={handleChange}
              />
              <p>Authorize secure validation processing</p>
            </div>

            <button type="submit">
              {isFormValid ? 'Payload Approved' : 'Validation Failed'}
            </button>
          </form>

          <div className="strength">
            <div className="panel-title">
              <span>Validation Strength</span>
              <span>{strength}</span>
            </div>

            <div className="meter">
              <div className="meter-fill"></div>
            </div>
          </div>

          <div className="rules">
            <ValidationItem label="Minimum 8 characters" valid={validators.length} />
            <ValidationItem label="Contains uppercase letter" valid={validators.uppercase} />
            <ValidationItem label="Contains lowercase letter" valid={validators.lowercase} />
            <ValidationItem label="Contains numeric value" valid={validators.number} />
            <ValidationItem label="Contains special character" valid={validators.special} />
            <ValidationItem label="Passwords match" valid={passwordsMatch} />
          </div>

          {submitted && (
            <div className="submit-state">
              {isFormValid
                ? 'Payload transmission secured successfully.'
                : 'Submission blocked by validation engine.'}
            </div>
          )}
        </div>

        <div className="panel">
          <div className="panel-title">
            <span>Live Validation Console</span>
            <span>REAL-TIME</span>
          </div>

          <div className="console" aria-live="polite">
            {logs.length === 0 ? (
              <div className="log">Awaiting validation activity...</div>
            ) : (
              logs.map((log, index) => (
                <div key={index} className="log">
                  {log}
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      <section>
        <div className="panel-title">
          <span>Input → Process → Output Architecture</span>
          <span>PIPELINE ACTIVE</span>
        </div>

        <div className="workflow">
          <div className="workflow-card">
            <h3>INPUT</h3>
            <p>
              User payload enters through semantic input fields with structured
              client-side collection and accessibility support.
            </p>
          </div>

          <div className="workflow-card">
            <h3>PROCESS</h3>
            <p>
              Regex logic gates inspect the payload, detect invalid patterns,
              and prevent unsafe submission events.
            </p>
          </div>

          <div className="workflow-card">
            <h3>OUTPUT</h3>
            <p>
              Approved payloads simulate secure transmission while rejected
              payloads trigger actionable feedback states.
            </p>
          </div>
        </div>
      </section>

      <section className="status-grid">
        <div className="status-card">
          <h3>Screen Reader Support</h3>
          <span>ACTIVE</span>
        </div>

        <div className="status-card">
          <h3>Keyboard Navigation</h3>
          <span>ENABLED</span>
        </div>

        <div className="status-card">
          <h3>Live Announcements</h3>
          <span>ACTIVE</span>
        </div>
      </section>
    </div>
  );
}
