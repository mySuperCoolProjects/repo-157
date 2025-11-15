"use strict";

window.addEventListener("load",function() {

  const step = 10;
  const side = 9;
  const nbDiffByStep = 1000; // number of exchanges by time tick

  let canv, ctx;   // canvas and context
  let maxx, maxy;  // canvas sizes (in pixels)

  let grid;  // arrays of cells

  let xDisp,yDisp;  // pre-computed positions of cells on display
  let nbx, nby;     // grid size (in elements, not pixels)

// for animation
  let animState;


// shortcuts for Math.…

  const mrandom = Math.random;
  const mfloor = Math.floor;
  const mround = Math.round;
  const mceil = Math.ceil;
  const mabs = Math.abs;
  const mmin = Math.min;
  const mmax = Math.max;

  const mPI = Math.PI;
  const mPIS2 = Math.PI / 2;
  const m2PI = Math.PI * 2;
  const msin = Math.sin;
  const mcos = Math.cos;
  const matan2 = Math.atan2;

  const mhypot = Math.hypot;
  const msqrt = Math.sqrt;

  const rac3   = msqrt(3);
  const rac3s2 = rac3 / 2;
  const mPIS3 = Math.PI / 3;

//-----------------------------------------------------------------------------
// miscellaneous functions
//-----------------------------------------------------------------------------

  function alea (min, max) {
// random number [min..max[ . If no max is provided, [0..min[

    if (typeof max == 'undefined') return min * mrandom();
    return min + (max - min) * mrandom();
  }

// - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

  function intAlea (min, max) {
// random integer number [min..max[ . If no max is provided, [0..min[

    if (typeof max == 'undefined') {
      max = min; min = 0;
    }
    return mfloor(min + (max - min) * mrandom());
  } // intAlea

//-----------------------------------------------------------------------------
function drawCell (kx, ky) {

  ctx.fillStyle = grid[ky][kx];
  ctx.fillRect(xDisp[kx], yDisp[ky], side, side);
}


//-----------------------------------------------------------------------------

function xchg() {

  let dir, x ,y;

// take random cell
  let kx = intAlea(nbx);
  let ky = intAlea(nby);
// choose existing neighbour
  do {
    dir = intAlea(4);
    x = kx + [1, 0, -1, 0][dir];
    y = ky + [0, 1, 0, -1][dir];
  } while (x < 0 || x >= nbx || y < 0 || y >= nby);

// exchange cell and neighbour
  [grid[ky][kx], grid[y][x]] = [grid[y][x], grid[ky][kx]];

// draw two cells
  drawCell(kx,ky);
  drawCell(x,y);

} // xchg

//-----------------------------------------------------------------------------

function createGrid() {

  let hue;

  grid = [];
  for (let ky = 0; ky < nby; ++ky) {
    grid [ky] = [];
    for (let kx = 0; kx < nbx; ++kx) {
      hue = mfloor(300 * kx / nbx);
      grid[ky][kx] = `hsl(${hue},100%,50%)`;
      drawCell(kx, ky);
    } // for kx
  } // for ky
} // createGrid

//-----------------------------------------------------------------------------
// returns false if nothing can be done, true if drawing done

function startOver() {

  let hue, offs;

// canvas dimensions

  maxx = window.innerWidth;
  maxy = window.innerHeight;

  canv.style.left = ((window.innerWidth ) - maxx) / 2 + 'px';
  canv.style.top = ((window.innerHeight ) - maxy) / 2 + 'px';

  ctx.canvas.width = maxx;
  ctx.canvas.height = maxy;
  ctx.imageSmoothingEnabled = false;

  nbx = mceil(maxx / step);
  nby = mceil(maxy / step);

  if (nbx < 10 || nby < 10) return false; // not interesting

// calculate positions of columns / rows
  xDisp = [];
  offs = (maxx - nbx * step) / 2 ;
  for (let kx = 0; kx < nbx; ++kx) xDisp[kx] = offs + kx * step;

  yDisp = [];
  offs = (maxy - nby * step) / 2 ;
  for (let ky = 0; ky < nby; ++ky) yDisp[ky] = offs + ky * step;

  createGrid();


  return true; // ok

} // startOver

// - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

function clickCanvas(event) {
  if (event.target.tagName == 'CANVAS') {
    animState = 0;
  }

} //  clickCanvas

// - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

function resize(event) {
  animState = 0;
}

// - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

function animate(tStamp) {

  let click;
  switch(animState) {
    case 0 :
      if (startOver()) ++animState;
      break;
    case 1 :
      for (let k = 0; k < nbDiffByStep; ++k) xchg();
  } // switch
  window.requestAnimationFrame(animate);

} // animate
//------------------------------------------------------------------------
//------------------------------------------------------------------------
// beginning of execution

  {
    canv = document.createElement('canvas');
    canv.style.position="absolute";
    document.body.appendChild(canv);
    ctx = canv.getContext('2d');
  } // canvas creation

  window.addEventListener('click',clickCanvas);
  window.addEventListener('resize',resize);
  animState = 0; // to startOver
  animate();

}); // window load listener
