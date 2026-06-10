// TravelNest Travel Mood & Synthesizer Logic (Web Audio API, Tracker Dashboard)

document.addEventListener("DOMContentLoaded", () => {
  initMoodPage();
});

// --- Web Audio API Shared Synthesizer Variables ---
let audioCtx = null;
const activeSynths = {
  beach: null,
  forest: null,
  city: null
};

// Lazy initialize AudioContext on interaction (browser autoplay policy)
function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  // Resume if suspended (common in Chrome/Safari)
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

// Reusable Noise Buffer Generator Node
function createNoiseNode(ctx) {
  const bufferSize = ctx.sampleRate * 2; // 2 seconds of noise
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  
  const noiseNode = ctx.createBufferSource();
  noiseNode.buffer = buffer;
  noiseNode.loop = true;
  return noiseNode;
}

// --- Sound Synthesizers definitions ---
function startBeachSynth() {
  const ctx = getAudioContext();
  
  // Noise source (ocean waves)
  const noise = createNoiseNode(ctx);
  
  // Filter waves to sound like rolling surf (low-mid bandpass)
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 350;
  filter.Q.value = 1.2;
  
  // LFO Wave Modulator (Simulate tidal rhythm - 12s wave cycle)
  const lfo = ctx.createOscillator();
  lfo.frequency.value = 0.08; 
  const lfoGain = ctx.createGain();
  lfoGain.gain.value = 220; // Swing frequency by +/- 220Hz
  
  lfo.connect(lfoGain);
  lfoGain.connect(filter.frequency); // Modulate cutoff frequency
  
  // Volume modulator for crashing waves
  const volumeGain = ctx.createGain();
  volumeGain.gain.value = 0.12;
  
  const lfoGain2 = ctx.createGain();
  lfoGain2.gain.value = 0.06; // Modulate volume by +/- 0.06
  lfo.connect(lfoGain2);
  lfoGain2.connect(volumeGain.gain);
  
  // Connect graph
  noise.connect(filter);
  filter.connect(volumeGain);
  volumeGain.connect(ctx.destination);
  
  // Start nodes
  lfo.start();
  noise.start();
  
  return {
    stop() {
      try {
        noise.stop();
        lfo.stop();
        noise.disconnect();
        lfo.disconnect();
      } catch (e) {
        console.warn(e);
      }
    }
  };
}

function startForestSynth() {
  const ctx = getAudioContext();
  
  // Wind noise source
  const noise = createNoiseNode(ctx);
  
  // Filter for whistling wind gust
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = 450;
  filter.Q.value = 2.0;
  
  // Gusts modulator (Wind speed cycle - 7s)
  const lfo = ctx.createOscillator();
  lfo.frequency.value = 0.14;
  const lfoGain = ctx.createGain();
  lfoGain.gain.value = 180;
  
  lfo.connect(lfoGain);
  lfoGain.connect(filter.frequency);
  
  // Volume control
  const volumeGain = ctx.createGain();
  volumeGain.gain.value = 0.06;
  
  noise.connect(filter);
  filter.connect(volumeGain);
  volumeGain.connect(ctx.destination);
  
  lfo.start();
  noise.start();
  
  // Bird Tweet Synthesizer (Periodic random triggers)
  const birdInterval = setInterval(() => {
    const osc = ctx.createOscillator();
    const birdGain = ctx.createGain();
    osc.type = "sine";
    
    // Random high frequency pitch for chirps
    const basePitch = 2200 + Math.random() * 1200;
    osc.frequency.setValueAtTime(basePitch, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(basePitch + 500, ctx.currentTime + 0.12);
    
    birdGain.gain.setValueAtTime(0, ctx.currentTime);
    birdGain.gain.linearRampToValueAtTime(0.012, ctx.currentTime + 0.02);
    birdGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.18);
    
    osc.connect(birdGain);
    birdGain.connect(ctx.destination);
    
    osc.start();
    osc.stop(ctx.currentTime + 0.22);
  }, 4000);

  return {
    stop() {
      try {
        noise.stop();
        lfo.stop();
        clearInterval(birdInterval);
        noise.disconnect();
        lfo.disconnect();
      } catch (e) {
        console.warn(e);
      }
    }
  };
}

function startCitySynth() {
  const ctx = getAudioContext();
  
  // Low hum source
  const noise = createNoiseNode(ctx);
  
  // Cut high frequencies completely to make low urban buzz
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 110; 
  
  const volumeGain = ctx.createGain();
  volumeGain.gain.value = 0.28;
  
  noise.connect(filter);
  filter.connect(volumeGain);
  volumeGain.connect(ctx.destination);
  noise.start();
  
  // Random Distant Traffic horns
  const trafficInterval = setInterval(() => {
    const osc = ctx.createOscillator();
    const hornGain = ctx.createGain();
    osc.type = "triangle";
    
    // A soft, low-volume horn beep
    osc.frequency.value = 350 + Math.random() * 150;
    hornGain.gain.setValueAtTime(0, ctx.currentTime);
    hornGain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.04);
    hornGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35);
    
    osc.connect(hornGain);
    hornGain.connect(ctx.destination);
    
    osc.start();
    osc.stop(ctx.currentTime + 0.4);
  }, 7000);

  return {
    stop() {
      try {
        noise.stop();
        clearInterval(trafficInterval);
        noise.disconnect();
      } catch (e) {
        console.warn(e);
      }
    }
  };
}

// --- Core Page Controller Logic ---
function initMoodPage() {
  
  // --- 1. Soundboard Event Listeners ---
  setupSoundRow("beach", startBeachSynth);
  setupSoundRow("forest", startForestSynth);
  setupSoundRow("city", startCitySynth);

  function setupSoundRow(soundKey, startSynthFunc) {
    const row = document.getElementById(`${soundKey}-sound-row`);
    const btn = document.getElementById(`${soundKey}-play-btn`);
    if (!row || !btn) return;

    btn.addEventListener("click", () => {
      // Toggle play state
      if (activeSynths[soundKey]) {
        // Stop playing
        activeSynths[soundKey].stop();
        activeSynths[soundKey] = null;
        row.classList.remove("playing");
        btn.textContent = getIconText(soundKey);
        window.showToast(`Stopped ${soundKey} sounds.`, "warning");
      } else {
        // Start playing
        try {
          activeSynths[soundKey] = startSynthFunc();
          row.classList.add("playing");
          btn.textContent = "⏸";
          window.showToast(`Playing synthesized ${soundKey} ambiance...`, "success");
        } catch (e) {
          console.error("Audio Context Init error:", e);
          window.showToast("Failed to initialize audio. Click again to retry.", "error");
        }
      }
    });
  }

  function getIconText(soundKey) {
    if (soundKey === "beach") return "🏖";
    if (soundKey === "forest") return "🌲";
    return "🌆";
  }

  // Ensure Audio Context stops when navigating away
  window.addEventListener("beforeunload", () => {
    Object.keys(activeSynths).forEach(key => {
      if (activeSynths[key]) {
        activeSynths[key].stop();
      }
    });
    if (audioCtx) {
      audioCtx.close();
    }
  });

  // --- 2. Travel Tracker Logic ---
  const listContainer = document.getElementById("tracker-checklist-wrapper");
  const statsVisited = document.getElementById("tracker-stats-visited");
  const statsPlanned = document.getElementById("tracker-stats-planned");
  const statsPercent = document.getElementById("tracker-stats-percent");

  if (!listContainer) return;

  function renderTrackerList() {
    // Read from localStorage (structured as an object: { [destId]: 'visited' | 'planned' | null })
    const trackingState = window.TravelStorage.get("tracker_states", {});
    listContainer.innerHTML = "";

    const destinations = window.destinationsData;
    let visitedCount = 0;
    let plannedCount = 0;

    destinations.forEach(dest => {
      const state = trackingState[dest.id] || null;
      if (state === "visited") visitedCount++;
      if (state === "planned") plannedCount++;

      const row = document.createElement("div");
      row.className = "tracker-item";
      
      row.innerHTML = `
        <span class="tracker-label">
          <span style="font-size: 1.1rem;">${state === "visited" ? "✅" : state === "planned" ? "📍" : "⚪"}</span>
          <span>${dest.name}, ${dest.country}</span>
        </span>
        <div class="tracker-options">
          <button class="tracker-opt-btn visited ${state === "visited" ? "active" : ""}" data-id="${dest.id}" data-state="visited">Visited</button>
          <button class="tracker-opt-btn planned ${state === "planned" ? "active" : ""}" data-id="${dest.id}" data-state="planned">Planned</button>
        </div>
      `;

      listContainer.appendChild(row);
    });

    // Update Dashboard Metrics
    statsVisited.textContent = `${visitedCount} / ${destinations.length}`;
    statsPlanned.textContent = `${plannedCount} / ${destinations.length}`;
    
    const percent = Math.round((visitedCount / destinations.length) * 100);
    statsPercent.textContent = `${percent}%`;
  }

  // Event delegator for checkbox status clicks
  listContainer.addEventListener("click", (event) => {
    const btn = event.target.closest(".tracker-opt-btn");
    if (btn) {
      const destId = parseInt(btn.getAttribute("data-id"));
      const stateClicked = btn.getAttribute("data-state");

      const trackingState = window.TravelStorage.get("tracker_states", {});
      const currentState = trackingState[destId] || null;

      if (currentState === stateClicked) {
        // Toggle OFF if clicked same active state
        delete trackingState[destId];
        window.showToast("Destination reset.", "warning");
      } else {
        // Set new state
        trackingState[destId] = stateClicked;
        const msg = stateClicked === "visited" ? "Marked as visited!" : "Added to planning bucket!";
        window.showToast(msg, "success");
      }

      window.TravelStorage.set("tracker_states", trackingState);
      renderTrackerList();
    }
  });

  // Initial load
  renderTrackerList();
}
