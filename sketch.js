let mic, fft;
let smoothBass = 0;

function setup() {
  createCanvas(windowWidth, windowHeight);
  mic = new p5.AudioIn();
  mic.start();
  
  fft = new p5.FFT(0.90, 256); // 0.95 smoothing, 256 bins for sharper peaks
  fft.setInput(mic);
}

function draw() {
  background(0); // Pure black background
  
  let spectrum = fft.analyze();
  
  // Center the drawing
  translate(width / 2, height / 2);

  drawMirroredSpectrum(spectrum, 1);  // Upper half
  drawMirroredSpectrum(spectrum, -1); // Lower half (Mirrored)
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

function drawMirroredSpectrum(data, direction) {
  noFill();
  strokeWeight(2);

  // Loop through the frequency data
  beginShape();
  for (let i = 0; i < data.length; i++) {
    // Map index to X-axis (center to edges)
    let x = map(i, 0, data.length, 0, width / 2);
    
    // Map frequency intensity to Y-axis height
    let h = map(data[i], 0, 255, 0, 250) * direction;

    // Dynamic Color - Greenish for top, Purplish for bottom
    if(direction > 0) stroke(100, 255, 100, 200); 
    else stroke(150, 100, 255, 200);

    // Draw Right Side
    vertex(x, -h); 
  }
  endShape();

  beginShape();
  for (let i = 0; i < data.length; i++) {
    let x = map(i, 0, data.length, 0, -width / 2);
    let h = map(data[i], 0, 255, 0, 250) * direction;
    
    vertex(x, -h); // Draw Left Side
  }
  endShape();
}

function mousePressed() {
  userStartAudio();
}