// CUSTOM INTERACTIVE FEATURES

// Back to top button

// Grab the HTML element that will be used for the button
const backToTopBtn = document.getElementById('backToTop');
// Tell the browser that when the screen is scrolled, do something
window.addEventListener('scroll', () => {
	// If the user has scrolled down at least 600px, show the button
	if (window.scrollY > 600) {
		// Show button by swapping d-none for d-flex
		backToTopBtn.classList.remove('d-none');
		backToTopBtn.classList.add('d-flex');
	} else {
		// Hide button when near the top
		backToTopBtn.classList.remove('d-flex');
		backToTopBtn.classList.add('d-none');
	}
});

const imageLightbox = document.getElementById('imageLightbox');
const imageLightboxModal = bootstrap.Modal.getOrCreateInstance(imageLightbox);
const imageLightboxImage = document.getElementById('imageLightboxImage');
const imageLightboxTitle = document.getElementById('imageLightboxTitle');
let lastOpenedImage = null;

document.querySelectorAll('.model-hero, .model-detail-image').forEach((image) => {
	image.setAttribute('role', 'button');
	image.setAttribute('tabindex', '0');
	image.setAttribute('aria-label', `View full-screen image: ${image.alt}`);

	const openLightbox = () => {
		lastOpenedImage = image;
		imageLightboxImage.src = image.currentSrc || image.src;
		imageLightboxImage.alt = image.alt;
		imageLightboxTitle.textContent = image.alt;
		imageLightboxModal.show();
	};

	image.addEventListener('click', openLightbox);
	image.addEventListener('keydown', (event) => {
		if (event.key === 'Enter' || event.key === ' ') {
			event.preventDefault();
			openLightbox();
		}
	});
});

imageLightbox.addEventListener('click', (event) => {
	if (!event.target.closest('button')) {
		imageLightboxModal.hide();
	}
});

imageLightbox.addEventListener('hidden.bs.modal', () => {
	imageLightboxImage.removeAttribute('src');
	imageLightboxImage.alt = 'Expanded model image';
	imageLightboxTitle.textContent = '';
	if (lastOpenedImage) {
		lastOpenedImage.focus();
		lastOpenedImage = null;
	}
});

const copyEmailButton = document.getElementById('copyEmailButton');
const contactStatus = document.getElementById('contactStatus');

const copyEmailFallback = (email) => {
	const emailInput = document.createElement('textarea');
	emailInput.value = email;
	emailInput.setAttribute('readonly', '');
	emailInput.style.position = 'fixed';
	emailInput.style.opacity = '0';
	document.body.appendChild(emailInput);
	emailInput.select();
	try {
		return document.execCommand('copy');
	} finally {
		emailInput.remove();
	}
};

copyEmailButton.addEventListener('click', async () => {
	const email = copyEmailButton.dataset.email;
	try {
		if (navigator.clipboard && navigator.clipboard.writeText) {
			try {
				await navigator.clipboard.writeText(email);
			} catch (clipboardError) {
				if (!copyEmailFallback(email)) {
					throw clipboardError;
				}
			}
		} else if (!copyEmailFallback(email)) {
			throw new Error('Clipboard access is unavailable.');
		}
		contactStatus.textContent = 'Email address copied to clipboard.';
	} catch (error) {
		contactStatus.textContent = `Could not copy automatically. You can email ${email} directly.`;
		console.error('Unable to copy email address to clipboard', error);
	}
});