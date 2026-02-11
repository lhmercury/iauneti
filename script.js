// CONFIGURACIÓN
const API_KEY = 'AIzaSyBDDdBYlmZve1rAXfjlDf-q7JxUFfJouDo'; 
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent?key=${API_KEY}`;

const chatBox = document.getElementById('chat-box');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const statusText = document.getElementById('status-text');

// Contexto del sistema: Define cómo debe comportarse la IA
const SYSTEM_PROMPT = "Eres un asistente de soporte técnico amable y conciso. Respondes preguntas frecuentes sobre una tienda online ficticia. Tus respuestas son breves y útiles.";

// Event Listeners
sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
});

async function sendMessage() {
    const text = userInput.value.trim();
    if (!text) return;

    // 1. Mostrar mensaje del usuario
    appendMessage(text, 'user-message');
    userInput.value = '';
    userInput.disabled = true;
    sendBtn.disabled = true;
    statusText.textContent = "La IA está escribiendo...";

    try {
        // 2. Preparar el cuerpo de la petición (Fetch API)
        const requestBody = {
            contents: [{
                parts: [{ text: SYSTEM_PROMPT + "\n\nPregunta del usuario: " + text }]
            }]
        };

        // 3. Enviar a la API
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(requestBody)
        });

        const data = await response.json();

        // 4. Manejar posibles errores de la API
        if (data.error) {
            throw new Error(data.error.message);
        }

        // 5. Extraer y mostrar respuesta
        const aiResponse = data.candidates[0].content.parts[0].text;
        appendMessage(aiResponse, 'bot-message');

    } catch (error) {
        console.error("Error:", error);
        appendMessage("Lo siento, hubo un error al conectar con el servidor. Intenta de nuevo.", 'bot-message');
} finally {
        // Restaurar interfaz
        userInput.disabled = false;
        sendBtn.disabled = false;
        statusText.textContent = "";
        userInput.focus();
    }
}

function appendMessage(text, className) {
    const div = document.createElement('div');
    div.classList.add('message', className);
    
    // Convertir saltos de línea simples en HTML
    div.innerHTML = text.replace(/\n/g, '<br>');
    
    chatBox.appendChild(div);
    // Auto-scroll hacia abajo
    chatBox.scrollTop = chatBox.scrollHeight;
}