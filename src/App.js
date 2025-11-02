import "./App.css";

function showTime() {
    const timeNow = new Date();
    var hours = timeNow.getHours();
    var minutes = timeNow.getMinutes();
    var seconds = timeNow.getSeconds();
    var session = " AM";

    if (hours === 0) {
        hours = 12;
    }
    if (hours > 12) {
        hours = hours - 12;
        session = "PM";
    }

    hours = hours < 10 ? "0" + hours : hours;
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    const currentTime = hours + ":" + minutes + ":" + seconds + session;

    return currentTime;
}

function App() {
    setTimeout(() => {
        const elem1 = document.getElementById("clock");
        if (elem1) {
            elem1.textContent = showTime();
            setInterval(() => {
                elem1.textContent = showTime();
            }, 1000);
        }
    }, 0);
    return (
        <div className="App">
            <h1>Hello, World!</h1>
            <h2>
                It is now <span id="clock" />
            </h2>
        </div>
    );
}

export default App;
