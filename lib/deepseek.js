export async function generateRTIDraft(query) {
    const prompt = `
    Convert this query into 3 RTI questions for Karnataka/Central:
    QUERY: "${query}"
    OUTPUT JSON: {authority: "BBMP/PWD/etc", questions: ["Q1", "Q2", "Q3"]}
    `;
    
    const response = await fetch('https://api.deepseek.com/v1/chat', {
      headers: { 'Authorization': `Bearer ${process.env.DEEPSEEK_API_KEY}` },
      body: JSON.stringify({ prompt })
    });
    
    return response.json();
  }
  