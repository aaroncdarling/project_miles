// ==UserScript==
// @name         Project MILES Test
// @namespace    project-miles
// @version      0.1
// @description  MILES visual integration test
// @match        https://chatgpt.com/*
// @grant        none
// @run-at       document-end
// ==/UserScript==

(function () {
    const miles = document.createElement("div");

    miles.style.cssText = `
        position: fixed;
        top: 90px;
        right: 15px;
        width: 110px;
        padding: 15px;
        background: #101e35;
        border: 2px solid #38bdf8;
        border-radius: 20px;
        color: white;
        text-align: center;
        z-index: 2147483647;
        pointer-events: none;
        box-shadow: 0 0 20px #38bdf8;
    `;

    miles.innerHTML = `
        <div style="font-size:48px;">🤖</div>
        <div style="font-weight:bold;">MILES</div>
        <div style="font-size:10px;color:#38bdf8;">
            VISUAL TEST
        </div>
    `;

    document.body.appendChild(miles);
})();
