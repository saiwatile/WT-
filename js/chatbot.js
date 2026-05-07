const botResponses = {
    "fee": "The fee structure varies by category. For Open category, it is approximately ₹95,000/year. For detailed fee structure including TFWS, OBC, and SC/ST categories, please visit our <a href='admissions.html#fees'>Admissions page</a>.",
    "apply": "To apply for admission, you need to participate in the DTE Maharashtra CAP rounds. Ensure you have a valid MHT-CET or JEE Main score. Check out our <a href='admissions.html#process'>Admission Process</a> section for step-by-step guidance.",
    "admission": "To apply for admission, you need to participate in the DTE Maharashtra CAP rounds. Ensure you have a valid MHT-CET or JEE Main score. Check out our <a href='admissions.html#process'>Admission Process</a> section for step-by-step guidance.",
    "hostel": "We provide separate boys and girls hostels on campus with amenities like Wi-Fi, mess, and 24/7 security. Hostel fees are around ₹35,000/year. View the <a href='about.html#infrastructure'>Hostel block</a> for details.",
    "placement": "Our placement cell is highly active with a highest package of 12 LPA and an average of 5.8 LPA. Top recruiters include TCS, Cognizant, and Infosys. See the <a href='placements.html'>Placements page</a> for full statistics.",
    "start": "Admissions for the upcoming academic year typically start after the MHT-CET results are declared (usually around June/July). Keep an eye on our <a href='announcements.html'>Announcements page</a> for updates.",
    "date": "Admissions for the upcoming academic year typically start after the MHT-CET results are declared (usually around June/July). Keep an eye on our <a href='announcements.html'>Announcements page</a> for updates."
};

const fallbackResponse = "I'm not quite sure about that. Please contact our admissions team at <a href='mailto:admissions@jcoet.edu.in'>admissions@jcoet.edu.in</a> for detailed help.";

document.addEventListener('DOMContentLoaded', () => {
    const chatBtn = document.getElementById('chat-widget-btn');
    const chatWindow = document.getElementById('chat-widget-window');
    const closeBtn = document.getElementById('chat-widget-close');
    const chatMessages = document.getElementById('chat-widget-messages');
    const chatInput = document.getElementById('chat-widget-input');
    const sendBtn = document.getElementById('chat-widget-send');

    if (!chatBtn || !chatWindow) return;

    // Load history from session wrapper
    let history = JSON.parse(sessionStorage.getItem('jcoet_chat_history')) || [];
    
    if (history.length === 0) {
        // Initial greeting
        history.push({ type: 'bot', text: "Hello! I'm the JCOET Admissions Assistant. Ask me anything about fees, applying, hostels, or placements." });
        saveHistory(history);
    }
    
    renderHistory(history);

    chatBtn.addEventListener('click', () => {
        chatWindow.classList.toggle('active');
        if (chatWindow.classList.contains('active')) {
            chatInput.focus();
            scrollToBottom();
        }
    });

    closeBtn.addEventListener('click', () => {
        chatWindow.classList.remove('active');
    });

    sendBtn.addEventListener('click', handleSend);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSend();
    });

    function handleSend() {
        const text = chatInput.value.trim();
        if (!text) return;

        // Add user message
        addMessage('user', text);
        chatInput.value = '';

        // Simulate typing delay before responding
        setTimeout(() => {
            const response = getBotResponse(text);
            addMessage('bot', response);
        }, 600);
    }

    function getBotResponse(text) {
        const lowerText = text.toLowerCase();
        for (const key in botResponses) {
            if (lowerText.includes(key)) {
                return botResponses[key];
            }
        }
        return fallbackResponse;
    }

    function addMessage(type, text) {
    const announcer = document.getElementById("a11y-announcer");
    if (announcer && type === "bot") { announcer.textContent = "New message from assistant: " + text.replace(/<[^>]*>?/gm, ""); }

        history.push({ type, text });
        saveHistory(history);
        appendMessageElement(type, text);
        scrollToBottom();
    }

    function appendMessageElement(type, text) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `chat-msg chat-${type}`;
        msgDiv.innerHTML = text;
        chatMessages.appendChild(msgDiv);
    }

    function renderHistory(hist) {
        chatMessages.innerHTML = '';
        hist.forEach(msg => appendMessageElement(msg.type, msg.text));
        scrollToBottom();
    }

    function saveHistory(hist) {
        sessionStorage.setItem('jcoet_chat_history', JSON.stringify(hist));
    }

    function scrollToBottom() {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    // Quick question pills logic
    const quickQs = document.querySelectorAll('.chat-quick-btn');
    quickQs.forEach(btn => {
        btn.addEventListener('click', () => {
            const q = btn.innerText;
            addMessage('user', q);
            setTimeout(() => {
                const response = getBotResponse(q);
                addMessage('bot', response);
            }, 600);
        });
    });
});
