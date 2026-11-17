class PostModel {
    constructor() {
        this.apiUrl = 'https://jsonplaceholder.typicode.com/posts';
        this.nPerFetch = 20;
        this.maxPosts = 100;
        
        this.allPosts = [];
        this.currentPage = 1;
        this.hasMoreData = true;
        this.isLoading = false;
    }

    async fetchPosts() {
        if (this.isLoading || !this.hasMoreData) return null;

        this.isLoading = true;

        try {
            const response = await fetch(`${this.apiUrl}?_page=${this.currentPage}&_limit=${this.nPerFetch}`);
            
            if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status}`);
            }

            const data = await response.json();

            if (data.length > 0) {
                this.allPosts = [...this.allPosts, ...data];
                this.currentPage++;
            }

            if (this.allPosts.length >= this.maxPosts || data.length < this.nPerFetch) {
                this.hasMoreData = false;
            }

            return data;
        } catch (error) {
            console.error("Fetch error in Model:", error);
            throw error; // Пробрасываем ошибку в Controller
        } finally {
            this.isLoading = false;
        }
    }

    filterPosts(searchTerm) {
        if (!searchTerm) return [...this.allPosts];
        
        const lowerCaseTerm = searchTerm.toLowerCase();
        return this.allPosts.filter(post => 
            post.title.toLowerCase().includes(lowerCaseTerm)
        );
    }
}

class PostView {
    constructor() {
        this.postsContainer = document.getElementById('postsContainer');
        this.statusMessage = document.getElementById('statusMessage');
        this.searchInput = document.getElementById('searchInput');
        this.scrollTrigger = document.getElementById('scrollTrigger');
    }

    renderPosts(posts) {
        this.postsContainer.innerHTML = '';
        
        if (posts.length === 0) return;

        const fragment = document.createDocumentFragment();
        posts.forEach(post => {
            const postElement = document.createElement('div');
            postElement.className = 'post';
            postElement.innerHTML = `
                <h2>${post.title}</h2>
                <p>${post.body}</p>
                <div class="author">Автор ID: ${post.userId}</div>
            `;
            fragment.appendChild(postElement);
        });
        
        this.postsContainer.appendChild(fragment);
    }

    showStatus(text, isError = false) {
        this.statusMessage.textContent = text;
        this.statusMessage.className = isError ? 'status-message error' : 'status-message';
    }

    clearStatus() {
        this.statusMessage.textContent = '';
        this.statusMessage.className = 'status-message';
    }

    bindSearch(handler) {
        let debounceTimer;
        this.searchInput.addEventListener('input', (event) => {
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(() => {
                handler(event.target.value);
            }, 300);
        });
    }


    bindScroll(handler) {
        const options = {
            root: null,
            rootMargin: '200px', 
            threshold: 0
        };

        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                handler();
            }
        }, options);

        observer.observe(this.scrollTrigger);
    }
}

class PostController {
    constructor(model, view) {
        this.model = model;
        this.view = view;
        this.currentSearchTerm = '';

        this.init();
    }

    async init() {
        this.view.bindSearch(this.handleSearch.bind(this));
        this.view.bindScroll(this.handleScroll.bind(this));
        
        
        await this.loadData();
    }

    async loadData() {
        if (this.model.isLoading) return;
        if (!this.model.hasMoreData && this.currentSearchTerm === '') {
            this.view.showStatus('Больше постов нет');
            return;
        }

        this.view.showStatus('Загрузка...');

        try {
            await this.model.fetchPosts();
            
            
            this.updateView();

            if (!this.model.hasMoreData && this.currentSearchTerm === '') {
                this.view.showStatus('Больше постов нет');
            } else {
                this.view.clearStatus();
            }
        } catch (error) {
            this.view.showStatus('Произошла ошибка при загрузке данных. Попробуйте позже.', true);
        }
    }

    
    handleSearch(searchTerm) {
        this.currentSearchTerm = searchTerm.trim();
        
        if (this.model.allPosts.length === 0 && this.model.hasMoreData) {
            
            return; 
        }

        this.updateView();
    }

    handleScroll() {
        
        if (this.currentSearchTerm) return;
        
        this.loadData();
    }

    
    updateView() {
        const filtered = this.model.filterPosts(this.currentSearchTerm);
        
        this.view.renderPosts(filtered);

        
        if (this.currentSearchTerm) {
            if (filtered.length === 0) {
                this.view.showStatus('По вашему запросу ничего не найдено.');
            } else {
                this.view.clearStatus();
            }
        } else if (!this.model.hasMoreData) {
            this.view.showStatus('Больше постов нет');
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const model = new PostModel();
    const view = new PostView();
    new PostController(model, view);
});