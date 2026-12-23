document.querySelectorAll(".code-box button").forEach(button => {
    button.addEventListener("click", async () => {
        try {
            const code = button.parentElement.querySelector("code");
            await navigator.clipboard.writeText(code.textContent.trimEnd());
            button.textContent = "copied";
        } catch {
            button.textContent = "failed";
        }
        setTimeout(() => button.textContent = "copy", 1500);
    });
});
