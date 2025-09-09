document.getElementById('copyButton').addEventListener('click', function() {
    // The text to copy
    const textToCopy = 'mc.thezoom.games';

    // Create a temporary textarea element to hold the text
    const tempTextArea = document.createElement('textarea');
    tempTextArea.value = textToCopy;
    document.body.appendChild(tempTextArea);

    // Select the text and copy it
    tempTextArea.select();
    document.execCommand('copy');

    // Remove the temporary element
    document.body.removeChild(tempTextArea);

    // Show the "Copied!" message
    const copySuccessMessage = document.getElementById('copySuccess');
    copySuccessMessage.classList.add('show');

    // Hide the message after 2 seconds
    setTimeout(function() {
        copySuccessMessage.classList.remove('show');
    }, 2000);
});