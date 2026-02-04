const card: React.CSSProperties = {
  background: "rgba(255,255,255,0.06)",
  border: "1px solid rgba(255,255,255,0.10)",
  borderRadius: 16,
  padding: 20
};

const h2: React.CSSProperties = { margin: "0 0 10px 0", fontSize: 18 };
const p: React.CSSProperties = { margin: "0 0 10px 0", lineHeight: 1.6, color: "rgba(255,255,255,0.85)" };
const small: React.CSSProperties = { margin: 0, lineHeight: 1.6, color: "rgba(255,255,255,0.7)", fontSize: 13 };

export default function Page() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(1200px 700px at 20% 10%, rgba(84, 89, 255, 0.35), transparent 60%), radial-gradient(900px 600px at 80% 30%, rgba(0, 212, 255, 0.25), transparent 55%), #070A12",
        color: "white"
      }}
    >
      <div style={{ maxWidth: 920, margin: "0 auto", padding: "56px 18px 64px 18px" }}>
        <header style={{ marginBottom: 28 }}>
          <div
            style={{
              display: "inline-block",
              padding: "6px 10px",
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.14)",
              background: "rgba(255,255,255,0.06)",
              fontSize: 12
            }}
          >
            Websites • Automation • Small business
          </div>

          <h1 style={{ margin: "14px 0 10px 0", fontSize: 44, letterSpacing: -0.6 }}>ML Automation Lab</h1>

          <p style={{ margin: 0, maxWidth: 720, lineHeight: 1.6, color: "rgba(255,255,255,0.85)", fontSize: 16 }}>
            We build fast websites and simple automations that help small businesses get found online and convert more customers.
          </p>

          <div style={{ display: "flex", gap: 12, marginTop: 18, flexWrap: "wrap" }}>
            <a
              href="mailto:crossborderlisting@gmail.com"
              style={{
                padding: "10px 14px",
                borderRadius: 12,
                border: "1px solid rgba(255,255,255,0.16)",
                background: "rgba(255,255,255,0.08)",
                color: "white",
                textDecoration: "none",
                fontSize: 14
              }}
            >
              Contact us
            </a>

            <a
              href="#whatsapp"
              style={{
                padding: "10px 14px",
                borderRadius: 12,
                border: "1px solid rgba(255,255,255,0.16)",
                background: "transparent",
                color: "white",
                textDecoration: "none",
                fontSize: 14
              }}
            >
              WhatsApp policy note
            </a>
          </div>
        </header>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 14 }}>
          <section style={card}>
            <h2 style={h2}>What we do</h2>
            <p style={p}>Websites that load fast and look premium on mobile and desktop.</p>
            <p style={p}>Lead capture, contact forms, and basic funnels.</p>
            <p style={p}>Automations for follow ups and scheduling.</p>
          </section>

          <section style={card} id="whatsapp">
            <h2 style={h2}>How we use WhatsApp</h2>
            <p style={p}>
              We use WhatsApp for customer initiated conversations and support. We message users only after they opt in by contacting us
              through our website button, QR code, or click to WhatsApp ads. We use approved templates for the first message after opt in.
            </p>
            <p style={small}>We do not send prohibited content and we do not sell personal data.</p>
          </section>

          <section style={card}>
            <h2 style={h2}>Contact</h2>
            <p style={p}>Email: crossborderlisting@gmail.com</p>
            <p style={p}>Location: Mexico City, MX</p>
          </section>

          <section style={card}>
            <h2 style={h2}>Privacy</h2>
            <p style={p}>We use contact information only to respond to inquiries and provide requested service.</p>
            <p style={p}>We do not sell personal data.</p>
          </section>
        </div>

        <footer style={{ marginTop: 28, color: "rgba(255,255,255,0.55)", fontSize: 12 }}>
          © {new Date().getFullYear()} ML Automation Lab
        </footer>
      </div>
    </main>
  );
}
