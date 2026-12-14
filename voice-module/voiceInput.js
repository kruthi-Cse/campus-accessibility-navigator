
let mediaRecorder = null;
let audioChunks = [];
let audioStream = null;
let isListening = false;

export async function startVoiceInput(onResult, onError) {
    if (isListening) {
        stopVoiceInput();
        return;
    }

    try {
        if (!navigator.mediaDevices?.getUserMedia ||
            !window.MediaRecorder) {
            onError("Audio recording is not supported in this browser.");
            return;
        }

        audioStream = await navigator.mediaDevices.getUserMedia({
            audio: true
        });

        const mimeType = MediaRecorder.isTypeSupported("audio/webm")
            ? "audio/webm"
            : "";

        mediaRecorder = mimeType
            ? new MediaRecorder(audioStream, { mimeType })
            : new MediaRecorder(audioStream);

        audioChunks = [];

        mediaRecorder.ondataavailable = (event) => {
            if (event.data.size > 0) {
                audioChunks.push(event.data);
            }
        };

        mediaRecorder.onstop = async () => {
            try {
                const blob = new Blob(audioChunks, {
                    type: mediaRecorder.mimeType
                });

                if (!blob.size) {
                    onError("No audio was recorded. Please try again.");
                    return;
                }

                const reader = new FileReader();

                reader.onloadend = async () => {
                    try {
                        const audioData = reader.result.split(",")[1];

                        const response = await fetch(
                            "http://localhost:5000/api/transcribe",
                            {
                                method: "POST",
                                headers: {
                                    "Content-Type": "application/json"
                                },
                                body: JSON.stringify({
                                    audioData,
                                    mimeType: blob.type.split(";")[0]
                                })
                            }
                        );

                        const data = await response.json();

                        if (!response.ok) {
                            throw new Error(data.error || "Transcription failed.");
                        }

                        if (data.transcript) {
                            onResult(data.transcript);
                        } else {
                            onError("No speech was recognised. Please try again.");
                        }

                    } catch (error) {
                        onError(error.message);
                    }
                };

                reader.readAsDataURL(blob);

            } finally {
                audioStream?.getTracks().forEach(track => track.stop());
                audioStream = null;
                mediaRecorder = null;
                audioChunks = [];
                isListening = false;
            }
        };

        mediaRecorder.start();

let silenceTimer;
let speechDetected = false;

const audioContext = new AudioContext();
const source = audioContext.createMediaStreamSource(audioStream);
const analyser = audioContext.createAnalyser();

source.connect(analyser);

const data = new Uint8Array(analyser.fftSize);

function checkSilence() {
    analyser.getByteTimeDomainData(data);

    const volume = Math.max(...data.map(value => Math.abs(value - 128)));

    if (volume > 8) {
        speechDetected = true;
        clearTimeout(silenceTimer);
        silenceTimer = setTimeout(() => {
            stopVoiceInput();
        }, 1800);
    }

    if (mediaRecorder && mediaRecorder.state === "recording") {
        requestAnimationFrame(checkSilence);
    }
}

checkSilence();
        isListening = true;

        console.log("Microphone recording started");

    } catch (error) {
        audioStream?.getTracks().forEach(track => track.stop());
        audioStream = null;
        isListening = false;

        onError(
            error.name === "NotAllowedError"
                ? "Please allow microphone access."
                : error.message
        );
    }
}

export function stopVoiceInput() {
    if (mediaRecorder && isListening &&
        mediaRecorder.state === "recording") {
        mediaRecorder.stop();
        console.log("Microphone recording stopped");
    }
}
