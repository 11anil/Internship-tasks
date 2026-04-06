import 'dotenv/config'; 
const run = async () => {
    try {
        const response = await fetch('http://localhost:5000/api/users/signup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: 'frontendtest@test.com', password: 'test', name: 'test' })
        });
        const data = await response.text();
        console.log("Status:", response.status);
        console.log("Response:", data);
    } catch(e) {
        console.log("FETCH ERROR:", e);
    }
};
run();
