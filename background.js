chrome.commands.onCommand.addListener(async (command) => {
    if (command !== "toggle-focus") return

    const { focusMode } = await chrome.storage.local.get({ focusMode:false })
    const newState = !focusMode

    await chrome.storage.local.set({
        focusMode: newState,
        focusStartTime: newState ? Date.now() : null
    })
})