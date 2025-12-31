// Load YouTube IFrame Player API code asynchronously
var tag = document.createElement('script');
tag.src = "https://www.youtube.com/iframe_api";
var firstScriptTag = document.getElementsByTagName('script')[0];
firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

var player;
function onYouTubeIframeAPIReady() {
    player = new YT.Player('youtube-player', {
        height: '0',
        width: '0',
        videoId: 'QwVjTlTdIDQ', // Billy Joel - Piano Man
        playerVars: {
            'autoplay': 1,
            'controls': 0,
            'loop': 1,
            'playlist': 'QwVjTlTdIDQ',
            'modestbranding': 1,
            'playsinline': 1
        },
        events: {
            'onReady': onPlayerReady,
            'onStateChange': onPlayerStateChange
        }
    });
}

const playPauseBtn = document.getElementById('play-pause-btn');
const playIcon = document.getElementById('play-icon');
const pauseIcon = document.getElementById('pause-icon');
const volSlider = document.getElementById('volume-slider');

function onPlayerReady(event) {
    // AGGRESSIVE AUTOPLAY STRATEGY
    // 1. Try to play unmuted
    event.target.setVolume(50);
    var playPromise = event.target.playVideo();

    if (playPromise !== undefined) {
        playPromise.then(_ => {
            // Autoplay started!
            console.log("Autoplay started unmuted");
        })
            .catch(error => {
                // Auto-play was prevented.
                // 2. Fallback: Mute and play (Muted autoplay usually allowed)
                console.log("Unmuted autoplay blocked. Trying muted.");
                event.target.mute();
                event.target.playVideo();
            });
    }
}

function onPlayerStateChange(event) {
    if (event.data == YT.PlayerState.PLAYING) {
        isPlaying = true;
        playIcon.style.display = 'none';
        pauseIcon.style.display = 'inline';
        playPauseBtn.classList.add('playing');
    } else {
        isPlaying = false;
        playIcon.style.display = 'inline';
        pauseIcon.style.display = 'none';
        playPauseBtn.classList.remove('playing');
    }
}

// Custom Controls
let isPlaying = false;

playPauseBtn.addEventListener('click', () => {
    if (player) {
        if (isPlaying) {
            player.pauseVideo();
        } else {
            // Ensure we unmute if the user manually clicks play
            if (player.isMuted()) {
                player.unMute();
            }
            player.playVideo();
        }
    }
});


// Auto-scroll logic feature (Starts immediately now)
setTimeout(() => {
    const heroText = document.querySelector('.hero-text');
    if (heroText) {
        heroText.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });

        // Optional: Highlight the text to show "here I am"
        heroText.style.transition = 'text-shadow 0.5s';
        heroText.style.textShadow = '0 0 20px var(--accent-color)';
        setTimeout(() => {
            heroText.style.textShadow = 'none';
        }, 1000);
    }
}, 5000); // 5 seconds delay

// Standard Animations
document.addEventListener('DOMContentLoaded', () => {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const elementsToAnimate = document.querySelectorAll('.card, .section h2, .skill-tag, .music-player');
    elementsToAnimate.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });

    const style = document.createElement('style');
    style.innerHTML = `
        .visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);

    // Smooth scroll for anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Volume Control
    if (volSlider) {
        volSlider.addEventListener('input', (e) => {
            if (player) {
                player.setVolume(e.target.value);
            }
        });
    }

    // Global Click to Start Audio (Ultimate Backup)
    document.body.addEventListener('click', () => {
        if (player && !isPlaying) {
            if (player.isMuted()) player.unMute();
            player.playVideo();
        }
    }, { once: true });
});
