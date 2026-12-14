
export function speakText(message) {
    if (!("speechSynthesis" in window)) {
        console.log("Text-to-speech is not supported.");
        return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(message);

    speech.lang = "en-IN";
    speech.rate = 1;
    speech.pitch = 1;

    window.speechSynthesis.speak(speech);
}

export function stopSpeaking() {
    window.speechSynthesis.cancel();
}
