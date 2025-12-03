// Back button functionality
const backBtn = document.querySelector('.back-btn');
if (backBtn) {
    backBtn.addEventListener('click', () => {
        window.history.back();
    });
}

// Preview panel buttons
const previewButtons = document.querySelectorAll('.preview-btn, .preview-btn-outline');
previewButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        alert('Button clicked: ' + btn.textContent.trim());
    });
});

console.log('Campaign details page loaded successfully!');
