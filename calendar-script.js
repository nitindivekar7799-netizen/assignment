// Event data
const eventData = {
    'Exclusive Offers and News': {
        status: 'Ongoing',
        statusColor: 'orange',
        title: 'Exclusive Offers and News',
        meta: 'SMS | Broadcast | Edited Jul 11, 2023',
        iconType: 'speaker',
        message: `Hey {!Lead.FirstName}!<br><br>Thank you for signing in with SMS-Magic. You have been added to our subscription list and now be among the first new arrivals, big events and special offers. 🎉`
    },
    'Special Offers': {
        status: 'Scheduled',
        statusColor: 'blue',
        title: 'Special Offers',
        meta: 'SMS | Broadcast | Edited Jul 7, 2023',
        iconType: 'speaker',
        message: `Hello {csv.FIRSTNAME},<br><br>We're excited to bring you exclusive special offers this week! Don't miss out on our limited-time deals on premium products. Visit our store or shop online to grab these amazing offers before they're gone! 🎁`
    },
    'Birthday Party': {
        status: 'Draft',
        statusColor: 'gray',
        title: 'Birthday Party Celebration',
        meta: 'SMS | Broadcast | Edited Jul 19, 2023',
        iconType: 'speaker',
        message: `Hey {csv.FIRSTNAME}! 🎉<br><br>You're invited to our special birthday celebration event! Join us for an amazing party with great food, music, and exclusive giveaways. RSVP now to confirm your attendance. See you there! 🎂🎈`
    },
    'Lead generation': {
        status: 'Scheduled',
        statusColor: 'blue',
        title: 'Lead Generation Campaign',
        meta: 'SMS | Broadcast | Edited Jul 15, 2023',
        iconType: 'speaker',
        message: `Hi {csv.FIRSTNAME},<br><br>We noticed you're interested in our services! Let us help you grow your business with our proven lead generation strategies. Schedule a free consultation today and discover how we can boost your sales. 📈💼`
    },
    'Black friday sales': {
        status: 'Scheduled',
        statusColor: 'blue',
        title: 'Black Friday Sales Blowout',
        meta: 'SMS | Broadcast | Edited Jul 17, 2023',
        iconType: 'speaker',
        message: `🛍️ BLACK FRIDAY IS HERE! 🛍️<br><br>Hey {csv.FIRSTNAME}, get ready for our biggest sale of the year! Enjoy up to 70% OFF on selected items. Shop now before stocks run out. Limited time only! 🔥⏰`
    },
    'Sales Surge': {
        status: 'Ongoing',
        statusColor: 'orange',
        title: 'Sales Surge Campaign',
        meta: 'SMS | Broadcast | Edited Jul 17, 2023',
        iconType: 'speaker',
        message: `Hello {csv.FIRSTNAME}! 📊<br><br>We're experiencing a massive sales surge and want YOU to be part of it! Get exclusive access to our premium products with instant discounts. Act fast - this surge won't last long! 💰✨`
    },
    'Lead connection': {
        status: 'Scheduled',
        statusColor: 'blue',
        title: 'Lead Connection Follow-up',
        meta: 'SMS | Broadcast | Edited Jul 17, 2023',
        iconType: 'speaker',
        message: `Hi {csv.FIRSTNAME},<br><br>Thank you for connecting with us! We're excited to learn more about your needs. Our team will reach out within 24 hours to discuss how we can help you achieve your goals. Stay tuned! 🤝📞`
    },
    'Exclusive Offers': {
        status: 'Ongoing',
        statusColor: 'orange',
        title: 'Exclusive Offers - VIP Access',
        meta: 'SMS | Broadcast | Edited Jul 18, 2023',
        iconType: 'speaker',
        message: `VIP Alert! {csv.FIRSTNAME} 👑<br><br>You've been selected for our exclusive VIP offers! Get early access to new products, special discounts, and members-only deals. Check your inbox for your personalized offers! 💎🎁`
    },
    'New drive': {
        status: 'Ongoing',
        statusColor: 'orange',
        title: 'New Drive for New Customers',
        meta: 'SMS | Broadcast | Edited Jul 18, 2023',
        iconType: 'speaker',
        message: `Welcome aboard, {csv.FIRSTNAME}! 🚀<br><br>We're launching a special drive for new customers like you! Enjoy 20% OFF your first purchase plus free shipping. Use code: NEWDRIVE20 at checkout. Happy shopping! 🎉📦`
    }
};

// Event detail modal
function showEventDetail(eventName) {
    const modal = document.getElementById('eventModal');
    const data = eventData[eventName];
    
    if (!data) {
        console.error('Event not found:', eventName);
        return;
    }
    
    // Update modal content
    const statusBadge = modal.querySelector('.modal-status');
    statusBadge.textContent = data.status;
    statusBadge.className = 'modal-status status-' + data.statusColor;
    
    modal.querySelector('.modal-body h3').textContent = data.title;
    modal.querySelector('.modal-meta').textContent = data.meta;
    modal.querySelector('.modal-message').innerHTML = '<p>' + data.message.replace(/<br>/g, '</p><p>') + '</p>';
    
    modal.classList.add('active');
}

function closeEventModal() {
    const modal = document.getElementById('eventModal');
    modal.classList.remove('active');
}

// Close modal when clicking outside
document.addEventListener('click', (e) => {
    const modal = document.getElementById('eventModal');
    if (e.target === modal) {
        closeEventModal();
    }
});

// View tab switching
document.querySelectorAll('.view-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.view-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        console.log('View changed to:', tab.textContent);
    });
});

// Navigation arrows
const arrowBtns = document.querySelectorAll('.arrow-btn');
arrowBtns.forEach((btn, index) => {
    btn.addEventListener('click', () => {
        if (index === 0) {
            console.log('Previous month');
        } else {
            console.log('Next month');
        }
    });
});

// Create Campaign button
const createBtn = document.querySelector('.btn-primary');
if (createBtn) {
    createBtn.addEventListener('click', () => {
        alert('Opening campaign creation form...');
    });
}

console.log('Calendar page loaded successfully!');
