:::{.banner-container}
:::{.banner #browser-info}
:::
:::

:::{#content}

![[jackanory101 index](/)](/_media/qrcodes/jackanory101.png)

![[townacarra](/pages/townacarra/index.html)](/_media/qrcodes/townacarra.png)

![[ai images](/pages/ai-images/index.html)](/_media/qrcodes/ai-images.png)

![[bob jagger](/pages/misc/bob-jagger.html)](/_media/qrcodes/bob-jagger.png)

![[autotyper](/pages/misc/autotyper.html)](/_media/qrcodes/autotyper.png)

![[ouroboros](/pages/ouroboros/index.html)](/_media/qrcodes/ouroboros.png)

![[tv demo](/pages/misc/tv-video.html)](/_media/qrcodes/vid-in-tv-demo.png)

![[pano cassie](/pages/pano-cassie/)](/_media/qrcodes/pano-cassie.png)

![[murmuration](/pages/murmuration/murmuration.html)](/_media/qrcodes/murmuration.png)

![[leaflets](/pages/leaflets/)](/_media/qrcodes/leaflets.png)

![[bibliomancy](/pages/misc/bibliomancy.html)](/_media/qrcodes/bibliomancy.png)

![[el equipo](/pages/el equipo nocturno)](/_media/qrcodes/el-equipo.png)


:::

:::{#footer}

&copy; 2025 JACKANORY101 | Last updated: <span id="last-updated"></span>

:::

<span id="last-updated"></span>

<div class="banner-container" id="banner-container">
  <div class="banner" id="browser-info"></div>
</div>



<style>
/* ------------------ Font ------------------ */
@font-face {
    font-family: 'Exo 2';
    src: url('/_fonts/Exo2-VariableFont_wght.ttf') format('truetype');
    font-weight: normal;
    font-style: normal;
}

/* ------------------ Global Styles ------------------ */
html, body {
    height: 100%;
    margin: 0;
    font-family: 'Exo 2';
}

/* ------------------ Body Background ------------------ */
body {
    background-image: url('/_media/blossom.jpg');
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    background-attachment: fixed;
    position: relative;
    max-width: 100%;
}

/* Dark overlay */
body::before {
    content: '';
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.4);
    z-index: 0;
}

/* ------------------ Content and Figures ------------------ */
#content {
    position: relative;
    z-index: 1;
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    justify-content: center;
    padding: 16px;
    padding-bottom: 100px;
    box-sizing: border-box;
    max-width: 1200px;
    width: 100%;
    margin: 100px auto 0 auto;
}

#content figure {
    flex: 0 1 200px;
    margin: 0;
    box-sizing: border-box;
    background-color: #638cb033;
    border: 1px solid #000;
}

#content figure img {
    width: 100%;
    height: auto;
    display: block;
}

#content figure figcaption {
    text-align: center;
    font-size: 0.9rem;
    margin-top: 0.5rem;
    color: #90c8ced9; /* kept your original color */
}

/* Optional: smaller screens adjust figure size */
@media (max-width: 640px) {
    #content figure {
        flex: 0 1 45%;
    }
}

@media (max-width: 400px) {
    #content figure {
        flex: 0 1 100%;
    }
}

/* Lists and submenu inside content */
#content ul {
    list-style: none;
}

.submenu {
    font-size: 1.8rem;
}

/* ------------------ Footer ------------------ */
#footer {
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
    color: white;
    text-align: right;
    padding: 15px;
    font-size: 0.9em;
    z-index: 2;
    background: linear-gradient(
        to top,
        rgba(0,0,0,0.6) 0%,
        rgba(0,0,0,0.6) 80%,
        rgba(0,0,0,0) 100%
    );
}

#footer p {
    margin-right: 100px;
}

/* ------------------ Banner ------------------ */
.banner-container {
    width: 100%;
    overflow: hidden;
    color: #fff;
    white-space: nowrap;
    box-sizing: border-box;
    padding: 10px 0 20px 0;
    position: fixed;
    top: 0;
    z-index: 1000;
    cursor: pointer;
    background: linear-gradient(
        to bottom,
        rgba(0,0,0,0.2) 0%,
        rgba(0,0,0,0.3) 80%,
        rgba(0,0,0,0) 100%
    );
}

.banner {
    display: inline-block;
    padding-left: 100%;
    animation: scroll 120s linear infinite;
    color: #C0C0C0;
    font-size: 14px;
    animation-play-state: running; /* allow JS pause */
}

.banner.paused {
    animation-play-state: paused;
}

@keyframes scroll {
    0% { transform: translateX(0); }
    100% { transform: translateX(-100%); }
}
</style>

<script>
  // Get the last modified date of the current document
  const lastModified = new Date(document.lastModified);
  document.getElementById('last-updated').textContent =
    lastModified.toLocaleDateString();
</script>

<script>
const banner = document.getElementById('browser-info');
const container = document.getElementById('banner-container');

// Toggle pause/resume on click
container.addEventListener('click', () => {
  banner.classList.toggle('paused');
});

const info = [];

// ------------------ Banner Update Function ------------------
function updateBanner() {
  banner.textContent = info.join('    -----❤️-----    ');
}

// ------------------ Fetch Public IP ------------------
fetch('https://api.ipify.org?format=json')
  .then(res => res.json())
  .then(data => {
    const ip = data.ip;
    info.unshift(`Public IP: ${ip}`);
    updateBanner();

    // ------------------ Rough IP Geolocation ------------------
    return fetch(`https://ipapi.co/${ip}/json/`);
  })
  .then(res => res.json())
  .then(geo => {
    let ipLocationText = 'IP Location: unavailable';
    if (geo) {
      ipLocationText = `IP Location: ${geo.city || 'N/A'}, ${geo.region || 'N/A'}, ${geo.country_name || 'N/A'}`;
    }

    // Insert IP Location at index 1 (after Public IP)
    info.splice(1, 0, ipLocationText);
    updateBanner();

    // ------------------ Precise Geolocation ------------------
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        position => {
          const lat = position.coords.latitude.toFixed(4);
          const lon = position.coords.longitude.toFixed(4);
          const accuracy = position.coords.accuracy.toFixed(0);
          const preciseText = `Precise Location: ${lat}, ${lon} (±${accuracy}m)`;

          // Insert immediately after IP Location (index 2)
          info.splice(2, 0, preciseText);
          updateBanner();
        },
        error => {
          info.splice(2, 0, 'Precise Location: unavailable');
          updateBanner();
        },
        { enableHighAccuracy: true, maximumAge: 30000, timeout: 5000 }
      );
    } else {
      info.splice(2, 0, 'Precise Location: not supported');
      updateBanner();
    }
  })
  .catch(err => {
    console.warn('IP or Geo fetch error:', err);
    info.unshift('Public IP or Geo: unavailable');
    updateBanner();
  });

// ------------------ Other Browser / Navigator Info ------------------
const browserInfo = [];

// Navigator properties
browserInfo.push(`User Agent: ${navigator.userAgent}`);
browserInfo.push(`App Name: ${navigator.appName}`);
browserInfo.push(`App Version: ${navigator.appVersion}`);
browserInfo.push(`Platform: ${navigator.platform}`);
browserInfo.push(`Vendor: ${navigator.vendor}`);
browserInfo.push(`Language: ${navigator.language}`);
if (navigator.languages) browserInfo.push(`Languages: ${navigator.languages.join(', ')}`);
browserInfo.push(`Cookies Enabled: ${navigator.cookieEnabled}`);
browserInfo.push(`Online: ${navigator.onLine}`);
browserInfo.push(`Do Not Track: ${navigator.doNotTrack || 'N/A'}`);
if (navigator.hardwareConcurrency) browserInfo.push(`Cores: ${navigator.hardwareConcurrency}`);
if (navigator.deviceMemory) browserInfo.push(`RAM: ${navigator.deviceMemory} GB`);
if (navigator.maxTouchPoints) browserInfo.push(`Max Touch Points: ${navigator.maxTouchPoints}`);

// Screen info
browserInfo.push(`Screen: ${screen.width}x${screen.height}`);
browserInfo.push(`Available: ${screen.availWidth}x${screen.availHeight}`);
browserInfo.push(`Color Depth: ${screen.colorDepth} bit`);
browserInfo.push(`Pixel Depth: ${screen.pixelDepth} bit`);
browserInfo.push(`Viewport: ${window.innerWidth}x${window.innerHeight}`);
browserInfo.push(`Window Outer: ${window.outerWidth}x${window.outerHeight}`);

// Timezone
if (Intl && Intl.DateTimeFormat) {
  browserInfo.push(`Timezone: ${Intl.DateTimeFormat().resolvedOptions().timeZone}`);
}

// Connection info
const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
if (connection) {
  if (connection.effectiveType) browserInfo.push(`Connection Type: ${connection.effectiveType}`);
  if (connection.downlink) browserInfo.push(`Downlink: ${connection.downlink} Mbps`);
  if (connection.rtt) browserInfo.push(`RTT: ${connection.rtt} ms`);
}

// Optional plugins
if (navigator.plugins && navigator.plugins.length > 0) {
  const pluginNames = Array.from(navigator.plugins).map(p => p.name).join(', ');
  browserInfo.push(`Plugins: ${pluginNames}`);
}

// Append other browser info after IP & precise location
info.push(...browserInfo);
updateBanner();
</script>

