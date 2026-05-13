const geminiProvider = require("../../providers/llm/geminiProvider");

const generateProductData = async (prompt) => {
  const provider = process.env.AI_PROVIDER || "openai";

  if (provider === "gemini") {
    return geminiProvider.generateProductData(prompt);
  }
  throw new Error(`Unsupported LLM provider: ${provider}`);
};

module.exports = {
  generateProductData,
};
