const fs = require('fs');

// Create test SVG mask definition for presenter silhouette
const maskSvg = `
<svg width="0" height="0">
  <defs>
    <clipPath id="presenterSilhouette" clipPathUnits="objectBoundingBox">
      <!-- Normalized 0..1 coordinates for 1080x1920: Head + Shoulders + Torso -->
      <path d="
        M 0,1 
        L 0,0.68 
        C 0.08,0.66 0.18,0.64 0.28,0.60
        C 0.32,0.56 0.33,0.52 0.33,0.48
        C 0.31,0.42 0.32,0.28 0.40,0.24
        C 0.45,0.22 0.55,0.22 0.60,0.24
        C 0.68,0.28 0.69,0.42 0.67,0.48
        C 0.67,0.52 0.68,0.56 0.72,0.60
        C 0.82,0.64 0.92,0.66 1,0.68
        L 1,1 
        Z
      " />
    </clipPath>
  </defs>
</svg>
`;

fs.writeFileSync('scratch/test_mask.svg', maskSvg.trim());
console.log('Saved test_mask.svg');
