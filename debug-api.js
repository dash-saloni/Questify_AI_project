const fetch = require('node-fetch');

async function debug() {
    try {
        const response = await fetch('http://localhost:3000/api/admin/papers');
        console.log("Status:", response.status);
        const data = await response.json();
        if (!response.ok) {
            console.error("Error data:", data);
        } else {
            console.log("Found", data.length, "papers");
            if (data.length > 0) {
                console.log("First paper:", data[0]);
            }
        }
    } catch (e) {
        console.error("Fetch failed:", e.message);
    }
}

debug();
