function sendData() {
    const fatigue = document.getElementById("fatigue").value;
    const exercise = document.getElementById("exercise").value;

    fetch("http://127.0.0.1:5000/analyze", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            fatigue: fatigue,
            exercise: exercise
        })
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById("result").innerText =
            "추천 음료: " + JSON.stringify(data);
    });
}