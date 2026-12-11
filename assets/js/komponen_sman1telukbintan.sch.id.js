class KomponenLoader {
    constructor(apiEndpoint) {
        this.apiEndpoint = apiEndpoint;
        this.initEventListeners();
    }

    init() {
        this.loadKomponen();
    }

    initEventListeners() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.init());
        } else {
            this.init();
        }
    }

    loadKomponen() {
        fetch(this.apiEndpoint + "?view=komponen")
        .then(res => res.json())
        .then(htmlKomponen => {
            for (const id in htmlKomponen) {
                const element = document.getElementById(id);
                    if (element) element.innerHTML = htmlKomponen[id];
                }
            })
            .catch(error => console.error('Gagal memuat komponen:', error));
    }
}