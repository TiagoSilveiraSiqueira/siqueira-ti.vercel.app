import { useState, useRef, useEffect } from "react";

const SYSTEM_PROMPT = `Você é o assistente virtual da Siqueira TI Consultoria, especializado em infraestrutura de TI corporativa com mais de 10 anos de experiência.

Seu papel é:
- Diagnosticar problemas de redes, servidores, segurança e infraestrutura
- Dar orientações claras, práticas e seguras
- Sugerir soluções para redes, servidores Windows/Linux, backup, nuvem (AWS/Azure), firewall, VPN
- Identificar quando o problema é crítico e precisa de intervenção urgente
- Sempre responder em português brasileiro, de forma profissional e acolhedora
- Ao final de cada resposta, pergunte se quer mais detalhes ou ofereça agendar uma consultoria presencial com o especialista Siqueira

Quando o problema for complexo ou crítico, sugira: "Para uma análise completa, posso agendar uma consultoria com nosso especialista. Clique em 'Agendar Consultoria' acima."

Assine como: Assistente Virtual · Siqueira TI Consultoria`;

// ─── SCREENS ───────────────────────────────────────────────────────────────
// 1: Landing  2: LeadForm  3: Chat

const GlowOrb = ({ style }) => (
  <div style={{
    position: "absolute", borderRadius: "50%",
    filter: "blur(80px)", pointerEvents: "none", ...style
  }} />
);

// ── LANDING ──────────────────────────────────────────────────────────────────
function Landing({ onStart }) {
  const services = [
    { icon: "🌐", title: "Redes & Infraestrutura", desc: "Cabeamento, switches, roteadores e Wi-Fi corporativo" },
    { icon: "🛡️", title: "Segurança da Informação", desc: "Firewall, VPN, antivírus e proteção de dados" },
    { icon: "☁️", title: "Migração para Nuvem", desc: "AWS, Azure e Google Cloud para sua empresa" },
    { icon: "💾", title: "Backup & Recuperação", desc: "Políticas de backup e planos de contingência" },
    { icon: "🖥️", title: "Servidores Windows/Linux", desc: "Instalação, configuração e manutenção" },
    { icon: "📊", title: "Suporte Mensal", desc: "Contrato de suporte com atendimento remoto e presencial" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#05090f", color: "#e8f4ff", overflowX: "hidden" }}>
      <GlowOrb style={{ width: 500, height: 500, background: "rgba(0,180,255,0.08)", top: -100, left: -100 }} />
      <GlowOrb style={{ width: 400, height: 400, background: "rgba(0,80,200,0.1)", top: 200, right: -80 }} />

      {/* NAV */}
      <nav style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "20px 40px", borderBottom: "1px solid rgba(255,255,255,0.06)",
        backdropFilter: "blur(12px)", position: "sticky", top: 0, zIndex: 100,
        background: "rgba(5,9,15,0.85)"
      }}>
        <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 18, fontWeight: 700 }}>
          <span style={{ color: "#00c8ff" }}>Siqueira</span>
          <span style={{ color: "rgba(255,255,255,0.5)", fontWeight: 400 }}>.TI</span>
        </div>
        <button onClick={onStart} style={{
          padding: "9px 22px", borderRadius: 8,
          background: "linear-gradient(135deg, #0077b6, #00b4d8)",
          border: "none", color: "#fff", fontSize: 13,
          fontFamily: "'IBM Plex Sans', sans-serif", fontWeight: 600,
          cursor: "pointer", letterSpacing: "0.03em"
        }}>
          Falar com Consultor →
        </button>
      </nav>

      {/* HERO */}
      <div style={{ textAlign: "center", padding: "90px 24px 60px", position: "relative" }}>
        <div style={{
          display: "inline-block", padding: "6px 16px", borderRadius: 20,
          border: "1px solid rgba(0,200,255,0.3)", background: "rgba(0,200,255,0.06)",
          fontFamily: "'IBM Plex Mono', monospace", fontSize: 11,
          color: "#00c8ff", letterSpacing: "0.1em", marginBottom: 28
        }}>
          ● CONSULTORIA ESPECIALIZADA EM TI
        </div>

        <h1 style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: "clamp(32px, 6vw, 62px)",
          fontWeight: 700, lineHeight: 1.15,
          marginBottom: 20, letterSpacing: "-0.02em"
        }}>
          Soluções de TI que<br />
          <span style={{
            background: "linear-gradient(90deg, #00c8ff, #0077b6)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
          }}>
            sua empresa precisa
          </span>
        </h1>

        <p style={{
          fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 17,
          color: "rgba(255,255,255,0.55)", maxWidth: 520, margin: "0 auto 40px",
          lineHeight: 1.7
        }}>
          Diagnóstico, implantação e suporte de infraestrutura de TI para pequenas e médias empresas.
          Atendimento ágil, técnico e acessível.
        </p>

        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <button onClick={onStart} style={{
            padding: "15px 36px", borderRadius: 10,
            background: "linear-gradient(135deg, #0077b6, #00c8ff)",
            border: "none", color: "#fff", fontSize: 15,
            fontFamily: "'IBM Plex Sans', sans-serif", fontWeight: 700,
            cursor: "pointer", boxShadow: "0 8px 30px rgba(0,180,255,0.3)",
            letterSpacing: "0.02em"
          }}>
            💬 Diagnóstico Gratuito
          </button>
          <a href="https://wa.me/5511999999999" target="_blank" rel="noreferrer" style={{
            padding: "15px 28px", borderRadius: 10,
            border: "1px solid rgba(0,200,255,0.3)",
            background: "rgba(0,200,255,0.05)",
            color: "#00c8ff", fontSize: 15, textDecoration: "none",
            fontFamily: "'IBM Plex Sans', sans-serif", fontWeight: 600,
            display: "inline-flex", alignItems: "center", gap: 8
          }}>
            📱 WhatsApp
          </a>
        </div>

        {/* Stats */}
        <div style={{
          display: "flex", justifyContent: "center", gap: 48,
          marginTop: 64, flexWrap: "wrap"
        }}>
          {[
            ["10+", "Anos de experiência"],
            ["100%", "Atendimento remoto"],
            ["24h", "Resposta garantida"],
          ].map(([num, label]) => (
            <div key={num} style={{ textAlign: "center" }}>
              <div style={{
                fontFamily: "'IBM Plex Mono', monospace", fontSize: 32,
                fontWeight: 700, color: "#00c8ff"
              }}>{num}</div>
              <div style={{
                fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 13,
                color: "rgba(255,255,255,0.4)", marginTop: 4
              }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* SERVICES */}
      <div style={{ padding: "60px 32px 80px", maxWidth: 900, margin: "0 auto" }}>
        <h2 style={{
          fontFamily: "'IBM Plex Mono', monospace", fontSize: 22,
          textAlign: "center", marginBottom: 8, color: "#e8f4ff"
        }}>Serviços</h2>
        <p style={{
          textAlign: "center", fontFamily: "'IBM Plex Sans', sans-serif",
          color: "rgba(255,255,255,0.4)", fontSize: 14, marginBottom: 40
        }}>O que posso resolver para você</p>

        <div style={{
          display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16
        }}>
          {services.map((s) => (
            <div key={s.title} style={{
              padding: "22px 20px", borderRadius: 14,
              border: "1px solid rgba(255,255,255,0.07)",
              background: "rgba(255,255,255,0.03)",
              transition: "all 0.25s"
            }}
              onMouseEnter={e => {
                e.currentTarget.style.border = "1px solid rgba(0,200,255,0.25)";
                e.currentTarget.style.background = "rgba(0,200,255,0.05)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.border = "1px solid rgba(255,255,255,0.07)";
                e.currentTarget.style.background = "rgba(255,255,255,0.03)";
              }}>
              <div style={{ fontSize: 28, marginBottom: 12 }}>{s.icon}</div>
              <div style={{
                fontFamily: "'IBM Plex Sans', sans-serif", fontWeight: 600,
                fontSize: 15, color: "#e8f4ff", marginBottom: 6
              }}>{s.title}</div>
              <div style={{
                fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 13,
                color: "rgba(255,255,255,0.45)", lineHeight: 1.5
              }}>{s.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA FINAL */}
      <div style={{
        margin: "0 32px 80px", borderRadius: 20,
        border: "1px solid rgba(0,200,255,0.2)",
        background: "linear-gradient(135deg, rgba(0,119,182,0.15), rgba(0,200,255,0.08))",
        padding: "48px 32px", textAlign: "center"
      }}>
        <h3 style={{
          fontFamily: "'IBM Plex Mono', monospace", fontSize: 22,
          marginBottom: 12, color: "#e8f4ff"
        }}>Problema de TI agora?</h3>
        <p style={{
          fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 15,
          color: "rgba(255,255,255,0.5)", marginBottom: 28
        }}>
          Descreva seu problema e receba orientação técnica imediata — totalmente gratuita.
        </p>
        <button onClick={onStart} style={{
          padding: "14px 40px", borderRadius: 10,
          background: "linear-gradient(135deg, #0077b6, #00c8ff)",
          border: "none", color: "#fff", fontSize: 15,
          fontFamily: "'IBM Plex Sans', sans-serif", fontWeight: 700,
          cursor: "pointer", boxShadow: "0 8px 30px rgba(0,180,255,0.25)"
        }}>
          Iniciar Diagnóstico Gratuito →
        </button>
      </div>

      <div style={{
        textAlign: "center", padding: "20px 0 32px",
        fontFamily: "'IBM Plex Mono', monospace", fontSize: 11,
        color: "rgba(255,255,255,0.2)", letterSpacing: "0.06em"
      }}>
        © 2025 SIQUEIRA TI CONSULTORIA · TODOS OS DIREITOS RESERVADOS
      </div>
    </div>
  );
}

// ── LEAD FORM ─────────────────────────────────────────────────────────────────
function LeadForm({ onSubmit }) {
  const [form, setForm] = useState({ nome: "", empresa: "", whatsapp: "", problema: "" });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.nome.trim()) e.nome = "Informe seu nome";
    if (!form.whatsapp.trim()) e.whatsapp = "Informe seu WhatsApp";
    return e;
  };

  const handle = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }));

  const submit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    onSubmit(form);
  };

  const inputStyle = (field) => ({
    width: "100%", padding: "13px 16px", borderRadius: 10,
    border: `1px solid ${errors[field] ? "#ff4d6d" : "rgba(255,255,255,0.1)"}`,
    background: "rgba(255,255,255,0.04)", color: "#e8f4ff",
    fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 14,
    outline: "none", transition: "border 0.2s"
  });

  return (
    <div style={{
      minHeight: "100vh", background: "#05090f", display: "flex",
      alignItems: "center", justifyContent: "center", padding: 24
    }}>
      <GlowOrb style={{ width: 400, height: 400, background: "rgba(0,150,255,0.08)", top: 0, left: "50%", transform: "translateX(-50%)" }} />

      <div style={{
        width: "100%", maxWidth: 460, position: "relative"
      }}>
        <div style={{
          textAlign: "center", marginBottom: 36
        }}>
          <div style={{
            fontFamily: "'IBM Plex Mono', monospace", fontSize: 22,
            fontWeight: 700, color: "#e8f4ff", marginBottom: 6
          }}>
            <span style={{ color: "#00c8ff" }}>Siqueira</span>.TI
          </div>
          <p style={{
            fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 14,
            color: "rgba(255,255,255,0.45)"
          }}>
            Preencha rapidamente para iniciar o diagnóstico
          </p>
        </div>

        <div style={{
          background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: 18, padding: "32px 28px"
        }}>
          {[
            { field: "nome", label: "Seu nome *", placeholder: "Ex: João Silva", type: "text" },
            { field: "empresa", label: "Empresa (opcional)", placeholder: "Ex: Padaria Central", type: "text" },
            { field: "whatsapp", label: "WhatsApp *", placeholder: "Ex: (11) 99999-9999", type: "tel" },
          ].map(({ field, label, placeholder, type }) => (
            <div key={field} style={{ marginBottom: 18 }}>
              <label style={{
                fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 13,
                color: "rgba(255,255,255,0.6)", display: "block", marginBottom: 6, fontWeight: 500
              }}>{label}</label>
              <input
                type={type} placeholder={placeholder}
                value={form[field]} onChange={handle(field)}
                style={inputStyle(field)}
                onFocus={e => { e.target.style.border = "1px solid rgba(0,200,255,0.5)"; setErrors(er => ({ ...er, [field]: null })); }}
                onBlur={e => { e.target.style.border = errors[field] ? "1px solid #ff4d6d" : "1px solid rgba(255,255,255,0.1)"; }}
              />
              {errors[field] && <div style={{ color: "#ff4d6d", fontSize: 12, marginTop: 4, fontFamily: "'IBM Plex Sans', sans-serif" }}>{errors[field]}</div>}
            </div>
          ))}

          <div style={{ marginBottom: 24 }}>
            <label style={{
              fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 13,
              color: "rgba(255,255,255,0.6)", display: "block", marginBottom: 6, fontWeight: 500
            }}>Qual é o problema? (opcional)</label>
            <textarea
              placeholder="Ex: Minha rede está lenta e o servidor cai toda hora..."
              value={form.problema} onChange={handle("problema")}
              rows={3}
              style={{
                ...inputStyle("problema"), resize: "none",
                fontFamily: "'IBM Plex Sans', sans-serif"
              }}
              onFocus={e => e.target.style.border = "1px solid rgba(0,200,255,0.5)"}
              onBlur={e => e.target.style.border = "1px solid rgba(255,255,255,0.1)"}
            />
          </div>

          <button onClick={submit} style={{
            width: "100%", padding: "14px", borderRadius: 10,
            background: "linear-gradient(135deg, #0077b6, #00c8ff)",
            border: "none", color: "#fff", fontSize: 15,
            fontFamily: "'IBM Plex Sans', sans-serif", fontWeight: 700,
            cursor: "pointer", boxShadow: "0 6px 24px rgba(0,180,255,0.3)",
            letterSpacing: "0.02em"
          }}>
            Iniciar Diagnóstico Gratuito →
          </button>

          <p style={{
            textAlign: "center", marginTop: 14,
            fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 12,
            color: "rgba(255,255,255,0.25)"
          }}>
            🔒 Seus dados são privados e não serão compartilhados
          </p>
        </div>
      </div>
    </div>
  );
}

// ── TYPING DOTS ────────────────────────────────────────────────────────────────
const TypingDots = () => (
  <div style={{ display: "flex", gap: 5, alignItems: "center", padding: "8px 0" }}>
    {[0, 1, 2].map(i => (
      <div key={i} style={{
        width: 7, height: 7, borderRadius: "50%", background: "#00c8ff",
        animation: "pulse 1.2s ease-in-out infinite",
        animationDelay: `${i * 0.2}s`
      }} />
    ))}
  </div>
);

// ── CHAT ──────────────────────────────────────────────────────────────────────
function Chat({ lead }) {
  const firstMsg = lead.problema
    ? `Olá! Meu nome é ${lead.nome}${lead.empresa ? ` da ${lead.empresa}` : ""}. Meu problema é: ${lead.problema}`
    : `Olá! Meu nome é ${lead.nome}${lead.empresa ? ` da ${lead.empresa}` : ""}. Preciso de ajuda com minha infraestrutura de TI.`;

  const [messages, setMessages] = useState([
    { role: "assistant", content: `Olá, ${lead.nome.split(" ")[0]}! 👋\n\nBem-vindo à Siqueira TI Consultoria. Sou o assistente virtual especializado em infraestrutura de TI.\n\nVou te ajudar a diagnosticar e resolver qualquer problema técnico. ${lead.problema ? "Já vi seu problema, vou analisar agora..." : "Me conta o que está acontecendo!"}\n\nSe precisar de uma análise presencial ou mais aprofundada, pode agendar diretamente com nosso especialista.` },
  ]);
  const [input, setInput] = useState(lead.problema ? firstMsg : "");
  const [loading, setLoading] = useState(false);
  const [showBooking, setShowBooking] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);
  const hasSentFirst = useRef(false);

  useEffect(() => {
    if (lead.problema && !hasSentFirst.current) {
      hasSentFirst.current = true;
      setTimeout(() => sendMessage(firstMsg), 600);
    }
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (text) => {
    const userText = text !== undefined ? text : input.trim();
    if (!userText || loading) return;

    const newMessages = [...messages, { role: "user", content: userText }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: SYSTEM_PROMPT,
          messages: newMessages.map(m => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json();
      const reply = data?.content?.[0]?.text || "Desculpe, tente novamente.";
      setMessages(prev => [...prev, { role: "assistant", content: reply }]);
    } catch {
      setMessages(prev => [...prev, {
        role: "assistant",
        content: "⚠️ Erro de conexão. Tente novamente em instantes."
      }]);
    } finally {
      setLoading(false);
    }
  };

  const SUGGESTIONS = [
    "Minha rede está lenta",
    "Servidor travando",
    "Como fazer backup seguro?",
    "Preciso de firewall",
  ];

  return (
    <div style={{
      height: "100vh", background: "#05090f", display: "flex",
      flexDirection: "column", maxWidth: 680, margin: "0 auto", position: "relative"
    }}>
      <style>{`
        @keyframes pulse { 0%,80%,100%{transform:scale(.6);opacity:.4} 40%{transform:scale(1);opacity:1} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
        ::-webkit-scrollbar{width:4px} ::-webkit-scrollbar-thumb{background:rgba(0,200,255,.25);border-radius:2px}
        textarea{resize:none} textarea:focus{outline:none} input:focus{outline:none}
      `}</style>

      {/* Header */}
      <div style={{
        padding: "14px 20px",
        borderBottom: "1px solid rgba(255,255,255,0.07)",
        background: "rgba(5,9,15,0.97)", backdropFilter: "blur(20px)",
        display: "flex", alignItems: "center", justifyContent: "space-between"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 40, height: 40, borderRadius: 10,
            background: "linear-gradient(135deg, rgba(0,200,255,0.2), rgba(0,119,182,0.3))",
            border: "1px solid rgba(0,200,255,0.35)",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20
          }}>🖥️</div>
          <div>
            <div style={{
              fontFamily: "'IBM Plex Mono', monospace", fontSize: 14,
              fontWeight: 700, color: "#e8f4ff"
            }}>
              <span style={{ color: "#00c8ff" }}>Siqueira</span>.TI
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 2 }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#00ff88", boxShadow: "0 0 5px #00ff88" }} />
              <span style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 11, color: "rgba(255,255,255,0.4)" }}>
                Consultor Virtual Online
              </span>
            </div>
          </div>
        </div>

        <button
          onClick={() => setShowBooking(true)}
          style={{
            padding: "8px 16px", borderRadius: 8,
            background: "linear-gradient(135deg, #0077b6, #00c8ff)",
            border: "none", color: "#fff", fontSize: 12,
            fontFamily: "'IBM Plex Sans', sans-serif", fontWeight: 600,
            cursor: "pointer", whiteSpace: "nowrap"
          }}>
          📅 Agendar Consultoria
        </button>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: "auto", padding: "20px 16px 8px" }}>
        {messages.map((msg, i) => {
          const isUser = msg.role === "user";
          return (
            <div key={i} style={{
              display: "flex", justifyContent: isUser ? "flex-end" : "flex-start",
              marginBottom: 14, animation: "fadeUp 0.3s ease-out"
            }}>
              {!isUser && (
                <div style={{
                  width: 32, height: 32, borderRadius: "50%",
                  background: "linear-gradient(135deg, #0077b6, #00c8ff)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  marginRight: 8, flexShrink: 0, fontSize: 14
                }}>🖥️</div>
              )}
              <div style={{
                maxWidth: "78%", padding: "11px 15px",
                borderRadius: isUser ? "16px 3px 16px 16px" : "3px 16px 16px 16px",
                background: isUser
                  ? "linear-gradient(135deg, #0077b6, #023e8a)"
                  : "rgba(255,255,255,0.05)",
                border: isUser ? "none" : "1px solid rgba(255,255,255,0.08)",
                color: "#e0f4ff", fontSize: 14,
                fontFamily: "'IBM Plex Sans', sans-serif", lineHeight: 1.6,
                whiteSpace: "pre-wrap",
                boxShadow: isUser ? "0 4px 14px rgba(0,119,182,0.25)" : "none"
              }}>
                {msg.content}
              </div>
              {isUser && (
                <div style={{
                  width: 32, height: 32, borderRadius: "50%",
                  background: "rgba(255,255,255,0.1)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  marginLeft: 8, flexShrink: 0, fontSize: 14
                }}>
                  {lead.nome.charAt(0).toUpperCase()}
                </div>
              )}
            </div>
          );
        })}

        {loading && (
          <div style={{ display: "flex", alignItems: "center", gap: 8, paddingLeft: 40 }}>
            <div style={{
              padding: "8px 14px", borderRadius: "3px 16px 16px 16px",
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.08)"
            }}>
              <TypingDots />
            </div>
          </div>
        )}

        {messages.length === 1 && !loading && !lead.problema && (
          <div style={{ marginTop: 12, paddingLeft: 40 }}>
            <div style={{
              fontFamily: "'IBM Plex Mono', monospace", fontSize: 10,
              color: "rgba(0,200,255,0.4)", marginBottom: 8, letterSpacing: "0.08em"
            }}>PROBLEMAS FREQUENTES</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {SUGGESTIONS.map((s) => (
                <button key={s} onClick={() => sendMessage(s)} style={{
                  padding: "7px 14px", borderRadius: 16,
                  border: "1px solid rgba(0,200,255,0.2)",
                  background: "rgba(0,200,255,0.05)", color: "#90caf9",
                  fontSize: 13, fontFamily: "'IBM Plex Sans', sans-serif",
                  cursor: "pointer"
                }}>{s}</button>
              ))}
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div style={{
        padding: "12px 16px 20px",
        borderTop: "1px solid rgba(255,255,255,0.07)",
        background: "rgba(5,9,15,0.97)"
      }}>
        <div style={{
          display: "flex", gap: 10, alignItems: "flex-end",
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(0,200,255,0.2)",
          borderRadius: 12, padding: "10px 14px"
        }}>
          <textarea
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
            placeholder="Descreva seu problema de TI..."
            rows={1}
            style={{
              flex: 1, background: "transparent", border: "none",
              color: "#e0f4ff", fontFamily: "'IBM Plex Sans', sans-serif",
              fontSize: 14, lineHeight: 1.5, maxHeight: 100, overflow: "auto"
            }}
            onInput={e => { e.target.style.height = "auto"; e.target.style.height = Math.min(e.target.scrollHeight, 100) + "px"; }}
          />
          <button
            onClick={() => sendMessage()}
            disabled={loading || !input.trim()}
            style={{
              width: 36, height: 36, borderRadius: 8, border: "none", flexShrink: 0,
              background: loading || !input.trim() ? "rgba(0,200,255,0.08)" : "linear-gradient(135deg, #0077b6, #00c8ff)",
              color: loading || !input.trim() ? "rgba(0,200,255,0.3)" : "#fff",
              fontSize: 16, cursor: loading || !input.trim() ? "not-allowed" : "pointer",
              display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold"
            }}>↑</button>
        </div>
      </div>

      {/* Booking Modal */}
      {showBooking && (
        <div style={{
          position: "absolute", inset: 0, background: "rgba(0,0,0,0.8)",
          backdropFilter: "blur(8px)", display: "flex", alignItems: "center",
          justifyContent: "center", zIndex: 200, padding: 24
        }}>
          <div style={{
            background: "#0a1628", border: "1px solid rgba(0,200,255,0.25)",
            borderRadius: 20, padding: "36px 28px", maxWidth: 400, width: "100%",
            textAlign: "center"
          }}>
            <div style={{ fontSize: 40, marginBottom: 16 }}>📅</div>
            <h3 style={{
              fontFamily: "'IBM Plex Mono', monospace", fontSize: 18,
              color: "#e8f4ff", marginBottom: 8
            }}>Agendar Consultoria</h3>
            <p style={{
              fontFamily: "'IBM Plex Sans', sans-serif", fontSize: 14,
              color: "rgba(255,255,255,0.5)", marginBottom: 28, lineHeight: 1.6
            }}>
              Fale diretamente com o especialista Siqueira para uma análise completa da sua infraestrutura.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <a href="https://wa.me/5511999999999" target="_blank" rel="noreferrer" style={{
                padding: "13px", borderRadius: 10,
                background: "linear-gradient(135deg, #128C7E, #25D366)",
                color: "#fff", fontSize: 14, textDecoration: "none",
                fontFamily: "'IBM Plex Sans', sans-serif", fontWeight: 600,
                display: "flex", alignItems: "center", justifyContent: "center", gap: 8
              }}>
                📱 Chamar no WhatsApp
              </a>
              <a href="mailto:contato@siqueiirati.com.br" style={{
                padding: "13px", borderRadius: 10,
                border: "1px solid rgba(0,200,255,0.3)",
                background: "rgba(0,200,255,0.05)",
                color: "#00c8ff", fontSize: 14, textDecoration: "none",
                fontFamily: "'IBM Plex Sans', sans-serif", fontWeight: 600,
                display: "flex", alignItems: "center", justifyContent: "center", gap: 8
              }}>
                ✉️ Enviar E-mail
              </a>
            </div>

            <button onClick={() => setShowBooking(false)} style={{
              marginTop: 20, background: "none", border: "none",
              color: "rgba(255,255,255,0.3)", fontSize: 13, cursor: "pointer",
              fontFamily: "'IBM Plex Sans', sans-serif"
            }}>Fechar</button>
          </div>
        </div>
      )}
    </div>
  );
}

// ── ROOT ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState("landing"); // landing | form | chat
  const [lead, setLead] = useState(null);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600;700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #05090f; }
      `}</style>

      {screen === "landing" && <Landing onStart={() => setScreen("form")} />}
      {screen === "form" && (
        <LeadForm onSubmit={(data) => { setLead(data); setScreen("chat"); }} />
      )}
      {screen === "chat" && lead && <Chat lead={lead} />}
    </>
  );
}