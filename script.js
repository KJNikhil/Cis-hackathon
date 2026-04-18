const data = {
    total: 50,
    passed: 40,
    failed: 10,
    logs: [
        "Test Login - Passed",
        "Test Signup - Passed",
        "Test Payment - Failed",
        "Test Dashboard - Passed",
        "Test API - Failed"
    ]
};

// Fill numbers
document.getElementById("total").innerText = data.total;
document.getElementById("passed").innerText = data.passed;
document.getElementById("failed").innerText = data.failed;

// Logs
const logsList = document.getElementById("logs");
data.logs.forEach(log => {
    let li = document.createElement("li");
    li.textContent = log;
    logsList.appendChild(li);
});

// Chart
const ctx = document.getElementById('chart').getContext('2d');

new Chart(ctx, {
    type: 'pie',
    data: {
        labels: ['Passed', 'Failed'],
        datasets: [{
            data: [data.passed, data.failed],
            backgroundColor: ['green', 'red']
        }]
    }
});