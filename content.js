const HOST_ID = "focus-lens-time-host";
let timerInterval = null;

function formatTime(ms){
    const totalSeconds = Math.max(0, Math.floor(ms / 1000));
    const mins = String(Math.floor(totalSeconds / 60)).padStart(2, "0")
    const secs = String(totalSeconds % 60).padStart(2, "0");
    return `${mins}:${secs}`
}


function showTimer(startTime){
    if (document.getElementById(HOST_ID)) return;

    const host = document.createElement("div")
    host.id = HOST_ID

    const shadow = host.attachShadow({mode: "open"})

    shadow.innerHTML = `
    <style>
      .badge {
        position: fixed;
        bottom: 20px;
        right: 20px;
        z-index: 2147483647;
        background: #111;
        color: #fff;
        font-family: ui-monospace, SFMono-Regular, monospace;
        font-size: 14px;
        font-weight: 600;
        padding: 8px 14px;
        border-radius: 999px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
        user-select: none;
        pointer-events: none;
      }
    </style>
    <div class="badge" id="clock">00:00</div>
  `;

  document.documentElement.appendChild(host)

  const clockEl = shadow.getElementById("clock");
  const updateClock = () => {
    clockEl.textContent = `Focus ${formatTime(Date.now() - startTime)}`;
  };

  updateClock();
  timerInterval = setInterval(updateClock, 1000);

}


function hideTimer(){
    clearInterval(timerInterval);
    timerInterval = null
    document.getElementById(HOST_ID)?.remove()
}








function applyFocus(enabled, startTime) {
    document.documentElement.style.filter = enabled ? "grayscale(100%)" : "none";
    document.documentElement.style.transition = "filter 0.2s ease";

    if (enabled && startTime){
        showTimer(startTime);
    } else {
        hideTimer();
    }
}

// apply saved setting
chrome.storage.local.get(
    {focusMode:false, focusStartTime: null},
     ({focusMode, focusStartTime}) => {
    applyFocus(focusMode, focusStartTime);
})

// listen out for button toggle from popup.js
chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "local") return
    if ("focusMode" in changes || "focusStartTime" in changes) {
        chrome.storage.local.get(
            {focusMode: false, focusStartTime: null},
            ({focusMode, focusStartTime}) => {
                applyFocus(focusMode, focusStartTime)
            }
        )
    }
})