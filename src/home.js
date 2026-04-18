export function loadHome() {
    const content = document.getElementById('content');
    content.innerHTML = `
        <div class="hero-image"></div>
        <h1>DIVINE DINING</h1>
        <p style="max-width: 600px; margin: 0 auto; color: var(--text-muted);">
            Saint is more than a restaurant; it’s a sanctuary of flavor. 
            Located in the heart of the city, we blend modern culinary 
            artistry with timeless luxury.
        </p>
    `;
}