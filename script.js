const textarea = document.getElementById("text");
  const languageSelect = document.getElementById("language");

  let voices = [];

  // Load voices properly
  function loadVoices() {
    voices = speechSynthesis.getVoices();
  }

  speechSynthesis.onvoiceschanged = loadVoices;
  loadVoices();

  // Auto resize textarea
  textarea.addEventListener("input", () => {
    textarea.style.height = "auto";
    textarea.style.height = textarea.scrollHeight + "px";
  });

  function speakText() {
    const text = textarea.value.trim();
    if (!text) return;

    // Stop any previous speech
    speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = languageSelect.value;

    // Pick a matching voice if available
    const selectedVoice = voices.find(
      voice => voice.lang === languageSelect.value
    );

    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }

    speechSynthesis.speak(utterance);
  }

  function clearText() {
    speechSynthesis.cancel();
    textarea.value = "";
    textarea.style.height = "auto";
  }