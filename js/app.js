const BASE_URL = "http://localhost:9090/HSmartHome/api";


// 🚀 LOAD DEVICES
function loadDevices() {

    fetch(BASE_URL + "/devices")
        .then(res => res.json())
        .then(data => {

            let html = "";

            data.forEach(device => {

                html += `
<div class="device-card">

    <h3>${device.name}</h3>

    <p><b>Room:</b> ${device.room}</p>
    <p><b>Type:</b> ${device.type}</p>

    <p>
      <b>State:</b>
      ${JSON.stringify(device.currentState)}
    </p>

    <button onclick="controlDevice('${device.id}','on')">
        ON
    </button>

    <button onclick="controlDevice('${device.id}','off')">
        OFF
    </button>

    <button onclick="simulate('${device.id}')">
        Trigger
    </button>

    <button onclick="detectMotion('${device.id}')">
        Motion TRUE
    </button>

</div>
`;  
            });

            document.getElementById("deviceContainer").innerHTML = html;
        });
}


// 🔌 CONTROL DEVICE (ON/OFF)
function controlDevice(id, value) {

    fetch(`${BASE_URL}/devices/${id}/control`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            power: value
        })
    })
    .then(() => loadDevices());
}

function addDevice() {

    const id =
        document.getElementById("deviceId").value;

    const name =
        document.getElementById("deviceName").value;

    const type =
        document.getElementById("deviceType").value;

    const room =
        document.getElementById("deviceRoom").value;

    const state =
        document.getElementById("deviceState").value;

    let currentState = {};

    // Sensor device
if(type === "sensor") {

    currentState = {
        motion: state === "true"
    };

} else {

    currentState = {
        power: state
    };
}

    const device = {

        id: id,
        name: name,
        type: type,
        room: room,
        currentState: currentState
    };

    fetch(BASE_URL + "/devices", {

        method: "POST",

        headers: {
            "Content-Type":
            "application/json"
        },

        body: JSON.stringify(device)

    })
    .then(() => {

        alert("Device Added");

        loadDevices();

    });
}

function detectMotion(id) {

    fetch(`${BASE_URL}/devices/${id}/control`, {

        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            motion: "true"   // keep string consistent with rule check
        })

    })
    .then(() => loadDevices());
}

// ⚡ SIMULATE TRIGGER (RULE TEST)
function simulate(id) {

    fetch(`${BASE_URL}/simulate-trigger/${id}`, {
        method: "POST"
    })
    .then(() => loadDevices());
}


// ➕ ADD RULE
function addRule() {

    const rule = {
        id: Date.now().toString(),
        name: "Custom Rule",

        triggerDeviceId: document.getElementById("triggerDevice").value,
        triggerKey: document.getElementById("triggerKey").value,
        triggerValue: document.getElementById("triggerValue").value,

        actionDeviceId: document.getElementById("actionDevice").value,
        actionKey: document.getElementById("actionKey").value,
        actionValue: document.getElementById("actionValue").value
    };

    fetch(BASE_URL + "/rules", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(rule)
    })
    .then(() => alert("Rule Added Successfully"));
}



// 🔄 AUTO REFRESH (REAL-TIME SIMULATION)
setInterval(loadDevices, 3000);

// INITIAL LOAD
loadDevices();