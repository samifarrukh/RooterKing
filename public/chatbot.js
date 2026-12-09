document.addEventListener('DOMContentLoaded', () => {
    const chatToggle = document.getElementById('chat-toggle');
    const chatClose = document.getElementById('chat-close');
    const chatWindow = document.getElementById('chat-window');
    const chatIcon = document.getElementById('chat-icon');
    const closeIcon = document.getElementById('close-icon');
    const chatForm = document.getElementById('chat-form');
    const chatInput = document.getElementById('chat-input');
    const chatMessages = document.getElementById('chat-messages');

    if (!chatToggle || !chatWindow || !chatForm || !chatInput || !chatMessages) return;

    let isOpen = false;

    const setOpen = (open) => {
        isOpen = open;
        if (isOpen) {
            chatWindow.classList.remove('hidden');
            setTimeout(() => {
                chatWindow.classList.remove('translate-y-4', 'opacity-0');
            }, 10);
            chatIcon.classList.add('hidden');
            closeIcon.classList.remove('hidden');
        } else {
            chatWindow.classList.add('translate-y-4', 'opacity-0');
            setTimeout(() => {
                chatWindow.classList.add('hidden');
            }, 300);
            chatIcon.classList.remove('hidden');
            closeIcon.classList.add('hidden');
        }
    };

    chatToggle.addEventListener('click', () => setOpen(!isOpen));
    if (chatClose) {
        chatClose.addEventListener('click', () => setOpen(false));
    }

    const addMessage = (message, isBot = false) => {
        const div = document.createElement('div');
        div.className = isBot ? 'flex gap-2' : 'flex gap-2 justify-end';

        const bubble = document.createElement('div');
        bubble.className = isBot
            ? 'max-w-[85%] bg-white p-3 rounded-xl rounded-tl-none shadow-sm text-xs text-slate-700 border border-slate-100 leading-relaxed'
            : 'max-w-[85%] bg-[#0052da] p-3 rounded-xl rounded-tr-none shadow-md text-xs text-white leading-relaxed';
        bubble.textContent = message;

        div.appendChild(bubble);
        chatMessages.appendChild(div);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    };

    const sendMessage = async (message) => {
        if (!message) return;

        addMessage(message, false);

        const loadingId = 'loading-' + Date.now();
        const loadingDiv = document.createElement('div');
        loadingDiv.id = loadingId;
        loadingDiv.className = 'flex gap-2';
        loadingDiv.innerHTML = `
            <div class="max-w-[85%] bg-white p-3 rounded-xl rounded-tl-none shadow-sm text-xs text-slate-400 border border-slate-100 italic">
                Thinking...
            </div>
        `;
        chatMessages.appendChild(loadingDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message })
            });
            const data = await response.json();

            const loader = document.getElementById(loadingId);
            if (loader) loader.remove();

            if (data.reply) {
                addMessage(data.reply, true);
            } else {
                addMessage("I'm sorry, I'm having trouble connecting right now. Please call Rooter King Canada at +1 (780) 604-6878.", true);
            }
        } catch (error) {
            const loader = document.getElementById(loadingId);
            if (loader) loader.remove();
            addMessage("Unable to reach the assistant right now. For immediate help, please call +1 (780) 604-6878.", true);
        }
    };

    chatForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const message = chatInput.value.trim();
        if (!message) return;
        chatInput.value = '';
        await sendMessage(message);
    });

    document.querySelectorAll('.chat-quick-chip').forEach((chip) => {
        chip.addEventListener('click', () => {
            const msg = chip.getAttribute('data-quick-msg');
            if (msg) sendMessage(msg);
        });
    });
});
