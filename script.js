// Topic Navigation
const topicButtons = document.querySelectorAll('.topic-btn');
const topicSections = document.querySelectorAll('.topic-section');

topicButtons.forEach(button => {
    button.addEventListener('click', () => {
        const topic = button.dataset.topic;
        
        // Update active button
        topicButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        // Show corresponding section
        topicSections.forEach(section => {
            section.classList.remove('active');
            if (section.id === topic) {
                section.classList.add('active');
            }
        });
        
        // Scroll to top smoothly
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});

// Platform Cards - Navigate to specific platform info when clicked
const platformCards = document.querySelectorAll('.platform-card');

platformCards.forEach(card => {
    card.addEventListener('click', (e) => {
        if (e.target.classList.contains('learn-more')) {
            return; // Let the button handle its own click
        }
        
        const platform = card.dataset.platform;
        
        // Scroll to relevant sections for this platform
        // For now, we'll just show a visual feedback
        card.style.transform = 'scale(0.98)';
        setTimeout(() => {
            card.style.transform = '';
        }, 200);
    });
});

// Learn More buttons
const learnMoreButtons = document.querySelectorAll('.learn-more');

learnMoreButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.stopPropagation();
        const platform = button.dataset.platform;
        
        // Switch to Ad Placement section
        const placementButton = document.querySelector('[data-topic="placement"]');
        placementButton.click();
        
        // Highlight relevant content
        setTimeout(() => {
            const detailCards = document.querySelectorAll('.detail-card');
            detailCards.forEach(card => {
                const title = card.querySelector('h3').textContent.toLowerCase();
                if (title.includes(platform)) {
                    card.style.border = '2px solid #2563eb';
                    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    
                    setTimeout(() => {
                        card.style.border = '';
                    }, 3000);
                }
            });
        }, 400);
    });
});

// Compare Section - Platform Selection
const compareCheckboxes = document.querySelectorAll('.compare-selector input[type="checkbox"]');
const compareCols = document.querySelectorAll('.compare-col');

compareCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', () => {
        const platform = checkbox.value;
        const isChecked = checkbox.checked;
        
        // Update column visibility
        compareCols.forEach(col => {
            if (col.classList.contains(platform)) {
                if (isChecked) {
                    col.classList.add('active');
                } else {
                    col.classList.remove('active');
                }
            }
        });
        
        // Update grid columns based on active platforms
        updateCompareGrid();
    });
});

function updateCompareGrid() {
    const activeCount = document.querySelectorAll('.compare-selector input:checked').length;
    const compareRows = document.querySelectorAll('.compare-row');
    
    compareRows.forEach(row => {
        // Adjust grid template based on number of active columns
        row.style.gridTemplateColumns = `180px repeat(${activeCount}, 1fr)`;
    });
}

// Initialize compare grid
updateCompareGrid();

// Smooth scrolling for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add hover effects to table rows
const tableRows = document.querySelectorAll('.table-row');
tableRows.forEach(row => {
    row.addEventListener('mouseenter', () => {
        row.style.backgroundColor = '#f3f4f6';
    });
    
    row.addEventListener('mouseleave', () => {
        row.style.backgroundColor = '';
    });
});

// Keyboard navigation for accessibility
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const activeButton = document.querySelector('.topic-btn.active');
        const allButtons = Array.from(topicButtons);
        const currentIndex = allButtons.indexOf(activeButton);
        
        let nextIndex;
        if (e.key === 'ArrowRight') {
            nextIndex = (currentIndex + 1) % allButtons.length;
        } else {
            nextIndex = (currentIndex - 1 + allButtons.length) % allButtons.length;
        }
        
        allButtons[nextIndex].click();
    }
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s';
        document.body.style.opacity = '1';
    }, 100);
});

// Print functionality - improve print layout
window.addEventListener('beforeprint', () => {
    // Show all sections for printing
    topicSections.forEach(section => {
        section.style.display = 'block';
    });
});

window.addEventListener('afterprint', () => {
    // Restore normal display
    topicSections.forEach(section => {
        if (!section.classList.contains('active')) {
            section.style.display = 'none';
        }
    });
});

// Search functionality (basic)
let searchTimeout;
function searchContent(query) {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
        if (!query) return;
        
        query = query.toLowerCase();
        const allText = document.querySelectorAll('p, li, h3, h4');
        
        allText.forEach(element => {
            const text = element.textContent.toLowerCase();
            if (text.includes(query)) {
                element.style.backgroundColor = '#fef3c7';
                setTimeout(() => {
                    element.style.backgroundColor = '';
                }, 3000);
            }
        });
    }, 500);
}

// Add keyboard shortcut for quick navigation
document.addEventListener('keydown', (e) => {
    // Press 'C' to go to compare view
    if (e.key === 'c' && !e.ctrlKey && !e.metaKey) {
        const target = e.target;
        if (target.tagName !== 'INPUT' && target.tagName !== 'TEXTAREA') {
            document.querySelector('[data-topic="compare"]').click();
        }
    }
    
    // Press 'O' to go to overview
    if (e.key === 'o' && !e.ctrlKey && !e.metaKey) {
        const target = e.target;
        if (target.tagName !== 'INPUT' && target.tagName !== 'TEXTAREA') {
            document.querySelector('[data-topic="overview"]').click();
        }
    }
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe cards for animation
document.querySelectorAll('.platform-card, .detail-card, .format-platform, .frequency-card, .ux-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s, transform 0.5s';
    observer.observe(card);
});

console.log('🎙️ Podcast Video Ad Competitor Audit loaded successfully!');
console.log('💡 Tip: Press "C" for Compare view, "O" for Overview');
console.log('⌨️  Use Arrow keys to navigate between sections');

