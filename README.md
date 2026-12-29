# <h1 align="center">Spinner To Check Morph</h1>

<p align="center">An animated loading indicator that morphs from a spinning ring into a green success disc and drawn check.</p>

<div align="center">

[![HTML5](https://img.shields.io/badge/HTML5-orange?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-blue?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-yellow?logo=javascript&logoColor=222)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

</div>

## Features

- Displays a continuously rotating partial ring while work is in progress.
- Morphs into a green success disc with a drawn check mark.
- Uses a soft cross-blur transition between the loading and success states.
- Automatically returns to the spinning state after the success hold.
- Includes a replay button and reduced-motion behavior.

## Tech Stack

- HTML5
- CSS3
- JavaScript

## Project Setup

1. Open the `Spinner To Check Morph` project folder.
2. Open `index.html` in a modern web browser.
3. Click `Animate` to replay the spinner-to-check sequence.

No build step or package installation is required.

## Integration Guide

Include `style.css` and `script.js`, then preserve the component markup and state attribute:

```html
<link rel="stylesheet" href="style.css">

<span class="pv4t" id="pv4t" data-state="spinning" role="status" aria-label="Loading">
  <span class="pv5d" aria-hidden="true"></span>
  <span class="pv5g" aria-hidden="true"></span>
  <span class="pv5b" aria-hidden="true"></span>
  <span class="pv5a" aria-hidden="true">
    <svg viewBox="0 0 24 24">
      <path class="pv4u" d="M8 12.5L10.8 15.5L16.4 9.5" />
    </svg>
  </span>
</span>

<script src="script.js"></script>
```

Set `data-state="done"` to enter the success state and `data-state="spinning"` to return to loading.

## Customization

- Edit `--pv48` in `style.css` to tune the ring rotation duration.
- Edit `--pv45` to tune the morph and cross-blur timing.
- Edit `--pv5c` to change the success-state hold duration.
- Edit `--pv4v` to change the success disc color.
- Edit `.component-shell` to adjust the standalone stage dimensions and radius.

<div align="center">

<h2 align="center">Author</h2>

<p align="center"><strong>RAHUL DE</strong></p>

<h2 align="center">License</h2>

<p align="center"><a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-yellow.svg" alt="License: MIT"></a></p>

<p align="center"><strong>Created with ❤️ by RAHUL DE</strong></p>

</div>
