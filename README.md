# GuardianJS 🛡️

GuardianJS is a lightweight, open-source JavaScript library designed to help developers implement basic **ethical security measures** on the client side.

## Features
- **Anti-Clickjacking**: Automatically detects if the site is framed and breaks out.
- **XSS Mitigation**: Provides a simple utility to sanitize strings before rendering them in the DOM.
- **Console Warnings**: Protects non-technical users from Self-XSS social engineering attacks.

## Why this is Ethical
This tool is built to **protect users**, not exploit them. It follows the principles of defensive programming to make the web a safer place.

## Installation
Simply include the script in your header:
`<script src="src/guardian.js"></script>`