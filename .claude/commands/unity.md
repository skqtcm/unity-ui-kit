Read and follow the instructions in SKILL.md at the root of this repository. That file is your complete reference for generating pages with the Unity UI Kit.

Key rules:
- Use ONLY Unity UI Kit CSS classes — never write custom CSS
- Always use the actual Leidos logo: `<img src="../assets/logo-lqtchs-dark-blue.svg" alt="LQTCHS">` (or white variant for dark headers)
- Include in `<head>` (identical to SKILL.md "Setup"):
  - `<link href="https://fonts.googleapis.com/css2?family=Public+Sans:wght@300;400;600;700&display=swap" rel="stylesheet">`
  - `<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" rel="stylesheet">`
  - `<link href="../unity-ui-kit.css" rel="stylesheet">`
  - `<script src="../unity-ui-kit.js" defer></script>`
- Wrap page content in `<div class="unity-page">`
- Place generated pages in the `templates/` folder
- Use `figma-to-css-map.json` for token lookups when matching Figma designs

$ARGUMENTS
