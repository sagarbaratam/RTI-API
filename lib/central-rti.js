export async function submitCentralRTI(user, questions) {
    const response = await fetch('https://rtionline.gov.in/request/submit', {
      method: 'POST',
      body: JSON.stringify({
        applicant_name: user.name,
        mobile: user.phone,
        questions: questions.slice(0, 3) // Central allows only 3
      })
    });
    
    return response.json().rti_id;
  }