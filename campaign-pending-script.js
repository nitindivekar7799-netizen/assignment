// Button interactions for WhatsApp preview
document.addEventListener('DOMContentLoaded', function() {
    // Preview panel buttons
    const previewButtons = document.querySelectorAll('.preview-btn, .preview-btn-outline');
    previewButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            alert('Button clicked: ' + btn.textContent.trim());
        });
    });

    // Back button in preview
    const previewBackBtn = document.querySelector('.preview-back');
    if (previewBackBtn) {
        previewBackBtn.addEventListener('click', () => {
            console.log('Preview back button clicked');
        });
    }

    // Menu button in preview
    const previewMenuBtn = document.querySelector('.preview-menu');
    if (previewMenuBtn) {
        previewMenuBtn.addEventListener('click', () => {
            console.log('Preview menu button clicked');
        });
    }
});
