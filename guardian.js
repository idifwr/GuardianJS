/**
 * GuardianJS v1.0.0
 * An ethical client-side security utility for web developers.
 */

const GuardianJS = (() => {
    'use strict';

    return {
        // 1. Anti-Clickjacking: Prevents the site from being loaded in a hidden iframe
        preventClickjacking: function() {
            if (window.self !== window.top) {
                window.top.location = window.self.location;
                console.warn("[GuardianJS] Clickjacking attempt blocked.");
            }
        },

        // 2. XSS Sanitizer: Cleans user input to prevent malicious script injection
        sanitizeInput: function(str) {
            const temp = document.createElement('div');
            temp.textContent = str;
            return temp.innerHTML;
        },

        // 3. Console Protection: Discourages users from pasting malicious code into the console
        lockConsole: function() {
            const warning = "STOP! This is a browser feature intended for developers. " +
                            "If someone told you to copy-paste something here, it is a SCAM.";
            console.log("%c" + warning, "color: red; font-size: 20px; font-weight: bold;");
        },

        // 4. Secure Storage Wrapper (Example)
        setSecureItem: function(key, value) {
            // In a real app, you'd encrypt this value using crypto-utils.js
            const encoded = btoa(value); // Simple Base64 for demo
            localStorage.setItem(key, encoded);
        }
    };
})();

// Initialize protection automatically
GuardianJS.preventClickjacking();
GuardianJS.lockConsole();