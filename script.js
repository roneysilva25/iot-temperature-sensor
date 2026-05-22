const url = 'wss://broker.emqx.io:8084/mqtt'

// Create an MQTT client instance
const options = {
  // Clean session
  clean: true,
  connectTimeout: 4000,
  // Authentication
  clientId: 'mqttx_bda75c27',
  username: 'emqx',
  password: 'public',
}
const client  = mqtt.connect(url, options)
client.on('connect', function () {
  console.log('Connected')
  // Subscribe to a topic
  client.subscribe('temperature-sensor', function (err) {
    if (!err) {
      // Publish a message to a topic
    }
  })
})

// Receive messages
client.on('message', function (topic, message) {
  // message is Buffer
  const msgObj = parseMsgToObj(message);
  changeData(msgObj.temp, msgObj.humidity, msgObj.heatindex);
})


function parseMsgToObj(message) {
  try {
    return JSON.parse(message.toString());
  } catch (e) {
    console.error("Failed to parse:", message.toString());
    return undefined;
  }
}

function changeData(t, h, hi) {
    document.getElementById("t").innerText = `${t}°C`;
    document.getElementById("h").innerText = `${h}%`;
    document.getElementById("hi").innerText = `${hi}°C`;
    document.getElementById("last-update").innerText = new Date().toLocaleString("pt-BR", {
        dateStyle: "full",
        timeStyle: "medium"
    });
}