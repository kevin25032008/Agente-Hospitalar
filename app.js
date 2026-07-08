let conversationHistory = [];

async function sendMessage() {
    const apiKey = document.getElementById('apiKey').value.trim();
    const systemPrompt = document.getElementById('systemPrompt').value.trim();
    const selectedModel = document.getElementById('modelSelect').value;
    const userInputField = document.getElementById('userInput');
    const userText = userInputField.value.trim();

    if (!userText) return;
    if (!apiKey) {
        alert("Por favor, insira sua chave da API do OpenRouter na barra lateral para testar.");
        return;
    }

    appendMessage(userText, 'user');
    userInputField.value = '';

    if (conversationHistory.length === 0) {
        conversationHistory.push({ role: "system", content: systemPrompt });
    } else {
        conversationHistory[0].content = systemPrompt;
    }
    conversationHistory.push({ role: "user", content: userText });

    const typingIndicator = document.getElementById('typingIndicator');
    typingIndicator.style.display = 'block';

    try {
        const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json',
                'HTTP-Referer': window.location.href, 
                'X-Title': 'MedAssist Hospitalar'
            },
            body: JSON.stringify({
                model: selectedModel,
                messages: conversationHistory,
                temperature: 0.6,
                max_tokens: 512
            })
        });

        const data = await response.json();
        typingIndicator.style.display = 'none';

        if (data.choices && data.choices[0]) {
            const reply = data.choices[0].message.content;
            appendMessage(reply, 'agent');
            conversationHistory.push({ role: "assistant", content: reply });
        } else {
            console.error("Erro retornado pela API:", data);
            appendMessage("Desculpe, ocorreu um erro. Verifique sua chave ou tente mudar o modelo na barra lateral.", 'agent');
        }

    } catch (error) {
        typingIndicator.style.display = 'none';
        console.error(error);
        appendMessage("Erro de conexão com o servidor do OpenRouter.", 'agent');
    }
}

function appendMessage(text, sender) {
    const chatMessages = document.getElementById('chatMessages');
    const typingIndicator = document.getElementById('typingIndicator');
    
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', sender);
    messageDiv.innerText = text;
    
    chatMessages.insertBefore(messageDiv, typingIndicator);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function handleKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}