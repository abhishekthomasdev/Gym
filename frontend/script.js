// API utility functions
async function saveMembershipData(plan, name, email, phone) {
    try {
        const response = await fetch('/api/memberships', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ plan, name, email, phone }),
        });

        if (!response.ok) {
            throw new Error('Failed to save membership');
        }

        const result = await response.json();
        return result;
    } catch (error) {
        console.error('Error saving membership:', error);
        throw error;
    }
}

async function getMembershipData(plan) {
    try {
        const response = await fetch('/api/memberships');
        if (!response.ok) {
            throw new Error('Failed to fetch memberships');
        }
        const data = await response.json();
        return data.memberships.find(m => m.plan.toLowerCase() === plan.toLowerCase()) || null;
    } catch (error) {
        console.error('Error fetching membership:', error);
        return null;
    }
}

async function getAllMemberships() {
    try {
        const response = await fetch('/api/memberships');
        if (!response.ok) {
            throw new Error('Failed to fetch memberships');
        }
        const data = await response.json();
        return data.memberships;
    } catch (error) {
        console.error('Error fetching memberships:', error);
        return [];
    }
}

// Modal functions
function openBasicModal() {
    document.getElementById('basicModal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeBasicModal() {
    document.getElementById('basicModal').classList.add('hidden');
    document.body.style.overflow = 'auto';
}

function openProModal() {
    document.getElementById('proModal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeProModal() {
    document.getElementById('proModal').classList.add('hidden');
    document.body.style.overflow = 'auto';
}

function openEliteModal() {
    document.getElementById('eliteModal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeEliteModal() {
    document.getElementById('eliteModal').classList.add('hidden');
    document.body.style.overflow = 'auto';
}

function openTrialModal() {
    document.getElementById('trialModal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeTrialModal() {
    document.getElementById('trialModal').classList.add('hidden');
    document.body.style.overflow = 'auto';
}

function openFacilitiesModal() {
    document.getElementById('facilitiesModal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeFacilitiesModal() {
    document.getElementById('facilitiesModal').classList.add('hidden');
    document.body.style.overflow = 'auto';
}

// Notification helper
function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    if (!notification) return;

    notification.textContent = message;
    notification.classList.remove('hidden', 'bg-red-600', 'bg-green-600', 'bg-yellow-600');
    notification.classList.add(type === 'error' ? 'bg-red-600' : 'bg-green-600', 'text-white');
    notification.style.opacity = '1';

    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => notification.classList.add('hidden'), 300);
    }, 3000);
}

async function confirmBasicMembership() {
    const inputs = document.querySelectorAll('#basicModal input');
    const name = inputs[0].value.trim();
    const email = inputs[1].value.trim();
    const phone = inputs[2].value.trim();

    if (!name || !email || !phone) {
        showNotification('Please fill in all fields', 'error');
        return;
    }

    if (!email.includes('@')) {
        showNotification('Please enter a valid email', 'error');
        return;
    }

    try {
        await saveMembershipData('Basic', name, email, phone);
        showNotification(`Welcome to MULTIFITNESS BASIC! Name: ${name}, Email: ${email}, Phone: ${phone}`, 'success');
        inputs.forEach(input => input.value = '');
        closeBasicModal();
    } catch (error) {
        showNotification('Failed to save membership. Please try again.', 'error');
    }
}

async function confirmProMembership() {
    const inputs = document.querySelectorAll('#proModal input');
    const name = inputs[0].value.trim();
    const email = inputs[1].value.trim();
    const phone = inputs[2].value.trim();

    if (!name || !email || !phone) {
        showNotification('Please fill in all fields', 'error');
        return;
    }

    if (!email.includes('@')) {
        showNotification('Please enter a valid email', 'error');
        return;
    }

    try {
        await saveMembershipData('Pro', name, email, phone);
        showNotification(`Welcome to MULTIFITNESS PRO! Name: ${name}, Email: ${email}, Phone: ${phone}`, 'success');
        inputs.forEach(input => input.value = '');
        closeProModal();
    } catch (error) {
        showNotification('Failed to save membership. Please try again.', 'error');
    }
}

async function confirmEliteMembership() {
    const inputs = document.querySelectorAll('#eliteModal input');
    const name = inputs[0].value.trim();
    const email = inputs[1].value.trim();
    const phone = inputs[2].value.trim();

    if (!name || !email || !phone) {
        showNotification('Please fill in all fields', 'error');
        return;
    }

    if (!email.includes('@')) {
        showNotification('Please enter a valid email', 'error');
        return;
    }

    try {
        await saveMembershipData('Elite', name, email, phone);
        showNotification(`Welcome to MULTIFITNESS ELITE! Name: ${name}, Email: ${email}, Phone: ${phone}`, 'success');
        inputs.forEach(input => input.value = '');
        closeEliteModal();
    } catch (error) {
        showNotification('Failed to save membership. Please try again.', 'error');
    }
}

async function confirmTrialSignup() {
    const inputs = document.querySelectorAll('#trialModal input');
    const name = inputs[0].value.trim();
    const email = inputs[1].value.trim();
    const phone = inputs[2].value.trim();

    if (!name || !email || !phone) {
        showNotification('Please fill in all fields', 'error');
        return;
    }

    if (!email.includes('@')) {
        showNotification('Please enter a valid email', 'error');
        return;
    }

    try {
        await saveMembershipData('Trial', name, email, phone);
        showNotification(`Welcome to MULTIFITNESS 7-DAY TRIAL! Name: ${name}, Email: ${email}, Phone: ${phone}`, 'success');
        inputs.forEach(input => input.value = '');
        closeTrialModal();
    } catch (error) {
        showNotification('Failed to save membership. Please try again.', 'error');
    }
}

// Close modals when clicking outside
document.addEventListener('click', function(event) {
    const basicModal = document.getElementById('basicModal');
    const proModal = document.getElementById('proModal');
    const eliteModal = document.getElementById('eliteModal');
    const trialModal = document.getElementById('trialModal');
    const facilitiesModal = document.getElementById('facilitiesModal');

    if (event.target === basicModal) {
        closeBasicModal();
    } else if (event.target === proModal) {
        closeProModal();
    } else if (event.target === eliteModal) {
        closeEliteModal();
    } else if (event.target === trialModal) {
        closeTrialModal();
    } else if (event.target === facilitiesModal) {
        closeFacilitiesModal();
    }
});

// Smooth scroll and fixed header offset for JOIN NOW anchor
const joinNowLink = document.querySelector('a[href="#membershipGrid"]');
if (joinNowLink) {
    joinNowLink.addEventListener('click', event => {
        event.preventDefault();
        const target = document.getElementById('membershipGrid');
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            window.scrollBy(0, -90);
        }
    });
}

// Initialize: Log stored memberships on page load (optional debugging)
window.addEventListener('load', function() {
    const memberships = getAllMemberships();
    if (memberships.length > 0) {
        console.log('Stored Memberships:', memberships);
    }
});
