const btn = document.getElementById("toggleBtn");

chrome.storage.local.get({focusMode: false}, ({focusMode}) => {
    updateButton(focusMode)
});

btn.addEventListener("click", async () => {
    const { focusMode } = await chrome.storage.local.get({focusMode: false});
    const newState = !focusMode;

    await chrome.storage.local.set({
        focusMode: newState,
        focusStartTime: newState ? Date.now() : null
    });
    
    updateButton(newState);

})


function updateButton(isEnabled){
    btn.textContent = isEnabled ? "Disable Focus Mode" : "Enable Focus Mode";
    btn.classList.toggle("active", isEnabled);
}