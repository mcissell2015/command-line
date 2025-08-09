document.getElementById('command-input').addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        const command = this.value.trim();
        const outputArea = document.getElementById('output-area');
        outputArea.textContent += `C:\\> ${command}\n`; // Display command

        // Simulate command processing
        if (command === 'help') {
            outputArea.textContent += 'Available commands: help, clear, echo [text]\n';
        } else if (command === 'clear') {
            outputArea.textContent = '';
        } else if (command.startsWith('echo ')) {
            outputArea.textContent += command.substring(5) + '\n';
        } else {
            outputArea.textContent += `'${command}' is not recognized as an internal or external command, operable program or batch file.\n`;
        }

        this.value = ''; // Clear input
        outputArea.scrollTop = outputArea.scrollHeight; // Scroll to bottom
    }
});