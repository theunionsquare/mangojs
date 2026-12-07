/**
 * MangoJS API Reference - JavaScript Renderer
 *
 * This script loads version-specific JSON data and renders the API reference
 * documentation. Compatible with TypeDoc JSON output format for future
 * auto-generation.
 */

// ============================================
// Configuration
// ============================================

const CONFIG = {
    dataPath: './data/',
    defaultVersion: 'v1.0.0',
    categories: [
        { id: 'decorators', label: 'Decorators', icon: '@' },
        { id: 'classes', label: 'Classes', icon: 'C' },
        { id: 'interfaces', label: 'Interfaces', icon: 'I' },
        { id: 'functions', label: 'Functions', icon: 'F' },
        { id: 'types', label: 'Types', icon: 'T' },
        { id: 'errors', label: 'Errors', icon: 'E' }
    ]
};

// ============================================
// State Management
// ============================================

let state = {
    currentVersion: null,
    data: null,
    selectedItem: null,
    searchQuery: ''
};

// ============================================
// DOM Elements
// ============================================

const elements = {
    versionSelect: document.getElementById('version-select'),
    searchInput: document.getElementById('api-search'),
    sidebarNav: document.getElementById('sidebar-nav'),
    welcomeSection: document.getElementById('welcome-section'),
    itemDetail: document.getElementById('item-detail'),
    quickLinks: document.getElementById('quick-links'),
    mainContent: document.getElementById('main-content'),
    mobileMenuBtn: document.querySelector('.mobile-menu-btn'),
    sidebar: document.getElementById('sidebar'),
    sidebarOverlay: document.getElementById('sidebar-overlay')
};

// ============================================
// Data Loading
// ============================================

/**
 * Fetch available versions from versions.json
 */
async function loadVersions() {
    try {
        const response = await fetch(`${CONFIG.dataPath}versions.json`);
        if (!response.ok) throw new Error('Failed to load versions');
        const versions = await response.json();
        populateVersionSelector(versions);
        return versions;
    } catch (error) {
        console.error('Error loading versions:', error);
        // Fallback to default version
        populateVersionSelector([{ version: CONFIG.defaultVersion, label: CONFIG.defaultVersion }]);
        return [{ version: CONFIG.defaultVersion, label: CONFIG.defaultVersion }];
    }
}

/**
 * Load documentation data for a specific version
 */
async function loadVersionData(version) {
    try {
        const response = await fetch(`${CONFIG.dataPath}${version}.json`);
        if (!response.ok) throw new Error(`Failed to load data for ${version}`);
        const data = await response.json();
        state.data = data;
        state.currentVersion = version;
        return data;
    } catch (error) {
        console.error(`Error loading version ${version}:`, error);
        showError(`Failed to load documentation for version ${version}`);
        return null;
    }
}

// ============================================
// UI Population
// ============================================

/**
 * Populate version selector dropdown
 */
function populateVersionSelector(versions) {
    elements.versionSelect.innerHTML = versions
        .map(v => `<option value="${v.version}" ${v.latest ? 'selected' : ''}>${v.label}${v.latest ? ' (latest)' : ''}</option>`)
        .join('');
}

/**
 * Populate sidebar navigation from loaded data
 */
function populateSidebar(data) {
    if (!data || !data.categories) {
        elements.sidebarNav.innerHTML = '<p class="no-data">No documentation available</p>';
        return;
    }

    let html = '';

    CONFIG.categories.forEach(category => {
        const items = data.categories[category.id];
        if (!items || items.length === 0) return;

        const filteredItems = filterItems(items, state.searchQuery);
        if (filteredItems.length === 0 && state.searchQuery) return;

        html += `
            <div class="nav-section">
                <h3 class="nav-section-title">
                    <span class="category-icon">${category.icon}</span>
                    ${category.label}
                    <span class="item-count">${filteredItems.length}</span>
                </h3>
                <ul class="nav-list">
                    ${filteredItems.map(item => `
                        <li>
                            <a href="#${category.id}/${item.name}"
                               class="nav-link ${state.selectedItem === `${category.id}/${item.name}` ? 'active' : ''}"
                               data-category="${category.id}"
                               data-name="${item.name}">
                                ${item.name}
                                ${item.deprecated ? '<span class="deprecated-badge">deprecated</span>' : ''}
                            </a>
                        </li>
                    `).join('')}
                </ul>
            </div>
        `;
    });

    elements.sidebarNav.innerHTML = html || '<p class="no-results">No results found</p>';

    // Add click handlers
    elements.sidebarNav.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', handleNavClick);
    });
}

/**
 * Populate quick links on welcome page
 */
function populateQuickLinks(data) {
    if (!data || !data.categories) return;

    let html = '';
    CONFIG.categories.forEach(category => {
        const items = data.categories[category.id];
        if (!items || items.length === 0) return;

        html += `
            <div class="quick-link-group">
                <h4><span class="category-icon">${category.icon}</span> ${category.label}</h4>
                <div class="quick-link-items">
                    ${items.slice(0, 5).map(item => `
                        <a href="#${category.id}/${item.name}" class="quick-link-item">${item.name}</a>
                    `).join('')}
                    ${items.length > 5 ? `<a href="#" class="quick-link-more" data-category="${category.id}">+${items.length - 5} more</a>` : ''}
                </div>
            </div>
        `;
    });

    elements.quickLinks.innerHTML = html;

    // Add click handlers
    elements.quickLinks.querySelectorAll('.quick-link-item').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const hash = link.getAttribute('href').substring(1);
            navigateToItem(hash);
        });
    });
}

// ============================================
// Item Detail Rendering
// ============================================

/**
 * Render detailed view for a selected item
 */
function renderItemDetail(category, itemName) {
    const items = state.data?.categories?.[category];
    if (!items) return showError('Category not found');

    const item = items.find(i => i.name === itemName);
    if (!item) return showError('Item not found');

    state.selectedItem = `${category}/${itemName}`;

    elements.welcomeSection.style.display = 'none';
    elements.itemDetail.style.display = 'block';

    const categoryConfig = CONFIG.categories.find(c => c.id === category);

    elements.itemDetail.innerHTML = `
        <div class="item-header">
            <div class="item-breadcrumb">
                <a href="#" class="breadcrumb-home">API Reference</a>
                <span class="breadcrumb-separator">/</span>
                <span class="breadcrumb-category">${categoryConfig?.label || category}</span>
                <span class="breadcrumb-separator">/</span>
                <span class="breadcrumb-current">${item.name}</span>
            </div>
            <div class="item-title-row">
                <span class="item-kind-badge ${category}">${categoryConfig?.icon || '?'}</span>
                <h1 class="item-name">${item.name}</h1>
                ${item.deprecated ? '<span class="deprecated-tag">Deprecated</span>' : ''}
            </div>
            ${item.since ? `<div class="item-meta"><span class="since-badge">Since v${item.since}</span></div>` : ''}
        </div>

        ${item.deprecated ? `
            <div class="deprecation-notice">
                <strong>Deprecated:</strong> ${item.deprecationMessage || 'This item is deprecated and may be removed in future versions.'}
            </div>
        ` : ''}

        <div class="item-signature">
            <pre><code>${escapeHtml(item.signature || item.name)}</code></pre>
        </div>

        <div class="item-description">
            <p>${item.description || 'No description available.'}</p>
        </div>

        ${renderParameters(item.parameters)}
        ${renderReturns(item.returns)}
        ${renderExample(item.example)}
        ${renderSource(item.source)}
        ${renderSeeAlso(item.seeAlso)}
        ${renderTags(item.tags)}
    `;

    // Add breadcrumb home click handler
    elements.itemDetail.querySelector('.breadcrumb-home').addEventListener('click', (e) => {
        e.preventDefault();
        showWelcome();
    });

    // Update sidebar active state
    updateSidebarActive();

    // Close mobile sidebar
    closeMobileSidebar();
}

/**
 * Render parameters table
 */
function renderParameters(parameters) {
    if (!parameters || parameters.length === 0) return '';

    return `
        <div class="item-section">
            <h2>Parameters</h2>
            <div class="params-table-wrapper">
                <table class="params-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Type</th>
                            <th>Required</th>
                            <th>Description</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${parameters.map(param => `
                            <tr>
                                <td><code>${param.name}</code></td>
                                <td><code class="type">${escapeHtml(param.type)}</code></td>
                                <td>${param.required ? '<span class="required-badge">Required</span>' : '<span class="optional-badge">Optional</span>'}</td>
                                <td>${param.description || '-'}${param.default ? ` <span class="default-value">Default: <code>${param.default}</code></span>` : ''}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

/**
 * Render returns section
 */
function renderReturns(returns) {
    if (!returns) return '';

    return `
        <div class="item-section">
            <h2>Returns</h2>
            <div class="returns-info">
                <code class="type">${escapeHtml(returns.type)}</code>
                ${returns.description ? `<p>${returns.description}</p>` : ''}
            </div>
        </div>
    `;
}

/**
 * Render example code block
 */
function renderExample(example) {
    if (!example) return '';

    return `
        <div class="item-section">
            <h2>Example</h2>
            <div class="code-block">
                <div class="code-header">
                    <span class="code-lang">typescript</span>
                    <button class="copy-btn" onclick="copyCode(this)">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                        </svg>
                        Copy
                    </button>
                </div>
                <pre><code>${escapeHtml(example)}</code></pre>
            </div>
        </div>
    `;
}

/**
 * Render source file info
 */
function renderSource(source) {
    if (!source) return '';

    return `
        <div class="item-section">
            <h2>Source</h2>
            <p class="source-info">
                <code>${source.file}</code>${source.line ? `:${source.line}` : ''}
            </p>
        </div>
    `;
}

/**
 * Render see also links
 */
function renderSeeAlso(seeAlso) {
    if (!seeAlso || seeAlso.length === 0) return '';

    return `
        <div class="item-section">
            <h2>See Also</h2>
            <ul class="see-also-list">
                ${seeAlso.map(item => `
                    <li><a href="#${item.category}/${item.name}">${item.name}</a></li>
                `).join('')}
            </ul>
        </div>
    `;
}

/**
 * Render tags
 */
function renderTags(tags) {
    if (!tags || tags.length === 0) return '';

    return `
        <div class="item-section">
            <h2>Tags</h2>
            <div class="tags-list">
                ${tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
            </div>
        </div>
    `;
}

// ============================================
// Navigation & Event Handlers
// ============================================

/**
 * Handle navigation link click
 */
function handleNavClick(e) {
    e.preventDefault();
    const category = e.target.dataset.category;
    const name = e.target.dataset.name;
    navigateToItem(`${category}/${name}`);
}

/**
 * Navigate to a specific item
 */
function navigateToItem(hash) {
    const [category, name] = hash.split('/');
    if (category && name) {
        window.location.hash = hash;
        renderItemDetail(category, name);
    }
}

/**
 * Show welcome/home view
 */
function showWelcome() {
    state.selectedItem = null;
    window.location.hash = '';
    elements.welcomeSection.style.display = 'block';
    elements.itemDetail.style.display = 'none';
    updateSidebarActive();
}

/**
 * Update sidebar active state
 */
function updateSidebarActive() {
    elements.sidebarNav.querySelectorAll('.nav-link').forEach(link => {
        const itemPath = `${link.dataset.category}/${link.dataset.name}`;
        link.classList.toggle('active', itemPath === state.selectedItem);
    });
}

/**
 * Handle hash change (browser back/forward)
 */
function handleHashChange() {
    const hash = window.location.hash.substring(1);
    if (hash) {
        const [category, name] = hash.split('/');
        if (category && name) {
            renderItemDetail(category, name);
        }
    } else {
        showWelcome();
    }
}

/**
 * Handle version change
 */
async function handleVersionChange(e) {
    const version = e.target.value;
    await loadVersionData(version);
    populateSidebar(state.data);
    populateQuickLinks(state.data);

    // Re-render current item if one is selected
    if (state.selectedItem) {
        const [category, name] = state.selectedItem.split('/');
        renderItemDetail(category, name);
    }
}

/**
 * Handle search input
 */
function handleSearch(e) {
    state.searchQuery = e.target.value.toLowerCase().trim();
    populateSidebar(state.data);
}

/**
 * Filter items based on search query
 */
function filterItems(items, query) {
    if (!query) return items;
    return items.filter(item =>
        item.name.toLowerCase().includes(query) ||
        (item.description && item.description.toLowerCase().includes(query)) ||
        (item.tags && item.tags.some(tag => tag.toLowerCase().includes(query)))
    );
}

// ============================================
// Mobile Sidebar
// ============================================

function toggleMobileSidebar() {
    elements.sidebar.classList.toggle('active');
    elements.sidebarOverlay.classList.toggle('active');
}

function closeMobileSidebar() {
    elements.sidebar.classList.remove('active');
    elements.sidebarOverlay.classList.remove('active');
}

// ============================================
// Utility Functions
// ============================================

/**
 * Escape HTML entities
 */
function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

/**
 * Copy code to clipboard
 */
window.copyCode = function(button) {
    const codeBlock = button.closest('.code-block');
    const code = codeBlock.querySelector('code').textContent;

    navigator.clipboard.writeText(code).then(() => {
        button.classList.add('copied');
        button.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="20 6 9 17 4 12"/>
            </svg>
            Copied!
        `;

        setTimeout(() => {
            button.classList.remove('copied');
            button.innerHTML = `
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                </svg>
                Copy
            `;
        }, 2000);
    });
};

/**
 * Show error message
 */
function showError(message) {
    elements.itemDetail.innerHTML = `
        <div class="error-message">
            <h2>Error</h2>
            <p>${message}</p>
            <a href="#" onclick="showWelcome(); return false;">Return to API Reference</a>
        </div>
    `;
    elements.welcomeSection.style.display = 'none';
    elements.itemDetail.style.display = 'block';
}

// ============================================
// Initialization
// ============================================

async function init() {
    // Load versions and populate selector
    const versions = await loadVersions();

    // Determine initial version (from URL, localStorage, or default)
    const urlParams = new URLSearchParams(window.location.search);
    const versionParam = urlParams.get('v');
    const savedVersion = localStorage.getItem('mangojs-api-version');
    const latestVersion = versions.find(v => v.latest)?.version || versions[0]?.version;

    const initialVersion = versionParam || savedVersion || latestVersion || CONFIG.defaultVersion;
    elements.versionSelect.value = initialVersion;

    // Load data for initial version
    await loadVersionData(initialVersion);

    // Populate UI
    populateSidebar(state.data);
    populateQuickLinks(state.data);

    // Handle initial hash
    handleHashChange();

    // Event listeners
    elements.versionSelect.addEventListener('change', handleVersionChange);
    elements.searchInput.addEventListener('input', handleSearch);
    window.addEventListener('hashchange', handleHashChange);

    // Mobile menu
    elements.mobileMenuBtn.addEventListener('click', toggleMobileSidebar);
    elements.sidebarOverlay.addEventListener('click', closeMobileSidebar);

    // Save version preference
    elements.versionSelect.addEventListener('change', (e) => {
        localStorage.setItem('mangojs-api-version', e.target.value);
    });
}

// Start the app
document.addEventListener('DOMContentLoaded', init);
