// Text tool logic for browser UI
document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("inputText");
  const lengthBtn = document.getElementById("btnLength");
  const upperBtn = document.getElementById("btnUpper");
  const lowerBtn = document.getElementById("btnLower");
  const sliceBtn = document.getElementById("btnSlice");
  const replaceBtn = document.getElementById("btnReplace");
  const result = document.getElementById("result");

  const sliceStart = document.getElementById("sliceStart");
  const sliceEnd = document.getElementById("sliceEnd");
  const replaceFrom = document.getElementById("replaceFrom");
  const replaceTo = document.getElementById("replaceTo");

  function show(text) {
    result.textContent = text;
  }

  lengthBtn.addEventListener("click", () => {
    const len = input.value.length;
    show(`Length: ${len}`);
  });

  upperBtn.addEventListener("click", () => {
    show(input.value.toUpperCase());
  });

  lowerBtn.addEventListener("click", () => {
    show(input.value.toLowerCase());
  });

  sliceBtn.addEventListener("click", () => {
    const start = parseInt(sliceStart.value, 10);
    const endRaw = sliceEnd.value;
    const end = endRaw === "" ? undefined : parseInt(endRaw, 10);
    if (Number.isNaN(start) || (endRaw !== "" && Number.isNaN(end))) {
      show("Please enter valid start/end numbers for slice.");
      return;
    }
    show(input.value.slice(start, end));
  });

  replaceBtn.addEventListener("click", () => {
    const from = replaceFrom.value;
    const to = replaceTo.value;
    if (from === "") {
      show("Enter the text to replace.");
      return;
    }
    // Replace all occurrences (global) using split/join to avoid RegExp issues
    show(input.value.split(from).join(to));
  });

  // Optional: live preview as user types
  input.addEventListener("input", () => {
    const preview = document.getElementById("livePreview");
    if (preview) preview.textContent = input.value;
  });
});
