// ========================================
// Sample Data
// ========================================
const postsData = [
    {
        id: 1,
        author: "Mohan Kholiya",
        credentials: "Works at Accenture (2021-present)",
        date: "Oct 15",
        question: "How do I divert my negative thought?",
        answer: "10 incredible visuals that will change your mindset: \n\nNegative thoughts can be overwhelming, but there are proven strategies to redirect your thinking. First, practice mindfulness and become aware of when negative thoughts arise. Second, challenge these thoughts by asking if they're based on facts or assumptions. Third, replace negative self-talk with positive affirmations...",
        image: null,
        upvotes: 3100,
        downvotes: 0,
        comments: 88,
        shares: 12
    },
    {
        id: 2,
        author: "Hrithik's Universe",
        credentials: "Answered by Hrithik Ramraj",
        date: "11mo",
        question: "What makes you feel proud?",
        answer: "India is Changing. This Crowd Did Not Turn Up for a Bollywood Actor. This Crowd is Here to Support A Soldier Who Died Fighting for the Country. \n\nThis powerful image shows thousands of people coming together not for entertainment, but to honor a true hero. It reflects a shift in our society's values, where we're starting to recognize and celebrate real heroes...",
        image: null,
        upvotes: 67900,
        downvotes: 0,
        comments: 306,
        shares: 425
    },
    {
        id: 3,
        author: "Stockism",
        credentials: "Answered by Sarah Meggee",
        date: "Oct 16",
        question: "How can I learn well?",
        answer: "This is Legit. Being greedy in progress is one of the most typical causes of procrastination. If I intend to achieve our goal quickly as possible or climbing a gigantic ladder that becomes more challenging for our brain. \n\nThe key to effective learning is consistency over intensity. Break down large goals into smaller, manageable tasks. Use the Pomodoro technique...",
        image: null,
        upvotes: 2400,
        downvotes: 0,
        comments: 156,
        shares: 89
    },
    {
        id: 4,
        author: "Tech Insights",
        credentials: "Software Engineer at Google",
        date: "Oct 12",
        question: "What are the best practices for writing clean code?",
        answer: "Clean code is not just about making code work, it's about making it readable and maintainable. Here are some key principles: \n\n1. Use meaningful variable names\n2. Write small, focused functions\n3. Comment wisely\n4. Follow consistent formatting\n5. Avoid code duplication\n6. Write unit tests",
        image: null,
        upvotes: 5200,
        downvotes: 0,
        comments: 234,
        shares: 178
    }
];

// ========================================
// State Management
// ========================================
let currentPosts = [...postsData];
let userVotes = {}; // Track user votes: { postId: 'upvote' | 'downvote' | null }

// ========================================
// DOM Elements
// ========================================
const modal = document.getElementById('questionModal');
const openModalBtn = document.getElementById('openModalBtn');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalBackdrop = document.getElementById('modalBackdrop');
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');
const postsFeed = document.getElementById('postsFeed');

// Question input in main section
const questionInput = document.querySelector('.question-input');
const askBtn = document.getElementById('askBtn');

// Modal buttons
const submitQuestionBtn = document.getElementById('submitQuestionBtn');
const cancelQuestionBtn = document.getElementById('cancelQuestionBtn');
const submitPostBtn = document.getElementById('submitPostBtn');
const cancelPostBtn = document.getElementById('cancelPostBtn');

// Textareas
const questionTextarea = document.getElementById('questionTextarea');
const postTextarea = document.getElementById('postTextarea');

// ========================================
// Modal Functions
// ========================================
function openModal() {
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal() {
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
        // Reset textareas
        if (questionTextarea) questionTextarea.value = '';
        if (postTextarea) postTextarea.value = '';
    }
}

// ========================================
// Tab Switching
// ========================================
function switchTab(tabName) {
    // Remove active class from all tabs and contents
    tabBtns.forEach(btn => btn.classList.remove('active'));
    tabContents.forEach(content => content.classList.remove('active'));

    // Add active class to clicked tab and corresponding content
    const clickedTab = Array.from(tabBtns).find(btn => btn.dataset.tab === tabName);
    const targetContent = document.getElementById(tabName);

    if (clickedTab) clickedTab.classList.add('active');
    if (targetContent) targetContent.classList.add('active');
}

// ========================================
// Post Rendering
// ========================================
function renderPosts() {
    if (!postsFeed) return;

    postsFeed.innerHTML = '';

    currentPosts.forEach(post => {
        const postCard = createPostCard(post);
        postsFeed.appendChild(postCard);
    });
}

function createPostCard(post) {
    const card = document.createElement('div');
    card.className = 'post-card';
    card.dataset.postId = post.id;

    const userVote = userVotes[post.id];
    const upvoteClass = userVote === 'upvote' ? 'upvoted' : '';
    const downvoteClass = userVote === 'downvote' ? 'upvoted' : '';

    card.innerHTML = `
        <div class="post-header">
            <div class="avatar">${post.author.charAt(0)}</div>
            <div class="post-author-info">
                <div class="author-row">
                    <span class="author-name">${post.author}</span>
                    <button class="follow-btn">Follow</button>
                </div>
                <div class="author-credentials">${post.credentials}</div>
                <div class="post-date">${post.date}</div>
            </div>
            <button class="post-menu">⋯</button>
        </div>

        <div class="post-question">${post.question}</div>
        <div class="post-answer">${post.answer}</div>
        ${post.image ? `<img src="${post.image}" alt="Post image" class="post-image">` : ''}

        <div class="post-actions">
            <button class="post-action-btn upvote-btn ${upvoteClass}" data-post-id="${post.id}">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z"/>
                </svg>
                <span class="upvote-count">${formatCount(post.upvotes)}</span>
            </button>
            <button class="post-action-btn downvote-btn ${downvoteClass}" data-post-id="${post.id}">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M15 3H6c-.83 0-1.54.5-1.84 1.22l-3.02 7.05c-.09.23-.14.47-.14.73v2c0 1.1.9 2 2 2h6.31l-.95 4.57-.03.32c0 .41.17.79.44 1.06L9.83 23l6.59-6.59c.36-.36.58-.86.58-1.41V5c0-1.1-.9-2-2-2zm4 0v12h4V3h-4z"/>
                </svg>
            </button>
            <button class="post-action-btn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M21.99 4c0-1.1-.89-2-1.99-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4-.01-18zM18 14H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/>
                </svg>
                <span>${post.comments}</span>
            </button>
            <button class="post-action-btn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z"/>
                </svg>
            </button>
        </div>
    `;

    return card;
}

function formatCount(count) {
    if (count >= 1000) {
        return (count / 1000).toFixed(1).replace('.0', '') + 'K';
    }
    return count.toString();
}

// ========================================
// Vote Handling
// ========================================
function handleVote(postId, voteType) {
    const post = currentPosts.find(p => p.id === postId);
    if (!post) return;

    const currentVote = userVotes[postId];

    // Remove previous vote effect
    if (currentVote === 'upvote') {
        post.upvotes--;
    } else if (currentVote === 'downvote') {
        post.downvotes--;
    }

    // Apply new vote
    if (currentVote === voteType) {
        // User clicked same button - remove vote
        userVotes[postId] = null;
    } else {
        // User clicked different button or first vote
        userVotes[postId] = voteType;
        if (voteType === 'upvote') {
            post.upvotes++;
        } else {
            post.downvotes++;
        }
    }

    renderPosts();
}

// ========================================
// Add Question/Post
// ========================================
function addQuestion() {
    const questionText = questionTextarea ? questionTextarea.value.trim() : '';

    if (!questionText) {
        alert('Please enter a question');
        return;
    }

    const newPost = {
        id: Date.now(), // Use timestamp for unique ID
        author: "You",
        credentials: "Just now",
        date: "Just now",
        question: questionText,
        answer: "This is your question. Others will answer soon!",
        image: null,
        upvotes: 0,
        downvotes: 0,
        comments: 0,
        shares: 0
    };

    currentPosts.unshift(newPost);
    renderPosts();
    closeModal();

    // Show success message
    showNotification('Question added successfully!');
}

function addPost() {
    const postText = postTextarea ? postTextarea.value.trim() : '';

    if (!postText) {
        alert('Please enter post content');
        return;
    }

    const newPost = {
        id: Date.now(), // Use timestamp for unique ID
        author: "You",
        credentials: "Just now",
        date: "Just now",
        question: "New Post",
        answer: postText,
        image: null,
        upvotes: 0,
        downvotes: 0,
        comments: 0,
        shares: 0
    };

    currentPosts.unshift(newPost);
    renderPosts();
    closeModal();

    // Show success message
    showNotification('Post created successfully!');
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 70px;
        right: 20px;
        background: #2e69ff;
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        z-index: 3000;
        animation: slideIn 0.3s ease-out;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ========================================
// Navigation - FIXED
// ========================================
function setupNavigation() {
    // Handle logo clicks
    const logo = document.querySelector('.logo');
    if (logo) {
        logo.addEventListener('click', (e) => {
            e.preventDefault();
            // Navigate to home page
            window.location.href = window.location.pathname.includes('notifications') ? 'index.html' : window.location.pathname;
        });
    }

    // Handle all navigation buttons
    const navBtns = document.querySelectorAll('[data-page]');
    navBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const page = btn.dataset.page;

            if (page === 'home') {
                // If we're on notifications page, go to index.html
                // If we're already on home, just reload or do nothing
                if (window.location.pathname.includes('notifications')) {
                    window.location.href = 'index.html';
                } else {
                    window.location.reload();
                }
            } else if (page === 'notifications') {
                window.location.href = 'notifications.html';
            }
        });
    });
}

// ========================================
// Filters (Notifications Page)
// ========================================
function setupFilters() {
    const filterItems = document.querySelectorAll('.filter-item');

    filterItems.forEach(item => {
        item.addEventListener('click', () => {
            filterItems.forEach(f => f.classList.remove('active'));
            item.classList.add('active');

            // Here you would filter notifications based on the selected filter
            console.log('Filter selected:', item.textContent.trim());
        });
    });
}

// ========================================
// Event Listeners
// ========================================
function setupEventListeners() {
    // Modal controls
    if (openModalBtn) {
        openModalBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal();
        });
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }

    if (modalBackdrop) {
        modalBackdrop.addEventListener('click', closeModal);
    }

    // Question input click (also opens modal)
    if (questionInput) {
        questionInput.addEventListener('click', openModal);
    }

    if (askBtn) {
        askBtn.addEventListener('click', openModal);
    }

    // Tab switching
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            switchTab(btn.dataset.tab);
        });
    });

    // Submit buttons
    if (submitQuestionBtn) {
        submitQuestionBtn.addEventListener('click', (e) => {
            e.preventDefault();
            addQuestion();
        });
    }

    if (submitPostBtn) {
        submitPostBtn.addEventListener('click', (e) => {
            e.preventDefault();
            addPost();
        });
    }

    // Cancel buttons
    if (cancelQuestionBtn) {
        cancelQuestionBtn.addEventListener('click', closeModal);
    }

    if (cancelPostBtn) {
        cancelPostBtn.addEventListener('click', closeModal);
    }

    // Post actions (using event delegation)
    if (postsFeed) {
        postsFeed.addEventListener('click', (e) => {
            const upvoteBtn = e.target.closest('.upvote-btn');
            const downvoteBtn = e.target.closest('.downvote-btn');

            if (upvoteBtn) {
                const postId = parseInt(upvoteBtn.dataset.postId);
                handleVote(postId, 'upvote');
            } else if (downvoteBtn) {
                const postId = parseInt(downvoteBtn.dataset.postId);
                handleVote(postId, 'downvote');
            }
        });
    }

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // ESC to close modal
        if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
            closeModal();
        }
    });
}

// ========================================
// Initialize App
// ========================================
function init() {
    console.log('Quora App Initialized');

    // Render posts on home page
    if (postsFeed) {
        renderPosts();
    }

    // Setup all event listeners
    setupEventListeners();

    // Setup navigation
    setupNavigation();

    // Setup filters (for notifications page)
    setupFilters();

    // Add CSS animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }

        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// ========================================
// Run on DOM Load
// ========================================
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}