/**
 * Tailwind CSS CDN Runtime Theme Configuration
 * Must load synchronously right after the Tailwind CDN script.
 */
tailwind.config = {
    theme: {
        extend: {
            colors: {
                primary: '#ef4444',
                cyan: '#06b6d4',
                bgDark: '#0a0a0a',
                panel: '#121212',
                hudBorder: 'rgba(255, 255, 255, 0.08)'
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                mono: ['JetBrains Mono', 'monospace']
            }
        }
    }
};
