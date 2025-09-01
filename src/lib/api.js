// API client for backend communication
import { doc, setDoc, addDoc, collection } from "firebase/firestore";
import { db } from "./firebase";

const API_URL = import.meta.env.VITE_BACKEND_API_URL;

/**
 * Prepare message history ensuring it starts with assistant message
 * @param {Array} history - Full message history in AI SDK format
 * @returns {Array} - Processed history with up to 100 messages, starting with assistant
 */
const prepareHistory = (history) => {
  if (!Array.isArray(history) || history.length === 0) {
    return [];
  }

  // Get last 100 messages
  let recentHistory = history.slice(-100);

  // Ensure the first message is from assistant
  // If not, remove messages from the beginning until we find an assistant message
  while (recentHistory.length > 0 && recentHistory[0].role !== "assistant") {
    recentHistory = recentHistory.slice(1);
  }

  // If we still don't have an assistant message at the start,
  // or if we have exactly 100 and the first is user, limit to 99
  if (recentHistory.length === 100 && recentHistory[0].role === "user") {
    recentHistory = recentHistory.slice(1);
  }

  return recentHistory;
};

/**
 * Send a message to the AI coach
 * @param {string} message - User message
 * @param {string} sessionId - Session ID
 * @param {Array} history - Optional message history in AI SDK format
 * @returns {Promise} - Promise with the AI response
 */
export const sendMessage = async (
  message,
  sessionId,
  history = [],
  retryCount = 0
) => {
  const langMap = {
    pt: "Brazilian Portuguese",
    en: "American English",
    es: "European Spanish",
  };
  const uiLang = localStorage.getItem("i18nextLng")?.slice(0, 2) || "en";
  const preferredLanguage = langMap[uiLang] || "American English";

  try {
    const response = await fetch(
      `${API_URL.replace(/\/$/, "")}/chat/${sessionId}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message,
          preferredLanguage,
          history: prepareHistory(history), // Send last ~100 messages, ensuring first is from assistant
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);

      // Check for Durable Object reset error
      if (
        errorData?.error?.includes("Durable Object reset") &&
        retryCount < 3
      ) {
        console.log("Durable Object was reset, retrying in 1 second...");
        await new Promise((resolve) => setTimeout(resolve, 1000));
        return sendMessage(message, sessionId, history, retryCount + 1);
      }

      throw new Error(errorData?.error || `API error: ${response.status}`);
    }

    const data = await response.json();

    // Process messages from AI SDK format
    if (data.messages && Array.isArray(data.messages)) {
      // Get the last assistant message
      const assistantMessages = data.messages.filter(
        (msg) => msg.role === "assistant"
      );
      const lastMessage = assistantMessages[assistantMessages.length - 1];

      return {
        message: lastMessage?.content || "",
        messages: data.messages, // Also return full messages for future use
      };
    }

    // Fallback for old format compatibility
    return { message: data.reply ?? data.message ?? "" };
  } catch (error) {
    console.error("Error sending message:", error);
    throw error;
  }
};

/**
 * Request password reset
 * @param {string} email - User email
 * @returns {Promise} - Promise with the reset response
 */
export const resetPassword = async (email) => {
  try {
    const response = await fetch(`${API_URL}/reset-password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error resetting password:", error);
    throw error;
  }
};

/**
 * Save user profile data to Firestore
 * @param {string} userId - User ID
 * @param {Object} profileData - Profile data object
 * @returns {Promise} - Promise with the save response
 */
export const saveUserProfile = async (userId, profileData) => {
  try {
    const userRef = doc(db, "users", userId);
    await setDoc(
      userRef,
      {
        ...profileData,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      { merge: true }
    );

    return { success: true };
  } catch (error) {
    console.error("Error saving user profile:", error);
    throw error;
  }
};

/**
 * Create initial welcome message for new user
 * @param {string} userId - User ID
 * @param {string} userName - User's name
 * @returns {Promise} - Promise with the creation response
 */
export const createInitialMessage = async (userId, userName = "") => {
  try {
    const messageText = `💙 **Olá${userName ? ` ${userName}` : ""}!**

Estou aqui para apoiar você em sua jornada de cura e bem-estar. Este é um espaço seguro onde você pode:

• **Compartilhar** seus pensamentos e sentimentos
• **Explorar** suas emoções sem julgamento
• **Trabalhar** questões que estão no seu coração
• **Descobrir** novas perspectivas sobre sua vida

Antes de iniciarmos nossas conversas, preciso de algumas informações importantes sobre você para que eu possa te ajudar da melhor forma possível.

*Vamos começar${userName ? `, ${userName}` : ""}?* ✨`;

    const initialMessage = {
      content: [{ type: "text", text: messageText }],
      sender: "ai",
      timestamp: new Date(),
      conversationId: "default",
    };

    const messagesRef = collection(db, `conversations/${userId}/messages`);
    const docRef = await addDoc(messagesRef, initialMessage);

    return { success: true, messageId: docRef.id };
  } catch (error) {
    console.error("Error creating initial message:", error);
    throw error;
  }
};

export default {
  sendMessage,
  resetPassword,
  saveUserProfile,
  createInitialMessage,
};
