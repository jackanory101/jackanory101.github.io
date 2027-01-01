// Twinkling city lights and river glints, driven by an RGB mask:
//   red channel  = city lights
//   blue channel = river
//   green channel = stars
function twinkle(canvas, maskSrc, options = {}) {
  const cfg = Object.assign({
    lightColor: '#ffd9a0',
    riverColor: '#d5e6ff',
    lightSpeed: 0.5,
    starColor: '#e8f0ff',
    starSpeed: 0.5,
    starDim: 0.25,    // dimmest point of a star's pulse, 0 to 1
    riverSpeed: 0.1,
    glow: 0.8,        // halo around the lights
    lightCell: 9,     // size of each flicker patch, in mask pixels
    fps: 30
  }, options);

  const make = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });

  const mask = new Image();
  mask.onerror = () => console.warn('twinkle: could not load ' + maskSrc);
  mask.onload = start;
  mask.src = maskSrc;

  function start() {
    const w = mask.width, h = mask.height;
    canvas.width = w; canvas.height = h;
    const ctx = canvas.getContext('2d');

    // Pull one channel out of the mask as greyscale. This uses blending only,
    // so it also works when the page is opened straight from disk.
    function channel(color, boost) {
      const one = make(w, h), a = one.getContext('2d');
      a.drawImage(mask, 0, 0);
      a.globalCompositeOperation = 'multiply';
      a.fillStyle = color; a.fillRect(0, 0, w, h);
      a.globalCompositeOperation = 'saturation';
      a.fillStyle = '#000'; a.fillRect(0, 0, w, h);

      const out = make(w, h), b = out.getContext('2d');
      b.fillStyle = '#000'; b.fillRect(0, 0, w, h);
      b.globalCompositeOperation = 'lighter';
      for (let i = 0; i < boost; i++) b.drawImage(one, 0, 0);
      return out;
    }

    // A grid of cells, each flickering at its own speed and phase
    function flicker(cellW, cellH, level) {
      const c = make(Math.ceil(w / cellW), Math.ceil(h / cellH));
      const g = c.getContext('2d');
      const img = g.createImageData(c.width, c.height);
      const n = c.width * c.height;
      const phase = Float32Array.from({ length: n }, () => Math.random() * 6.283);
      const speed = Float32Array.from({ length: n }, () => 0.5 + Math.random() * 2);
      for (let i = 0; i < n; i++) img.data[i * 4 + 3] = 255;
      return {
        canvas: c, cellW, cellH,
        update(t) {
          for (let i = 0; i < n; i++) {
            const v = level(Math.sin(phase[i] + t * speed[i])) * 255;
            img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v;
          }
          g.putImageData(img, 0, 0);
        }
      };
    }

    // Flicker pattern x mask channel x tint
    function layer(source, noise, color, soft) {
      const c = make(w, h), g = c.getContext('2d');
      g.imageSmoothingEnabled = soft;
      g.imageSmoothingQuality = 'high';
      return {
        canvas: c,
        render(t) {
          noise.update(t);
          g.globalCompositeOperation = 'source-over';
          g.drawImage(noise.canvas, 0, 0,
            noise.canvas.width * noise.cellW, noise.canvas.height * noise.cellH);
          g.globalCompositeOperation = 'multiply';
          g.drawImage(source, 0, 0);
          g.fillStyle = color; g.fillRect(0, 0, w, h);
        }
      };
    }

    // Lights pulse gently; river glints are brief, sparse flashes
	  // EDIT
    const lights = layer(channel('#f00', 4),
      flicker(cfg.lightCell, cfg.lightCell, s => Math.pow((s + 1) / 2, 3)), cfg.lightColor, true);
    const river = layer(channel('#00f', 10),
		//EDIT
		//To change their size, edit the 7, 3 (width, height in mask pixels) in this line:
		// 60)), how many to show at once
      flicker(7, 1, s => Math.pow(Math.max(0, s), 20)), cfg.riverColor, true);

    // Stars breathe slowly and never go fully out
	  // EDIT
    const stars = layer(channel('#0f0', 2),
      flicker(12, 12, s => cfg.starDim + (1 - cfg.starDim) * (s + 1) / 2), cfg.starColor, true);

    const small = make(Math.ceil(w / 4), Math.ceil(h / 4));
    const sg = small.getContext('2d');

    let last = 0;
    requestAnimationFrame(function loop(now) {
      requestAnimationFrame(loop);
      if (now - last < 1000 / cfg.fps - 2) return;
      last = now;
      const t = now / 1000;
      lights.render(t * 2 * cfg.lightSpeed);
      river.render(t * 4 * cfg.riverSpeed);
      stars.render(t * 0.9 * cfg.starSpeed);

      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      ctx.drawImage(lights.canvas, 0, 0);
      ctx.globalCompositeOperation = 'lighter';
      ctx.drawImage(river.canvas, 0, 0);
      ctx.drawImage(stars.canvas, 0, 0);
      sg.drawImage(lights.canvas, 0, 0, small.width, small.height);
      ctx.globalAlpha = cfg.glow;
      ctx.drawImage(small, 0, 0, w, h);
      sg.drawImage(stars.canvas, 0, 0, small.width, small.height);
      ctx.drawImage(small, 0, 0, w, h);
    });
  }
}
