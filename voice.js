/* ==========================================================================
   AI ERP COPILOT — VOICE ASSISTANT & AUDIO VISUALIZER
   ========================================================================== */

export class VoiceAssistant {
  constructor(onSpeechResult, onStateChange) {
    this.onSpeechResult = onSpeechResult;
    this.onStateChange = onStateChange;
    this.isListening = false;
    this.recognition = null;
    this.canvas = null;
    this.ctx = null;
    this.animId = null;

    this.initSpeechRecognition();
  }

  initSpeechRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      this.recognition = new SpeechRecognition();
      this.recognition.continuous = false;
      this.recognition.interimResults = false;
      this.recognition.lang = 'en-US';

      this.recognition.onstart = () => {
        this.isListening = true;
        if (this.onStateChange) this.onStateChange(true);
        this.startWaveformAnimation();
      };

      this.recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        if (this.onSpeechResult) this.onSpeechResult(transcript);
      };

      this.recognition.onerror = (e) => {
        console.warn("Speech recognition error:", e);
        this.stopListening();
      };

      this.recognition.onend = () => {
        this.stopListening();
      };
    }
  }

  toggleListening(canvasElement) {
    this.canvas = canvasElement;
    if (this.canvas) this.ctx = this.canvas.getContext('2d');

    if (this.isListening) {
      this.stopListening();
    } else {
      if (this.recognition) {
        try {
          this.recognition.start();
        } catch (e) {
          console.warn("Recognition already started", e);
        }
      } else {
        // Fallback for browsers without Web Speech API
        const simulatedVoiceQueries = [
          "Show overdue invoices in SAP",
          "Check stock levels for GPU nodes",
          "What leave requests are pending approval?",
          "Run financial risk simulation for 5% inflation"
        ];
        const randomQuery = simulatedVoiceQueries[Math.floor(Math.random() * simulatedVoiceQueries.length)];
        this.isListening = true;
        if (this.onStateChange) this.onStateChange(true);
        this.startWaveformAnimation();

        setTimeout(() => {
          if (this.onSpeechResult) this.onSpeechResult(randomQuery);
          this.stopListening();
        }, 2200);
      }
    }
  }

  stopListening() {
    this.isListening = false;
    if (this.recognition) {
      try { this.recognition.stop(); } catch(e){}
    }
    if (this.onStateChange) this.onStateChange(false);
    this.stopWaveformAnimation();
  }

  speak(text) {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel(); // Clear previous speech
      const cleanText = text.replace(/[*_#`]/g, '');
      const utterance = new SpeechSynthesisUtterance(cleanText.substring(0, 200));
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      window.speechSynthesis.speak(utterance);
    }
  }

  startWaveformAnimation() {
    if (!this.canvas || !this.ctx) return;
    let step = 0;

    const render = () => {
      if (!this.isListening) return;
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

      this.ctx.beginPath();
      this.ctx.lineWidth = 2;
      this.ctx.strokeStyle = '#6366f1';

      const width = this.canvas.width;
      const height = this.canvas.height;
      const mid = height / 2;

      for (let x = 0; x < width; x += 5) {
        const y = mid + Math.sin(x * 0.05 + step) * 15 * Math.sin(step * 0.5);
        if (x === 0) this.ctx.moveTo(x, y);
        else this.ctx.lineTo(x, y);
      }

      this.ctx.stroke();
      step += 0.15;
      this.animId = requestAnimationFrame(render);
    };

    render();
  }

  stopWaveformAnimation() {
    if (this.animId) cancelAnimationFrame(this.animId);
    if (this.ctx && this.canvas) {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
  }
}
