"use client";

import { useEffect, useRef, useState } from "react";

// ====== INGA UNGA DETAILS MAATHUNGA ======
const SUPPORT_PHONE = "+919999999999"; // call ku
const WHATSAPP_NUMBER = "919999999999"; // country code ooda, + illama
const WHATSAPP_TEXT = "Hi Banana Team,.";
// =========================================

// ====== LANGUAGES: pudhu language add panna inga oru block add pannunga ======
const LANGS = {
  en: {
    label: "English",
    ui: {
      support: "Customer Support",
      chat: "🤖 Chat with us",
      back: "← Back",
      call: "Call us",
      whatsapp: "Message us (WhatsApp)",
      assistant: "Chat with assistant",
      hours: "Mon–Sat, 9 AM – 7 PM",
      placeholder: "Type your question...",
      send: "Send",
    },
    greet: "Hello! 👋 I'm the Banana assistant. How can I help you?",
    order: "To check your order status, go to the 'My Orders' page. Share your Order ID and I'll help.",
    delivery: "Delivery usually takes 3-5 working days. Free delivery above ₹499.",
    return: "You can return/exchange within 7 days. The product must be unused.",
    payment: "We accept UPI, Cards, Net Banking and Cash on Delivery.",
    offer: "See active offers in the 'Deals of the Day' section on the Home page.",
    human: "To talk to an agent, tap the 'Call' button.",
    fallback: "Sorry, I didn't get that. Ask about orders, delivery, returns or payment, or use Call / Message.",
  },
  ta: {
    label: "தமிழ்",
    ui: {
      support: "வாடிக்கையாளர் உதவி",
      chat: "🤖 எங்களுடன் அரட்டை",
      back: "← பின்",
      call: "எங்களை அழைக்கவும்",
      whatsapp: "செய்தி அனுப்பவும் (WhatsApp)",
      assistant: "உதவியாளருடன் அரட்டை",
      hours: "திங்கள்–சனி, காலை 9 – மாலை 7",
      placeholder: "உங்கள் கேள்வியை எழுதுங்கள்...",
      send: "அனுப்பு",
    },
    greet: "வணக்கம்! 👋 நான் Banana உதவியாளர். எப்படி உதவலாம்?",
    order: "ஆர்டர் நிலையை அறிய 'My Orders' பக்கத்திற்குச் செல்லுங்கள். ஆர்டர் ID கொடுத்தால் நான் உதவுகிறேன்.",
    delivery: "டெலிவரி பொதுவாக 3-5 வேலை நாட்கள் ஆகும். ₹499-க்கு மேல் இலவச டெலிவரி.",
    return: "7 நாட்களுக்குள் ரிட்டர்ன்/எக்ஸ்சேஞ்ச் செய்யலாம். பொருளை பயன்படுத்தியிருக்கக் கூடாது.",
    payment: "UPI, கார்டுகள், நெட் பேங்கிங், கேஷ் ஆன் டெலிவரி அனைத்தும் ஏற்கிறோம்.",
    offer: "தற்போதைய ஆஃபர்களை Home பக்கத்தில் 'Deals of the Day' பகுதியில் பாருங்கள்.",
    human: "ஏஜென்டிடம் பேச 'Call' பட்டனை அழுத்துங்கள்.",
    fallback: "மன்னிக்கவும், புரியவில்லை. ஆர்டர், டெலிவரி, ரிட்டர்ன், பேமெண்ட் பற்றி கேளுங்கள், அல்லது Call / Message பயன்படுத்துங்கள்.",
  },
  tl: {
    label: "Tanglish",
    ui: {
      support: "Customer Support",
      chat: "🤖 Chat with us",
      back: "← Back",
      call: "Call us",
      whatsapp: "Message us (WhatsApp)",
      assistant: "Chat with assistant",
      hours: "Mon–Sat, 9 AM – 7 PM",
      placeholder: "Unga question ah type pannunga...",
      send: "Send",
    },
    greet: "Vanakkam! 👋 Naan Banana assistant. Epdi help pannattum?",
    order: "Order status paaka 'My Orders' page ku ponga. Order ID kudutha naan help pannuren.",
    delivery: "Delivery generally 3-5 working days edukkum. Free delivery ₹499 mela.",
    return: "7 naal kulla return/exchange pannalaam. Product use pannama irukkanum.",
    payment: "UPI, Cards, Net Banking, Cash on Delivery ellam accept pannurom.",
    offer: "Active offers Home page la 'Deals of the Day' section la paarunga.",
    human: "Agent kitta pesa 'Call' button ah click pannunga.",
    fallback: "Sorry, puriyala. Order, delivery, return, payment pathi kelunga, illana Call / Message use pannunga.",
  },
  hi: {
    label: "हिन्दी",
    ui: {
      support: "कस्टमर सपोर्ट",
      chat: "🤖 हमसे चैट करें",
      back: "← वापस",
      call: "हमें कॉल करें",
      whatsapp: "मैसेज करें (WhatsApp)",
      assistant: "असिस्टेंट से चैट करें",
      hours: "सोम–शनि, सुबह 9 – शाम 7",
      placeholder: "अपना सवाल लिखें...",
      send: "भेजें",
    },
    greet: "नमस्ते! 👋 मैं Banana असिस्टेंट हूँ। मैं कैसे मदद करूँ?",
    order: "ऑर्डर की स्थिति देखने के लिए 'My Orders' पेज पर जाएँ। ऑर्डर ID दें तो मैं मदद करूँगा।",
    delivery: "डिलीवरी आमतौर पर 3-5 कार्य दिवस में होती है। ₹499 से ऊपर मुफ़्त डिलीवरी।",
    return: "7 दिनों के अंदर रिटर्न/एक्सचेंज कर सकते हैं। प्रोडक्ट इस्तेमाल न किया गया हो।",
    payment: "UPI, कार्ड, नेट बैंकिंग और कैश ऑन डिलीवरी सभी स्वीकार करते हैं।",
    offer: "चालू ऑफ़र होम पेज के 'Deals of the Day' सेक्शन में देखें।",
    human: "एजेंट से बात करने के लिए 'Call' बटन दबाएँ।",
    fallback: "माफ़ कीजिए, समझ नहीं आया। ऑर्डर, डिलीवरी, रिटर्न या पेमेंट के बारे में पूछें, या Call / Message का उपयोग करें।",
  },
  te: {
    label: "తెలుగు",
    ui: {
      support: "కస్టమర్ సపోర్ట్",
      chat: "🤖 మాతో చాట్ చేయండి",
      back: "← వెనుకకు",
      call: "మాకు కాల్ చేయండి",
      whatsapp: "మెసేజ్ చేయండి (WhatsApp)",
      assistant: "అసిస్టెంట్‌తో చాట్",
      hours: "సోమ–శని, ఉ. 9 – సా. 7",
      placeholder: "మీ ప్రశ్న టైప్ చేయండి...",
      send: "పంపు",
    },
    greet: "నమస్కారం! 👋 నేను Banana అసిస్టెంట్‌ని. ఎలా సహాయం చేయాలి?",
    order: "ఆర్డర్ స్థితి చూడటానికి 'My Orders' పేజీకి వెళ్లండి. ఆర్డర్ ID ఇస్తే నేను సహాయం చేస్తాను.",
    delivery: "డెలివరీ సాధారణంగా 3-5 పని దినాలు పడుతుంది. ₹499 పైన ఉచిత డెలివరీ.",
    return: "7 రోజుల్లోపు రిటర్న్/ఎక్స్‌ఛేంజ్ చేయవచ్చు. ఉత్పత్తిని వాడి ఉండకూడదు.",
    payment: "UPI, కార్డులు, నెట్ బ్యాంకింగ్, క్యాష్ ఆన్ డెలివరీ అన్నీ అంగీకరిస్తాము.",
    offer: "ప్రస్తుత ఆఫర్లను హోమ్ పేజీలోని 'Deals of the Day' విభాగంలో చూడండి.",
    human: "ఏజెంట్‌తో మాట్లాడటానికి 'Call' బటన్ నొక్కండి.",
    fallback: "క్షమించండి, అర్థం కాలేదు. ఆర్డర్, డెలివరీ, రిటర్న్, పేమెంట్ గురించి అడగండి, లేదా Call / Message ఉపయోగించండి.",
  },
  kn: {
    label: "ಕನ್ನಡ",
    ui: {
      support: "ಗ್ರಾಹಕ ಸಹಾಯ",
      chat: "🤖 ನಮ್ಮೊಂದಿಗೆ ಚಾಟ್",
      back: "← ಹಿಂದೆ",
      call: "ನಮಗೆ ಕರೆ ಮಾಡಿ",
      whatsapp: "ಸಂದೇಶ ಕಳುಹಿಸಿ (WhatsApp)",
      assistant: "ಸಹಾಯಕನೊಂದಿಗೆ ಚಾಟ್",
      hours: "ಸೋಮ–ಶನಿ, ಬೆ. 9 – ಸಂ. 7",
      placeholder: "ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಟೈಪ್ ಮಾಡಿ...",
      send: "ಕಳುಹಿಸಿ",
    },
    greet: "ನಮಸ್ಕಾರ! 👋 ನಾನು Banana ಸಹಾಯಕ. ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?",
    order: "ಆರ್ಡರ್ ಸ್ಥಿತಿ ನೋಡಲು 'My Orders' ಪುಟಕ್ಕೆ ಹೋಗಿ. ಆರ್ಡರ್ ID ಕೊಟ್ಟರೆ ನಾನು ಸಹಾಯ ಮಾಡುತ್ತೇನೆ.",
    delivery: "ಡೆಲಿವರಿ ಸಾಮಾನ್ಯವಾಗಿ 3-5 ಕೆಲಸದ ದಿನಗಳು ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ. ₹499 ಮೇಲೆ ಉಚಿತ ಡೆಲಿವರಿ.",
    return: "7 ದಿನಗಳೊಳಗೆ ರಿಟರ್ನ್/ಎಕ್ಸ್‌ಚೇಂಜ್ ಮಾಡಬಹುದು. ಉತ್ಪನ್ನ ಬಳಸಿರಬಾರದು.",
    payment: "UPI, ಕಾರ್ಡ್, ನೆಟ್ ಬ್ಯಾಂಕಿಂಗ್, ಕ್ಯಾಶ್ ಆನ್ ಡೆಲಿವರಿ ಎಲ್ಲವನ್ನೂ ಸ್ವೀಕರಿಸುತ್ತೇವೆ.",
    offer: "ಪ್ರಸ್ತುತ ಆಫರ್‌ಗಳನ್ನು ಹೋಮ್ ಪುಟದ 'Deals of the Day' ವಿಭಾಗದಲ್ಲಿ ನೋಡಿ.",
    human: "ಏಜೆಂಟ್ ಜೊತೆ ಮಾತನಾಡಲು 'Call' ಬಟನ್ ಒತ್ತಿ.",
    fallback: "ಕ್ಷಮಿಸಿ, ಅರ್ಥವಾಗಲಿಲ್ಲ. ಆರ್ಡರ್, ಡೆಲಿವರಿ, ರಿಟರ್ನ್, ಪೇಮೆಂಟ್ ಬಗ್ಗೆ ಕೇಳಿ, ಅಥವಾ Call / Message ಬಳಸಿ.",
  },
  ml: {
    label: "മലയാളം",
    ui: {
      support: "കസ്റ്റമർ സപ്പോർട്ട്",
      chat: "🤖 ഞങ്ങളുമായി ചാറ്റ് ചെയ്യൂ",
      back: "← തിരികെ",
      call: "ഞങ്ങളെ വിളിക്കൂ",
      whatsapp: "സന്ദേശം അയക്കൂ (WhatsApp)",
      assistant: "അസിസ്റ്റന്റുമായി ചാറ്റ്",
      hours: "തിങ്കൾ–ശനി, രാ. 9 – വൈ. 7",
      placeholder: "നിങ്ങളുടെ ചോദ്യം ടൈപ്പ് ചെയ്യൂ...",
      send: "അയക്കൂ",
    },
    greet: "നമസ്കാരം! 👋 ഞാൻ Banana അസിസ്റ്റന്റ് ആണ്. എങ്ങനെ സഹായിക്കണം?",
    order: "ഓർഡർ നില അറിയാൻ 'My Orders' പേജിൽ പോകൂ. ഓർഡർ ID തന്നാൽ ഞാൻ സഹായിക്കാം.",
    delivery: "ഡെലിവറി സാധാരണയായി 3-5 പ്രവൃത്തി ദിവസം എടുക്കും. ₹499-ന് മുകളിൽ സൗജന്യ ഡെലിവറി.",
    return: "7 ദിവസത്തിനുള്ളിൽ റിട്ടേൺ/എക്സ്ചേഞ്ച് ചെയ്യാം. ഉൽപ്പന്നം ഉപയോഗിച്ചിരിക്കരുത്.",
    payment: "UPI, കാർഡ്, നെറ്റ് ബാങ്കിംഗ്, ക്യാഷ് ഓൺ ഡെലിവറി എല്ലാം സ്വീകരിക്കും.",
    offer: "നിലവിലെ ഓഫറുകൾ ഹോം പേജിലെ 'Deals of the Day' ഭാഗത്ത് കാണൂ.",
    human: "ഏജന്റുമായി സംസാരിക്കാൻ 'Call' ബട്ടൺ അമർത്തൂ.",
    fallback: "ക്ഷമിക്കണം, മനസ്സിലായില്ല. ഓർഡർ, ഡെലിവറി, റിട്ടേൺ, പേയ്മെന്റ് എന്നിവയെക്കുറിച്ച് ചോദിക്കൂ, അല്ലെങ്കിൽ Call / Message ഉപയോഗിക്കൂ.",
  },
};

// Keywords: English + romanized + each language's script
const INTENTS = [
  ["order", /(order|track|status|ஆர்டர்|ட்ராக்|ऑर्डर|ఆర్డర్|ಆರ್ಡರ್|ഓർഡർ)/],
  ["delivery", /(deliver|shipping|ship|டெலிவரி|டெலிவெரி|ஷிப்|डिलीवरी|शिपिंग|డెలివరీ|ಡೆಲಿವರಿ|ഡെലിവറി)/],
  ["return", /(return|refund|exchange|ரிட்டர்ன்|ரிடர்ன்|ரீஃபண்ட்|திரும்ப|रिटर्न|रिफंड|एक्सचेंज|రిటర్న్|రీఫండ్|ರಿಟರ್ನ್|ರಿಫಂಡ್|റിട്ടേൺ|റീഫണ്ട്)/],
  ["payment", /(pay|payment|upi|cod|பேமெண்ட்|பணம்|भुगतान|पेमेंट|పేమెంట్|చెల్లింపు|ಪೇಮೆಂಟ್|ಪಾವತಿ|പേയ്മെന്റ്|പണം)/],
  ["offer", /(coupon|offer|discount|கூப்பன்|ஆஃபர்|தள்ளுபடி|ऑफर|ऑफ़र|डिस्काउंट|कूपन|ఆఫర్|డిస్కౌంట్|ಆಫರ್|ರಿಯಾಯಿತಿ|ഓഫർ|ഡിസ്കൗണ്ട്)/],
  ["human", /(human|agent|call|talk|ஏஜென்ட்|பேச|कॉल|एजेंट|बात|ఏజెంట్|మాట్లాడ|ಏಜೆಂಟ್|ಮಾತನಾಡ|ഏജന്റ്|സംസാര)/],
];

// User vera language script la type pannina, auto-va aa language ku maaridum
function detectScript(text) {
  if (/[\u0B80-\u0BFF]/.test(text)) return "ta";
  if (/[\u0900-\u097F]/.test(text)) return "hi";
  if (/[\u0C00-\u0C7F]/.test(text)) return "te";
  if (/[\u0C80-\u0CFF]/.test(text)) return "kn";
  if (/[\u0D00-\u0D7F]/.test(text)) return "ml";
  return null;
}

function botReply(input, lang) {
  const q = input.toLowerCase();
  const t = LANGS[lang] || LANGS.en;
  for (const [key, re] of INTENTS) {
    if (re.test(q)) return t[key];
  }
  return t.fallback;
}

export default function SupportWidget() {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState("options");
  const [lang, setLang] = useState("en");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([{ from: "bot", text: LANGS.en.greet }]);
  const endRef = useRef(null);

  const t = LANGS[lang].ui;

  // Last select panna language ah gnabagam vechukka
  useEffect(() => {
    try {
      const saved = localStorage.getItem("support_lang");
      if (saved && LANGS[saved] && saved !== "en") {
        setLang(saved);
        setMessages([{ from: "bot", text: LANGS[saved].greet }]);
      }
    } catch {}
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, tab]);

  const changeLang = (code) => {
    if (code === lang) return;
    setLang(code);
    try {
      localStorage.setItem("support_lang", code);
    } catch {}
    setMessages((m) => [...m, { from: "bot", text: LANGS[code].greet }]);
  };

  const send = () => {
    const text = input.trim();
    if (!text) return;

    // User vera script la type pannirundha adhukku language switch
    const detected = detectScript(text);
    const replyLang = detected || lang;
    if (detected && detected !== lang) {
      setLang(detected);
      try {
        localStorage.setItem("support_lang", detected);
      } catch {}
    }

    setMessages((m) => [...m, { from: "user", text }]);
    setInput("");
    setTimeout(
      () => setMessages((m) => [...m, { from: "bot", text: botReply(text, replyLang) }]),
      500
    );
  };

  const green = "#16491d";
  const optionStyle = {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "12px 14px",
    border: "1px solid #e5e0ca",
    borderRadius: 10,
    background: "#fff",
    color: "#173d2b",
    textDecoration: "none",
    fontWeight: 600,
    fontSize: 14,
    cursor: "pointer",
    width: "100%",
    textAlign: "left",
  };

  return (
    <>
      {open && (
        <div
          style={{
            position: "fixed",
            right: 18,
            bottom: 86,
            width: "min(340px, calc(100vw - 36px))",
            background: "#fffdf5",
            border: "1px solid #dcd7bd",
            borderRadius: 16,
            boxShadow: "0 16px 40px rgba(0,0,0,.22)",
            overflow: "hidden",
            zIndex: 900,
            color: "#173d2b",
          }}
        >
          <div
            style={{
              background: green,
              color: "#fff",
              padding: "12px 16px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 8,
            }}
          >
            <b style={{ fontSize: 14 }}>{tab === "chat" ? t.chat : t.support}</b>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              {tab === "chat" && (
                <button
                  onClick={() => setTab("options")}
                  style={{ background: "transparent", border: 0, color: "#fff", cursor: "pointer", fontSize: 12 }}
                >
                  {t.back}
                </button>
              )}
              <select
                value={lang}
                onChange={(e) => changeLang(e.target.value)}
                aria-label="Language"
                style={{
                  background: "rgba(255,255,255,.15)",
                  color: "#fff",
                  border: "1px solid rgba(255,255,255,.4)",
                  borderRadius: 6,
                  padding: "3px 4px",
                  fontSize: 12,
                  cursor: "pointer",
                  outline: "none",
                }}
              >
                {Object.entries(LANGS).map(([code, l]) => (
                  <option key={code} value={code} style={{ color: "#173d2b" }}>
                    {l.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {tab === "options" ? (
            <div style={{ padding: 14, display: "grid", gap: 10 }}>
              <a href={`tel:${SUPPORT_PHONE}`} style={optionStyle}>
                <span style={{ fontSize: 20 }}>📞</span> {t.call}
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_TEXT)}`}
                target="_blank"
                rel="noreferrer"
                style={optionStyle}
              >
                <span style={{ fontSize: 20 }}>💬</span> {t.whatsapp}
              </a>
              <button onClick={() => setTab("chat")} style={optionStyle}>
                <span style={{ fontSize: 20 }}>🤖</span> {t.assistant}
              </button>
              <small style={{ color: "#727967", textAlign: "center" }}>{t.hours}</small>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", height: 340 }}>
              <div style={{ flex: 1, overflowY: "auto", padding: 12, display: "grid", gap: 8, alignContent: "start" }}>
                {messages.map((m, i) => (
                  <div
                    key={i}
                    style={{
                      justifySelf: m.from === "user" ? "end" : "start",
                      maxWidth: "82%",
                      padding: "8px 12px",
                      borderRadius: 12,
                      fontSize: 13,
                      lineHeight: 1.45,
                      background: m.from === "user" ? green : "#edf2e9",
                      color: m.from === "user" ? "#fff" : "#173d2b",
                    }}
                  >
                    {m.text}
                  </div>
                ))}
                <div ref={endRef} />
              </div>
              <div style={{ display: "flex", gap: 8, padding: 10, borderTop: "1px solid #eee9d8" }}>
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && send()}
                  placeholder={t.placeholder}
                  style={{
                    flex: 1,
                    border: "1px solid #dedbc9",
                    borderRadius: 8,
                    padding: "9px 10px",
                    fontSize: 13,
                    outline: "none",
                    background: "#fff",
                    color: "#173d2b",
                  }}
                />
                <button
                  onClick={send}
                  style={{ border: 0, borderRadius: 8, background: green, color: "#fff", padding: "0 14px", cursor: "pointer", fontWeight: 700 }}
                >
                  {t.send}
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Customer support"
        style={{
          position: "fixed",
          right: 18,
          bottom: 18,
          width: 56,
          height: 56,
          borderRadius: "50%",
          border: 0,
          background: green,
          color: "#fff",
          fontSize: 26,
          cursor: "pointer",
          boxShadow: "0 8px 22px rgba(0,0,0,.3)",
          zIndex: 900,
        }}
      >
        {open ? "×" : "🎧"}
      </button>
    </>
  );
}