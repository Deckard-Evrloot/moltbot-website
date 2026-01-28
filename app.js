/**
 * Moltboard — App Logic
 * Handles loading posts, filtering, and search
 */

const DATA_URL = 'data/posts.json';

let allPosts = [];
let currentFilter = 'all';
let searchQuery = '';

// DOM Elements
const postsGrid = document.getElementById('posts-grid');
const loading = document.getElementById('loading');
const emptyState = document.getElementById('empty-state');
const searchInput = document.getElementById('search');
const filterButtons = document.querySelectorAll('.filter-btn');

// Source icons mapping
const sourceIcons = {
    twitter: '𝕏',
    x: '𝕏',
    reddit: '🔴',
    github: '⬛',
    youtube: '▶️',
    blog: '📝',
    docs: '📚',
    discord: '💬',
    hackernews: '🟠',
    default: '🔗'
};

// Initialize
document.addEventListener('DOMContentLoaded', init);

async function init() {
    setupEventListeners();
    await loadPosts();
}

function setupEventListeners() {
    // Search
    searchInput.addEventListener('input', debounce((e) => {
        searchQuery = e.target.value.toLowerCase().trim();
        renderPosts();
    }, 300));

    // Filters
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            renderPosts();
        });
    });
}

async function loadPosts() {
    try {
        const response = await fetch(DATA_URL);
        if (!response.ok) throw new Error('Failed to load posts');
        allPosts = await response.json();
        
        // Sort by date (newest first)
        allPosts.sort((a, b) => new Date(b.date) - new Date(a.date));
        
        loading.style.display = 'none';
        renderPosts();
    } catch (error) {
        console.error('Error loading posts:', error);
        loading.innerHTML = `<p>Error loading posts. <a href="javascript:location.reload()" style="color: var(--accent-cyan)">Try again</a></p>`;
    }
}

function renderPosts() {
    const filtered = filterPosts();
    
    if (filtered.length === 0) {
        postsGrid.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }
    
    emptyState.style.display = 'none';
    postsGrid.innerHTML = filtered.map(post => createPostCard(post)).join('');
}

function filterPosts() {
    return allPosts.filter(post => {
        // Type filter
        if (currentFilter !== 'all' && post.type !== currentFilter) {
            return false;
        }
        
        // Search filter
        if (searchQuery) {
            const searchable = `${post.title} ${post.excerpt} ${post.source} ${post.tags?.join(' ')}`.toLowerCase();
            if (!searchable.includes(searchQuery)) {
                return false;
            }
        }
        
        return true;
    });
}

function createPostCard(post) {
    const icon = sourceIcons[post.source?.toLowerCase()] || sourceIcons.default;
    const timeAgo = getTimeAgo(post.date);
    const domain = getDomain(post.url);
    
    return `
        <article class="post-card">
            <div class="post-header">
                <div class="post-source">
                    <span class="post-source-icon">${icon}</span>
                    <span>${post.author || post.source}</span>
                    <span>·</span>
                    <span>${timeAgo}</span>
                </div>
                <span class="post-tag ${post.type}">${post.type}</span>
            </div>
            <div class="post-body">
                <h3 class="post-title">
                    <a href="${post.url}" target="_blank" rel="noopener">${escapeHtml(post.title)}</a>
                </h3>
                <p class="post-excerpt">${escapeHtml(post.excerpt)}</p>
            </div>
            <div class="post-footer">
                <div class="post-meta">
                    ${post.upvotes ? `<span class="post-stat">▲ ${post.upvotes}</span>` : ''}
                    ${post.comments ? `<span class="post-stat">💬 ${post.comments}</span>` : ''}
                </div>
                <a href="${post.url}" target="_blank" rel="noopener" class="post-link">${domain} →</a>
            </div>
        </article>
    `;
}

// Utility functions
function getTimeAgo(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const seconds = Math.floor((now - date) / 1000);
    
    const intervals = [
        { label: 'y', seconds: 31536000 },
        { label: 'mo', seconds: 2592000 },
        { label: 'd', seconds: 86400 },
        { label: 'h', seconds: 3600 },
        { label: 'm', seconds: 60 }
    ];
    
    for (const interval of intervals) {
        const count = Math.floor(seconds / interval.seconds);
        if (count >= 1) {
            return `${count}${interval.label} ago`;
        }
    }
    
    return 'just now';
}

function getDomain(url) {
    try {
        const hostname = new URL(url).hostname;
        return hostname.replace('www.', '');
    } catch {
        return url;
    }
}

function escapeHtml(str) {
    if (!str) return '';
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function debounce(fn, delay) {
    let timeoutId;
    return (...args) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => fn(...args), delay);
    };
}
