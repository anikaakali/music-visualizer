let mic, fft;

function setup() {
  createCanvas(windowWidth, windowHeight);
  // Create audio input
  mic = new p5.AudioIn();
  mic.start();
  
  // Create FFT analyzer
  fft = new p5.FFT();
  fft.setInput(mic);
}

function draw() {
  background(10, 10, 20); // Dark navy background
  
  let spectrum = fft.analyze();
  
  // 1. Get Energy from specific bands
  let bass = fft.getEnergy("bass");
  let treble = fft.getEnergy("treble");
  let mid = fft.getEnergy("mid");

  // 2. Draw a pulsing circle based on Bass
  let radius = map(bass, 0, 255, 50, 400);
  fill(bass, 100, 255, 150); // Color reacts to bass intensity
  noStroke();
  ellipse(width / 2, height / 2, radius);

  // 3. Draw the frequency spectrum (the "teeth")
  stroke(255);
  noFill();
  beginShape();
  for (let i = 0; i < spectrum.length; i++) {
    let x = map(i, 0, spectrum.length, 0, width);
    let h = -height + map(spectrum[i], 0, 255, height, 0);
    vertex(x, height + h);
  }
  endShape();
}

// Browser requires a user gesture to enable mic
function mousePressed() {
  userStartAudio();
}