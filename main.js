const spawnBtn = document.getElementById("spawnBlockBtn");
const clearBtn = document.getElementById("clearBlocksBtn");
const blockArea = document.getElementById("block-area");

let selectedBlock = null; // Block selected for mixing

// Helper functions
function hexToRgb(hex) {
  const bigint = parseInt(hex.slice(1), 16);
  return [(bigint >> 16) & 255, (bigint >> 8) & 255, bigint & 255];
}

function rgbToHex(r, g, b) {
  return (
    "#" +
    ((1 << 24) + (Math.round(r) << 16) + (Math.round(g) << 8) + Math.round(b))
      .toString(16)
      .slice(1)
  );
}

// Mix two colors
function mixColors(color1, color2) {
  const [r1, g1, b1] = hexToRgb(color1);
  const [r2, g2, b2] = hexToRgb(color2);
  return rgbToHex((r1 + r2) / 2, (g1 + g2) / 2, (b1 + b2) / 2);
}

// Spawn a new block
function spawnBlock() {
  const block = document.createElement("div");
  block.className = "block";

  // Expanded color palette
  const colors = [
    "#00ff88", // green
    "#6aff6a", // lime
    "#a8e6ff", // cyan
    "#ff6a6a", // red
    "#ffff6a", // yellow
    "#ff69b4", // pink
    "#9400d3", // violet
    "#800080", // purple
    "#ffa500", // orange
    "#8b4513", // brown
    "#ffffff", // white
    "#800000", // maroon
  ];

  block.style.backgroundColor =
    colors[Math.floor(Math.random() * colors.length)];

  // Click-to-mix logic
  block.addEventListener("click", () => {
    if (!selectedBlock) {
      // Select first block
      selectedBlock = block;
      block.style.outline = "3px solid #ffffff";
    } else if (selectedBlock === block) {
      // Deselect
      selectedBlock.style.outline = "none";
      selectedBlock = null;
    } else {
      // Mix colors
      const color1 = getComputedStyle(selectedBlock).backgroundColor;
      const color2 = getComputedStyle(block).backgroundColor;

      const rgb1 = color1.match(/\d+/g).map(Number);
      const rgb2 = color2.match(/\d+/g).map(Number);

      const mixedColor = rgbToHex(
        (rgb1[0] + rgb2[0]) / 2,
        (rgb1[1] + rgb2[1]) / 2,
        (rgb1[2] + rgb2[2]) / 2,
      );

      block.style.backgroundColor = mixedColor;
      selectedBlock.style.backgroundColor = mixedColor;
      selectedBlock.style.outline = "none";
      selectedBlock = null;
    }
  });

  blockArea.appendChild(block);
}

// Button events
spawnBtn.addEventListener("click", spawnBlock);
clearBtn.addEventListener("click", () => {
  blockArea.innerHTML = "";
  selectedBlock = null;
});
