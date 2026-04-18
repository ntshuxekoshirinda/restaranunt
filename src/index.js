// src/index.js
import "./styles.css";

import { loadHome } from './home.js';
import { loadMenu } from './menu.js';

/**
 * MODULE ENCAPSULATION
 * This function handles the "Tab Switching" logic.
 * It wipes the #content div and runs the imported module functions.
 */
function init() {
    // 1. Initial Load: Populate the home page when the site first opens
    loadHome();

    // 2. Select the Navigation Buttons
    const homeBtn = document.getElementById('home-btn');
    const menuBtn = document.getElementById('menu-btn');
    const contactBtn = document.getElementById('contact-btn');

    // 3. Attach Event Listeners
    homeBtn.addEventListener('click', () => {
        clearContent();
        loadHome();
    });

    menuBtn.addEventListener('click', () => {
        clearContent();
        loadMenu();
    });

    contactBtn.addEventListener('click', () => {
        clearContent();
        loadContact();
    });
}

/**
 * HELPER FUNCTION
 * Clears the existing DOM elements inside the content container.
 * This ensures we have a blank canvas before loading a new tab.
 */
function clearContent() {
    const content = document.getElementById('content');
    content.innerHTML = '';
}

/**
 * CONTACT MODULE (Inline example)
 * Usually, you'd move this to src/contact.js once it gets complex.
 */
function loadContact() {
    const content = document.getElementById('content');
    
    const headline = document.createElement('h1');
    headline.textContent = "Visit the Odin";
    
    const info = document.createElement('div');
    info.className = 'contact-info';
    info.innerHTML = `
        <p>https://github.com/ntshuxekoshirinda</p>
        <p>Reservations: +27 000 0000</p>
        <p>Email: </p>
    `;
    
    content.appendChild(headline);
    content.appendChild(info);
}

// Start the application
init();

console.log("Odin Restaurant is active.");