// ===============================
// 1) Pantallas por contenedores
// ===============================
const appTitle = document.getElementById("appTitle");

const screens = {
  home: document.getElementById("screenHome"),
  data: document.getElementById("screenData"),
  gps: document.getElementById("screenGPS"),
  sens: document.getElementById("screenSens")
};

function showScreen(key) {
  Object.values(screens).forEach(s =>
    s.classList.remove("active")
  );

  screens[key].classList.add("active");

  const titles = {
    home: "Inicio",
    data: "Datos",
    gps: "GPS",
    sens: "Sensores"
  };

  appTitle.textContent = titles[key] || "App";
}

document.querySelectorAll(".navbtn").forEach(btn => {
  btn.addEventListener("click", () =>
    showScreen(btn.dataset.go)
  );
});

// ===============================
// 2) REST/JSON (HTTP) con fetch
// ===============================
const btnLoadData = document.getElementById("btnLoadData");
const outData = document.getElementById("outData");

btnLoadData.addEventListener("click", async () => {
  outData.textContent = "Cargando...";

  try {
    const url = "https://jsonplaceholder.typicode.com/users/1";
    const res = await fetch(url);
    const data = await res.json();

    outData.textContent = JSON.stringify(data, null, 2);
  } catch (e) {
    outData.textContent = "Error: revise Internet/CORS.";
  }
});

// ===============================
// 3) GPS
// ===============================
const btnGPS = document.getElementById("btnGPS");
const outGPS = document.getElementById("outGPS");

btnGPS.addEventListener("click", () => {
  outGPS.textContent = "Solicitando permiso...";

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const lat = pos.coords.latitude;
      const lon = pos.coords.longitude;
      const acc = pos.coords.accuracy;

      outGPS.textContent = `Lat: ${lat}\nLon: ${lon}\nPrec: ${acc} m`;
    },
    (err) => {
      outGPS.textContent = "Error GPS: " + err.message;
    }
  );
});

// ===============================
// 4) Sensores (devicemotion)
// ===============================
const btnSens = document.getElementById("btnSens");
const btnStopSens = document.getElementById("btnStopSens");
const outSens = document.getElementById("outSens");

let motionHandler = null;

btnSens.addEventListener("click", () => {
  if (!window.DeviceMotionEvent) {
    outSens.textContent = "No disponible: DeviceMotionEvent";
    return;
  }

  outSens.textContent = "Sensores activos... mueve el teléfono.";

  motionHandler = (event) => {
    const a = event.accelerationIncludingGravity || {};
    const x = (a.x ?? 0).toFixed(2);
    const y = (a.y ?? 0).toFixed(2);
    const z = (a.z ?? 0).toFixed(2);

    outSens.textContent = `X: ${x} Y: ${y} Z: ${z}`;
  };

  window.addEventListener("devicemotion", motionHandler);
});

btnStopSens.addEventListener("click", () => {
  if (motionHandler) {
    window.removeEventListener("devicemotion", motionHandler);
    motionHandler = null;
  }

  outSens.textContent = "Sensores detenidos.";
});
