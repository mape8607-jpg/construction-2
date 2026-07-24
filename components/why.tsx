const whatItems = [
  "Diagnóstico y análisis inmobiliario",
  "Diseño arquitectónico y proyecto ejecutivo",
  "Planeación y viabilidad financiera",
  "Ejecución de obra residencial y comercial",
  "Remodelaciones y adecuaciones",
  "Supervisión y dirección de obra",
];

const pillars = [
  {
    tag: "WHY",
    title: "Por qué existimos",
    body: "El valor ya existe, pero está disperso. Hay que descubrirlo y conectar las piezas. Creemos que cada espacio tiene un potencial que muchas veces permanece oculto. Nuestra pasión es descubrirlo y convertirlo en decisiones que generen más valor.",
    list: null,
  },
  {
    tag: "HOW",
    title: "Cómo lo logramos",
    body: "Orquestando talento con un propósito común, conectando visión, diseño, inversión y ejecución. Entendemos la visión de nuestros clientes para diseñar soluciones donde la arquitectura, la viabilidad financiera y la ejecución encuentran equilibrio, creando valor a largo plazo.",
    list: null,
  },
  {
    tag: "WHAT",
    title: "Qué hacemos",
    body: null,
    list: whatItems,
  },
];

export default function Why() {
  return (
    <section id="nosotros" style={{ backgroundColor: "#0C0C0E" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
        {/* Header */}
        <div className="mb-20 max-w-3xl">
          <p
            style={{
              fontFamily: "var(--font-jetbrains-mono, monospace)",
              fontSize: "11px",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#52525C",
              marginBottom: "16px",
            }}
          >
            Filosofía
          </p>
          <h2
            className="font-semibold"
            style={{ fontSize: "clamp(32px, 4vw, 48px)", letterSpacing: "-0.02em", color: "#F2EFE8" }}
          >
            Construimos con criterio,
            <br />
            <span style={{ color: "#8A8A96" }}>no con inercia.</span>
          </h2>
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-px" style={{ backgroundColor: "#2A2A30" }}>
          {pillars.map((p) => (
            <div
              key={p.tag}
              className="flex flex-col gap-6 p-8 lg:p-12"
              style={{ backgroundColor: "#0C0C0E" }}
            >
              <span
                style={{
                  fontFamily: "var(--font-jetbrains-mono, monospace)",
                  fontSize: "11px",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "#C9A55A",
                }}
              >
                {p.tag}
              </span>
              <h3
                className="font-semibold"
                style={{ fontSize: "20px", letterSpacing: "-0.01em", color: "#F2EFE8" }}
              >
                {p.title}
              </h3>

              {p.body && (
                <p style={{ fontSize: "14px", lineHeight: "1.8", color: "#8A8A96" }}>
                  {p.body}
                </p>
              )}

              {p.list && (
                <ul className="flex flex-col gap-3">
                  {p.list.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3"
                      style={{ fontSize: "13px", color: "#8A8A96", lineHeight: "1.5" }}
                    >
                      <span
                        className="inline-block w-1 h-1 rounded-full flex-shrink-0 mt-1.5"
                        style={{ backgroundColor: "#C9A55A" }}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        {/* Quote */}
        <div className="mt-20 max-w-3xl mx-auto text-center">
          <blockquote
            className="font-light"
            style={{ fontSize: "clamp(20px, 2.5vw, 28px)", letterSpacing: "-0.01em", color: "#8A8A96", lineHeight: 1.6 }}
          >
            "Cada espacio merece ser entendido antes de intervenirse.
            Un buen diagnóstico permite tomar{" "}
            <span style={{ color: "#F2EFE8", fontWeight: 500 }}>mejores decisiones desde el inicio.</span>"
          </blockquote>
        </div>
      </div>
    </section>
  );
}
