export const getMockAiResponse = async (userMessage) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const lowerMsg = userMessage.toLowerCase();
      let response = "That's interesting. Tell me more!";
      
      if (lowerMsg.includes("hello") || lowerMsg.includes("hi")) {
        response = "Hello there! How can I assist you today?";
      } else if (lowerMsg.includes("who are you")) {
        response = "I'm a highly advanced AI chatbot created to help you with anything you need.";
      } else if (lowerMsg.includes("help")) {
        response = "Sure, I can help! What do you need assistance with?";
      } else {
        const genericResponses = [
          "I can certainly help you with that.",
          "Could you clarify what you mean?",
          "Here's a detailed explanation based on what you've asked...",
          "I'm an AI, so I don't have personal feelings, but that sounds exciting!",
          "Let me process that information."
        ];
        response = genericResponses[Math.floor(Math.random() * genericResponses.length)];
      }

      resolve(response);
    }, 1000 + Math.random() * 1500); // 1-2.5 seconds delay
  });
};
