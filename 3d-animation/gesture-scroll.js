const videoElement = document.getElementById('webcam');

// 1. Initialize MediaPipe Hands
const hands = new Hands({
  locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
});

hands.setOptions({
  maxNumHands: 1,
  modelComplexity: 0, // ⚡ Switch from 1 to 0. It runs much faster and detects easier on laptops/webcams
  minDetectionConfidence: 0.4, // 👇 Dropped from 0.7 to 0.4 so it's less strict about detecting hands
  minTrackingConfidence: 0.4   // 👇 Dropped from 0.7 to 0.4 to hold onto your hand positions easily
});

// 2. Continuous tracking loop
hands.onResults((results) => {
  console.log("Processing camera frame..."); 

  // Check if MediaPipe actually sees any hands at all
  if (!results.multiHandLandmarks || results.multiHandLandmarks.length === 0) {
    console.log("❌ No hands detected in frame.");
    window.lastHandY = undefined;
    return; // Stop execution early
  }

  // If it gets past the check, it sees a hand!
  const hand = results.multiHandLandmarks[0];
  console.log("✅ Hand DETECTED! Analyzing finger layout...");
  
  // --- ADVANCED GESTURE DETECTION ---
  const indexTipY = hand[8].y;
  const middleTipY = hand[12].y;
  const ringTipY = hand[16].y;
  const pinkyTipY = hand[20].y;
  
  // Check if tips are higher up than the knuckles
  const indexExtended = indexTipY < hand[5].y;
  const middleExtended = middleTipY < hand[9].y;
  const ringExtended = ringTipY < hand[13].y;
  const pinkyExtended = pinkyTipY < hand[17].y;
  
  const extendedFingersCount = [indexExtended, middleExtended, ringExtended, pinkyExtended].filter(Boolean).length;
  console.log(`Fingers extended count: ${extendedFingersCount}`);
  
  let currentGesture = "STOP";
  if (extendedFingersCount >= 3) {
    currentGesture = "SCROLL_DOWN";
  } else if (indexExtended && extendedFingersCount === 1) {
    currentGesture = "SCROLL_UP";
  }

  const currentY = hand[9].y;

  if (window.lastHandY !== undefined) {
    const deltaY = currentY - window.lastHandY;
    let wheelDelta = 0;
    
    // Fallback: If tracking movement is too subtle, we can enforce a constant push rate
    if (currentGesture === "SCROLL_DOWN") {
      console.log("🖐️ GESTURE: Open Palm (Scrolling Down)");
      wheelDelta = deltaY !== 0 ? deltaY * 2000 : 150; // Use fallback velocity if delta is flat
    } else if (currentGesture === "SCROLL_UP") {
      console.log("☝️ GESTURE: One Finger (Scrolling Up)");
      wheelDelta = deltaY !== 0 ? deltaY * 2000 : -150;
    } else {
      console.log("✊ GESTURE: Closed Fist / Stop");
    }
    
    if (wheelDelta !== 0) {
      const scrollEvent = new WheelEvent('wheel', {
        deltaY: wheelDelta,
        bubbles: true,
        cancelable: true
      });
      window.dispatchEvent(scrollEvent);
    }
  }
  
  window.lastHandY = currentY;
});

// 3. Start Camera feed handling safely
// 3. Start Camera feed handling ONLY after a slight preparation delay
const camera = new Camera(videoElement, {
  onFrame: async () => {
    // A quick check protects against processing null frames if the webcam glitches
    if (videoElement.readyState >= 2) { 
      try {
        await hands.send({ image: videoElement });
      } catch (err) {
        console.warn("MediaPipe dropped a frame:", err);
      }
    }
  },
  width: 640,
  height: 480
});

// Give the WASM compiler a clear 500ms window to warm up before starting the feed
setTimeout(() => {
  camera.start()
    .then(() => console.log("📷 MediaPipe Gesture Scrolling fully active."))
    .catch(err => console.error("Camera failed to start:", err));
}, 500);
camera.start();
console.log("📷 MediaPipe Gesture Scrolling Engaged.");