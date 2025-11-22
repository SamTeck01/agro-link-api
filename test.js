// Simple test script to verify API
const testAPI = async () => {
  try {
    const response = await fetch("http://localhost:3002/health");
    const data = await response.json();
    console.log("✅ API Health Check:", data);
  } catch (error) {
    console.error("❌ API Error:", error.message);
  }
};

testAPI();
