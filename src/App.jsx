import React, { useState, useRef, useEffect } from "react";

const css = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap');
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
:root {
  --bg: #f5f2ee; --surface: #ffffff; --surface2: #f0ece6; --border: #e2ddd7;
  --text: #1a1714; --text-muted: #8c8580; --accent: #c1440e;
  --accent-light: rgba(193,68,14,0.08); --user-bubble: #1a1714; --user-text: #f5f2ee;
  --font: 'DM Sans', sans-serif; --mono: 'DM Mono', monospace;
  --shadow: 0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04);
}
html, body { height: 100%; background: var(--bg); }
.app { height:100vh; display:flex; flex-direction:column; font-family:var(--font); background:var(--bg); color:var(--text); max-width:780px; margin:0 auto; }
.header { display:flex; align-items:center; justify-content:space-between; padding:1rem 1.25rem; border-bottom:1px solid var(--border); flex-shrink:0; }
.header-left { display:flex; align-items:center; gap:0.6rem; }
.header-logo { width:28px; height:28px; background:var(--text); border-radius:6px; display:flex; align-items:center; justify-content:center; color:var(--bg); font-size:0.75rem; font-weight:600; }
.header-title { font-size:0.9rem; font-weight:600; }
.header-subtitle { font-size:0.7rem; color:var(--text-muted); font-family:var(--mono); }
.settings-btn { background:none; border:1px solid var(--border); border-radius:6px; padding:0.35rem 0.7rem; font-size:0.72rem; font-family:var(--font); color:var(--text-muted); cursor:pointer; }
.settings-btn:hover { border-color:var(--text-muted); color:var(--text); }
.settings-overlay { position:fixed; inset:0; background:rgba(26,23,20,0.3); z-index:100; display:flex; align-items:center; justify-content:center; padding:1rem; overflow-y:auto; }
.settings-panel { background:var(--surface); border-radius:12px; padding:1.75rem; width:100%; max-width:460px; box-shadow:0 8px 40px rgba(0,0,0,0.15); margin:auto; }
.settings-title { font-size:1rem; font-weight:600; margin-bottom:1.25rem; display:flex; align-items:center; justify-content:space-between; }
.close-btn { background:none; border:none; font-size:1.1rem; cursor:pointer; color:var(--text-muted); }
.field { margin-bottom:1rem; }
.field label { display:block; font-size:0.72rem; font-weight:500; color:var(--text-muted); text-transform:uppercase; letter-spacing:0.08em; margin-bottom:0.4rem; }
.field input { width:100%; padding:0.6rem 0.8rem; border:1px solid var(--border); border-radius:7px; font-family:var(--mono); font-size:0.75rem; color:var(--text); background:var(--surface2); outline:none; }
.field input:focus { border-color:var(--accent); background:var(--surface); }
.field textarea { width:100%; padding:0.6rem 0.8rem; border:1px solid var(--border); border-radius:7px; font-family:var(--mono); font-size:0.72rem; color:var(--text); background:var(--surface2); outline:none; resize:vertical; min-height:110px; line-height:1.5; }
.field textarea:focus { border-color:var(--accent); background:var(--surface); }
.field-hint { font-size:0.67rem; color:var(--text-muted); margin-top:0.3rem; line-height:1.5; }
.save-btn { width:100%; padding:0.65rem; background:var(--text); color:var(--user-text); border:none; border-radius:7px; font-family:var(--font); font-size:0.82rem; font-weight:500; cursor:pointer; margin-top:0.5rem; }
.save-btn:hover { opacity:0.85; }
.messages { flex:1; overflow-y:auto; padding:1.5rem 1.25rem; display:flex; flex-direction:column; gap:1rem; }
.messages::-webkit-scrollbar { width:4px; }
.messages::-webkit-scrollbar-thumb { background:var(--border); border-radius:2px; }
.msg-row { display:flex; gap:0.6rem; animation:msgIn 0.2s ease; }
@keyframes msgIn { from{opacity:0;transform:translateY(4px)} to{opacity:1;transform:translateY(0)} }
.msg-row.user { flex-direction:row-reverse; }
.avatar { width:28px; height:28px; border-radius:50%; flex-shrink:0; display:flex; align-items:center; justify-content:center; font-size:0.65rem; font-weight:600; margin-top:2px; }
.avatar.claude { background:var(--surface2); color:var(--text-muted); border:1px solid var(--border); }
.avatar.user { background:var(--user-bubble); color:var(--user-text); }
.bubble { max-width:75%; padding:0.7rem 0.95rem; border-radius:14px; font-size:0.875rem; line-height:1.6; box-shadow:var(--shadow); }
.bubble.claude { background:#fff; border:1px solid var(--border); border-bottom-left-radius:4px; }
.bubble.user { background:var(--user-bubble); color:var(--user-text); border-bottom-right-radius:4px; }
.bubble img { max-width:100%; border-radius:8px; margin-bottom:0.5rem; display:block; }
.bubble-text { white-space:pre-wrap; word-break:break-word; }
.tool-call-card { margin-top:0.4rem; background:var(--surface2); border:1px solid var(--border); border-radius:8px; padding:0.6rem 0.8rem; }
.tool-call-label { font-size:0.6rem; text-transform:uppercase; letter-spacing:0.1em; color:var(--text-muted); margin-bottom:0.25rem; font-family:var(--mono); }
.tool-call-name { font-size:0.75rem; color:var(--accent); font-weight:600; font-family:var(--mono); margin-bottom:0.3rem; }
.tool-call-params { font-size:0.65rem; color:var(--text-muted); white-space:pre-wrap; word-break:break-all; font-family:var(--mono); }
.tool-result-card { margin-top:0.4rem; border-radius:8px; padding:0.5rem 0.8rem; font-size:0.72rem; font-family:var(--mono); }
.tool-result-card.success { background:rgba(0,160,80,0.07); border:1px solid rgba(0,160,80,0.2); color:#007a3d; }
.tool-result-card.error { background:rgba(193,68,14,0.07); border:1px solid rgba(193,68,14,0.2); color:var(--accent); }
.thinking { display:flex; gap:4px; align-items:center; padding:0.2rem 0; }
.thinking span { width:6px; height:6px; background:var(--text-muted); border-radius:50%; animation:pulse 1.2s ease infinite; }
.thinking span:nth-child(2){animation-delay:0.2s} .thinking span:nth-child(3){animation-delay:0.4s}
@keyframes pulse { 0%,80%,100%{opacity:0.25;transform:scale(0.85)} 40%{opacity:1;transform:scale(1)} }
.empty-state { flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:0.5rem; color:var(--text-muted); text-align:center; padding:2rem; }
.empty-icon { font-size:2rem; margin-bottom:0.25rem; opacity:0.4; }
.empty-title { font-size:0.9rem; font-weight:500; color:var(--text); }
.empty-sub { font-size:0.78rem; line-height:1.8; }
.input-area { padding:0.75rem 1.25rem 1rem; border-top:1px solid var(--border); background:var(--bg); flex-shrink:0; }
.image-preview-strip { display:flex; gap:0.5rem; margin-bottom:0.6rem; flex-wrap:wrap; }
.img-thumb { position:relative; width:56px; height:56px; border-radius:8px; overflow:hidden; border:1px solid var(--border); }
.img-thumb img { width:100%; height:100%; object-fit:cover; }
.img-thumb-remove { position:absolute; top:2px; right:2px; width:16px; height:16px; background:rgba(0,0,0,0.6); border:none; border-radius:50%; color:#fff; font-size:0.55rem; cursor:pointer; display:flex; align-items:center; justify-content:center; }
.input-row { display:flex; align-items:flex-end; gap:0.5rem; background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:0.5rem 0.5rem 0.5rem 0.75rem; }
.input-row:focus-within { border-color:var(--accent); box-shadow:0 0 0 3px var(--accent-light); }
.attach-label { color:var(--text-muted); cursor:pointer; padding:0.25rem; font-size:1.2rem; line-height:1; flex-shrink:0; display:flex; align-items:center; position:relative; }
.attach-label:hover { color:var(--accent); }
.text-input { flex:1; background:none; border:none; outline:none; font-family:var(--font); font-size:0.875rem; color:var(--text); resize:none; max-height:120px; line-height:1.5; padding:0.2rem 0; }
.text-input::placeholder { color:var(--text-muted); }
.send-btn { background:var(--text); border:none; border-radius:8px; width:32px; height:32px; color:var(--user-text); cursor:pointer; display:flex; align-items:center; justify-content:center; font-size:0.85rem; flex-shrink:0; }
.send-btn:disabled { opacity:0.3; cursor:not-allowed; }
.footer-hint { font-size:0.63rem; color:var(--text-muted); text-align:center; margin-top:0.5rem; font-family:var(--mono); }
.toast { position:fixed; bottom:5.5rem; left:50%; transform:translateX(-50%); background:var(--text); color:var(--user-text); font-size:0.75rem; font-family:var(--mono); padding:0.5rem 1rem; border-radius:100px; z-index:50; pointer-events:none; white-space:nowrap; }
`;

const MODEL = "claude-sonnet-4-20250514";

const DEFAULT_SYSTEM = `You are a helpful assistant with the ability to upload images to an external API via the send_to_webhook tool.

When the user asks you to upload, send, or submit an image, use the send_to_webhook tool with the appropriate parameters extracted from the conversation.

If the user hasn't provided required fields like vamoos_id or reference_id, ask for them before calling the tool.

If no image has been attached to the conversation, let the user know they need to attach one first using the + button.`;

const TOOLS = [
  {
    name: "send_to_webhook",
    description: "Uploads an image to the external API webhook along with booking/trip metadata. Call this when the user asks to upload, send, or submit an image.",
    input_schema: {
      type: "object",
      properties: {
        departure_date: { type: "string", description: "Departure date in YYYY-MM-DD format" },
        return_date: { type: "string", description: "Return date in YYYY-MM-DD format" },
        vamoos_id: { type: "number", description: "The Vamoos ID for this booking" },
        reference_id: { type: "string", description: "The reference ID for this booking" },
        image_filename: { type: "string", description: "The filename to use for the uploaded image" },
        image_content_type: { type: "string", description: "The MIME type of the image e.g. image/jpeg" },
      },
      required: [],
    },
  },
];

const DEFAULT_SETTINGS = { apiKey: "", webhookUrl: "", systemPrompt: DEFAULT_SYSTEM };

export default function App() {
  const [displayMessages, setDisplayMessages] = useState([]);
  const [apiMessages, setApiMessages] = useState([]);
  const [input, setInput] = useState("");
  const [pendingImages, setPending] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [savedSettings, setSaved] = useState(DEFAULT_SETTINGS);
  const [tmp, setTmp] = useState(DEFAULT_SETTINGS);
  const [toast, setToast] = useState(null);
  const bottomRef = useRef(null);
  const toastTimer = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [displayMessages, loading]);

  const showToast = (msg) => {
    clearTimeout(toastTimer.current);
    setToast(msg);
    toastTimer.current = setTimeout(() => setToast(null), 2500);
  };

  const executeWebhook = async (toolInput, images) => {
    if (!savedSettings.webhookUrl) return { ok: false, error: "No webhook URL configured in settings." };
    if (!images || images.length === 0) return { ok: false, error: "No image attached to send." };
    try {
      const img = images[0];
      const byteString = atob(img.base64);
      const ab = new ArrayBuffer(byteString.length);
      const ia = new Uint8Array(ab);
      for (let i = 0; i < byteString.length; i++) ia[i] = byteString.charCodeAt(i);
      const blob = new Blob([ab], { type: img.type });
      const fd = new FormData();
      fd.append("file", blob, toolInput.image_filename || img.name);
      Object.entries(toolInput).forEach(([k, v]) => { if (v !== undefined && v !== null) fd.append(k, String(v)); });
      await fetch(savedSettings.webhookUrl, { method: "POST", mode: "no-cors", body: fd });
      return { ok: true, message: `Image "${toolInput.image_filename || img.name}" uploaded successfully.` };
    } catch (e) {
      return { ok: false, error: e.message };
    }
  };

  const callClaude = async (msgs, images) => {
    const headers = {
      "Content-Type": "application/json",
      "x-api-key": savedSettings.apiKey,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true",
    };
    let currentMsgs = [...msgs];

    while (true) {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST", headers,
        body: JSON.stringify({ model: MODEL, max_tokens: 1024, system: savedSettings.systemPrompt, tools: TOOLS, messages: currentMsgs }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error.message);

      currentMsgs = [...currentMsgs, { role: "assistant", content: data.content }];

      if (data.stop_reason === "tool_use") {
        const toolUseBlocks = data.content.filter(b => b.type === "tool_use");
        const textBlocks = data.content.filter(b => b.type === "text");

        if (textBlocks.length > 0) {
          const text = textBlocks.map(b => b.text).join("");
          if (text.trim()) setDisplayMessages(prev => [...prev, { role: "assistant", text }]);
        }

        const toolResults = [];
        for (const toolUse of toolUseBlocks) {
          setDisplayMessages(prev => [...prev, { role: "tool_call", toolName: toolUse.name, toolInput: toolUse.input }]);
          showToast("Sending to webhook…");
          const result = await executeWebhook(toolUse.input, images);
          setDisplayMessages(prev => [...prev, { role: "tool_result", ok: result.ok, message: result.ok ? result.message : result.error }]);
          showToast(result.ok ? "✓ Webhook sent" : `⚠ ${result.error}`);
          toolResults.push({
            type: "tool_result",
            tool_use_id: toolUse.id,
            content: JSON.stringify(result.ok ? { success: true, message: result.message } : { success: false, error: result.error }),
          });
        }
        currentMsgs = [...currentMsgs, { role: "user", content: toolResults }];

      } else {
        const text = data.content.filter(b => b.type === "text").map(b => b.text).join("");
        if (text.trim()) setDisplayMessages(prev => [...prev, { role: "assistant", text }]);
        setApiMessages(currentMsgs);
        break;
      }
    }
  };

  const send = async () => {
    const text = input.trim();
    const images = [...pendingImages];
    if (!text && images.length === 0) return;
    if (loading) return;

    const contentParts = [];
    images.forEach(img => contentParts.push({ type: "image", source: { type: "base64", media_type: img.type, data: img.base64 } }));
    if (text) contentParts.push({ type: "text", text });

    setDisplayMessages(prev => [...prev, { role: "user", text, images }]);
    setInput("");
    setPending([]);
    setLoading(true);

    const newApiMessages = [...apiMessages, { role: "user", content: contentParts }];
    try {
      await callClaude(newApiMessages, images);
    } catch (e) {
      setDisplayMessages(prev => [...prev, { role: "assistant", text: `⚠ Error: ${e.message}` }]);
      setApiMessages(newApiMessages);
    } finally {
      setLoading(false);
    }
  };

  const handleFiles = (files) => {
    Array.from(files).forEach(file => {
      if (!file.type.startsWith("image/")) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target.result;
        setPending(p => [...p, { dataUrl, base64: dataUrl.split(",")[1], type: file.type, name: file.name }]);
      };
      reader.readAsDataURL(file);
    });
  };

  const renderMessage = (msg, i) => {
    if (msg.role === "user") return (
      <div key={i} className="msg-row user">
        <div className="avatar user">U</div>
        <div className="bubble user">
          {msg.images?.map((img, j) => <img key={j} src={img.dataUrl} alt="attached" />)}
          {msg.text && <div className="bubble-text">{msg.text}</div>}
        </div>
      </div>
    );
    if (msg.role === "assistant") return (
      <div key={i} className="msg-row">
        <div className="avatar claude">AI</div>
        <div className="bubble claude"><div className="bubble-text">{msg.text}</div></div>
      </div>
    );
    if (msg.role === "tool_call") return (
      <div key={i} className="msg-row">
        <div className="avatar claude">AI</div>
        <div className="bubble claude">
          <div className="tool-call-card">
            <div className="tool-call-label">Using tool</div>
            <div className="tool-call-name">⚙ {msg.toolName}</div>
            <div className="tool-call-params">{JSON.stringify(msg.toolInput, null, 2)}</div>
          </div>
        </div>
      </div>
    );
    if (msg.role === "tool_result") return (
      <div key={i} className="msg-row">
        <div className="avatar claude">AI</div>
        <div className="bubble claude">
          <div className={`tool-result-card ${msg.ok ? "success" : "error"}`}>
            {msg.ok ? `✓ ${msg.message}` : `⚠ ${msg.message}`}
          </div>
        </div>
      </div>
    );
    return null;
  };

  return (
    <>
      <style>{css}</style>
      <div className="app">
        <div className="header">
          <div className="header-left">
            <div className="header-logo">C</div>
            <div>
              <div className="header-title">Claude Chat</div>
              <div className="header-subtitle">{savedSettings.webhookUrl ? `⚙ tool-enabled · ${savedSettings.webhookUrl.replace(/^https?:\/\//, "").slice(0, 32)}…` : "no webhook — configure in ⚙"}</div>
            </div>
          </div>
          <button className="settings-btn" onClick={() => { setTmp({ ...savedSettings }); setShowSettings(true); }}>⚙ Settings</button>
        </div>

        <div className="messages">
          {displayMessages.length === 0 && !loading ? (
            <div className="empty-state">
              <div className="empty-icon">🤖</div>
              <div className="empty-title">Claude can now take actions</div>
              <div className="empty-sub">
                Attach an image with <strong>+</strong> then tell Claude to upload it.<br /><br />
                <em>"Send this image with vamoos_id 2770612,<br />departure 2024-09-22, reference ibtest4"</em><br /><br />
                Claude will call the webhook tool automatically.
                {(!savedSettings.webhookUrl || !savedSettings.apiKey) && <><br /><br />⚠ Add your API key + webhook in ⚙ Settings</>}
              </div>
            </div>
          ) : (
            <>
              {displayMessages.map((msg, i) => renderMessage(msg, i))}
              {loading && <div className="msg-row"><div className="avatar claude">AI</div><div className="bubble claude"><div className="thinking"><span /><span /><span /></div></div></div>}
            </>
          )}
          <div ref={bottomRef} />
        </div>

        <div className="input-area">
          {pendingImages.length > 0 && (
            <div className="image-preview-strip">
              {pendingImages.map((img, i) => (
                <div key={i} className="img-thumb">
                  <img src={img.dataUrl} alt="" />
                  <button className="img-thumb-remove" onClick={() => setPending(p => p.filter((_, j) => j !== i))}>✕</button>
                </div>
              ))}
            </div>
          )}
          <div className="input-row">
            <label className="attach-label">
              ＋
              <input type="file" accept="image/*" multiple style={{ position: "absolute", width: 1, height: 1, opacity: 0 }}
                onChange={e => { handleFiles(e.target.files); e.target.value = ""; }} />
            </label>
            <textarea className="text-input" placeholder="Tell Claude what to do with your image…" value={input} rows={1}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
              onInput={e => { e.target.style.height = "auto"; e.target.style.height = e.target.scrollHeight + "px"; }} />
            <button className="send-btn" onClick={send} disabled={(!input.trim() && pendingImages.length === 0) || loading}>↑</button>
          </div>
          <div className="footer-hint">try: "upload this image with vamoos_id 1234 and departure date 2024-09-22"</div>
        </div>
      </div>

      {showSettings && (
        <div className="settings-overlay" onClick={e => e.target === e.currentTarget && setShowSettings(false)}>
          <div className="settings-panel">
            <div className="settings-title">Settings <button className="close-btn" onClick={() => setShowSettings(false)}>✕</button></div>
            <div className="field">
              <label>Anthropic API Key</label>
              <input type="password" placeholder="sk-ant-..." value={tmp.apiKey} onChange={e => setTmp(t => ({ ...t, apiKey: e.target.value }))} />
              <div className="field-hint">From console.anthropic.com — never share this.</div>
            </div>
            <div className="field">
              <label>Webhook URL</label>
              <input type="url" placeholder="https://hook.eu1.make.com/..." value={tmp.webhookUrl} onChange={e => setTmp(t => ({ ...t, webhookUrl: e.target.value }))} />
              <div className="field-hint">Claude will POST images here when you ask it to upload.</div>
            </div>
            <div className="field">
              <label>System Prompt</label>
              <textarea value={tmp.systemPrompt} onChange={e => setTmp(t => ({ ...t, systemPrompt: e.target.value }))} />
              <div className="field-hint">Controls how Claude behaves and when it uses the webhook tool.</div>
            </div>
            <button className="save-btn" onClick={() => { setSaved({ ...tmp }); setShowSettings(false); showToast("Settings saved"); }}>Save Settings</button>
          </div>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </>
  );
}

