// 🎤 Voice Functionality
function playVoice(lang) {
  window.speechSynthesis.cancel();
  let msg = new SpeechSynthesisUtterance();
  let subtitles = document.getElementById("subtitles");

  if (lang === 'en') {
    msg.text = "Paracetamol is used to reduce fever and relieve mild to moderate pain. It should be taken only under a doctor's advice. Suitable for adults and children above 6 years.";
    msg.lang = "en-IN";
  } else if (lang === 'hi') {
    msg.text = "पैरासिटामोल बुखार कम करने और हल्के से मध्यम दर्द से राहत देने के लिए उपयोग किया जाता है। इसे केवल डॉक्टर की सलाह से ही लेना चाहिए। यह दवा 6 वर्ष से ऊपर के बच्चों और वयस्कों के लिए उपयुक्त है।";
    msg.lang = "hi-IN";
  } else if (lang === 'mr') {
    msg.text = "पॅरासिटामोल ताप कमी करण्यासाठी आणि हलका ते मध्यम वेदना कमी करण्यासाठी वापरला जातो. तो फक्त डॉक्टरांच्या सल्ल्याने घ्यावा. हा औषध 6 वर्षांवरील मुलांना आणि प्रौढांना योग्य आहे.";
    msg.lang = "mr-IN";
  }

  subtitles.innerText = msg.text;
  window.speechSynthesis.speak(msg);
}

function stopVoice() {
  window.speechSynthesis.cancel();
  document.getElementById("subtitles").innerText = "";
}

// ✉️ Feedback Sending Function
async function sendFeedback() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;
  const responseMsg = document.getElementById("responseMsg");

  if (!email || !message) {
    responseMsg.innerText = "⚠️ Please fill in all required fields.";
    responseMsg.style.color = "red";
    return;
  }

  try {
    const res = await fetch("http://localhost:3000/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, message })
    });

    const data = await res.json();

    if (res.ok) {
      responseMsg.style.color = "green";
      responseMsg.innerText = "✅ Feedback sent successfully!";
      document.getElementById("name").value = "";
      document.getElementById("email").value = "";
      document.getElementById("message").value = "";
    } else {
      responseMsg.style.color = "red";
      responseMsg.innerText = "❌ Failed to send feedback.";
      console.error(data.error);
    }
  } catch (err) {
    console.error(err);
    responseMsg.style.color = "red";
    responseMsg.innerText = "⚠️ Server not reachable.";
  }
}
