class PegawaiLoader {
    constructor(apiEndpoint, options = {}) {
        this.apiEndpoint = apiEndpoint;
        this.containerId = options.containerId || 'daftar-pegawai-output';
        this.initEventListeners();
    }

    init() {
        this.loadPegawai();
    }

    initEventListeners() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.init());
        } else {
            this.init();
        }
    }

    loadPegawai() {
        const container = document.getElementById(this.containerId);
        if (!container) return;

        fetch(this.apiEndpoint + "?view=pegawai")
            .then(res => res.json())
            .then(dataArray => {
                if (dataArray.error) throw new Error(dataArray.error);

                if (!Array.isArray(dataArray) || dataArray.length === 0) {
                    container.innerHTML = '<p>Tidak ada data pegawai yang dipublikasikan.</p>';
                    return;
                }

                const DISPLAY_HEADERS = ['FotoURL', 'NamaLengkap', 'Jabatan'];
                let tableHTML = '<table class="data-table">';

                dataArray.forEach(pegawai => {
                    tableHTML += '<tr>';
                    DISPLAY_HEADERS.forEach(headerKey => {
                        let cellContent = pegawai[headerKey] || '-';

                        if (headerKey === 'FotoURL') {
                            const fotoUrl = pegawai.FotoURL;
                            const namaPegawai = pegawai.NamaLengkap || 'Pegawai';
                            const hasValidUrl = fotoUrl && String(fotoUrl).trim().startsWith('http');

                            if (hasValidUrl) {
                                cellContent = `<img src="${fotoUrl}" alt="Foto ${namaPegawai}" onerror="this.outerHTML='<span class=\\'photo-placeholder\\'>FOTO</span>'" />`;
                            } else {
                                cellContent = `<span class="photo-placeholder">FOTO</span>`;
                            }
                        } else {
                            cellContent = String(cellContent).replace('--', '<br>');
                        }

                        tableHTML += `<td>${cellContent}</td>`;
                    });
                    tableHTML += '</tr>';
                });

                tableHTML += '</table>';
                container.innerHTML = tableHTML;
            })
            .catch(error => {
                console.error('Error fetching pegawai:', error);
                container.innerHTML = `<p style="color:red;">Gagal memuat daftar pegawai: ${error.message}</p>`;
            });
    }
}

class KelulusanChecker {
    constructor(apiEndpoint) {
        this.apiEndpoint = apiEndpoint;
        this.debounceTimer = null;
        this.initEventListeners();
    }

    initEventListeners() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.init());
        } else {
            this.init();
        }
    }

    init() {
        this.loadPinAuto();
        this.setupAutocomplete();
    }

    loadPinAuto() {
        fetch(this.apiEndpoint + "?view=komponen")
            .then(res => res.json())
            .then(key => {
                const pinInput = document.getElementById('input-pin-cek');
                if (pinInput && key['pin-kelulusan']) {
                    pinInput.value = key['pin-kelulusan'];
                }
            })
            .catch(error => console.error('Gagal memuat PIN:', error));
    }

    setupAutocomplete() {
        const inputNama = document.getElementById('input-search-nama');
        const resultsDiv = document.getElementById('search-results-dropdown');

        if (!inputNama || !resultsDiv) return;

        inputNama.addEventListener('input', (e) => {
            const query = e.target.value.trim();
            clearTimeout(this.debounceTimer);

            document.getElementById('input-nisn').value = '';

            if (query.length < 3) {
                resultsDiv.style.display = 'none';
                resultsDiv.innerHTML = '';
                return;
            }

            this.debounceTimer = setTimeout(() => {
                this.fetchSearchResults(query);
            }, 300);
        });
    }

    async fetchSearchResults(query) {
        const resultsDiv = document.getElementById('search-results-dropdown');
        try {
            const res = await fetch(`${this.apiEndpoint}?action=search_nama&q=${encodeURIComponent(query)}`);
            const data = await res.json();

            if (!Array.isArray(data) || data.length === 0) {
                resultsDiv.innerHTML = '<div class="search-item-empty">Data tidak ditemukan</div>';
                resultsDiv.style.display = 'block';
                return;
            }

            let html = '';
            data.forEach(item => {
                html += `
                    <div class="search-item" onclick="kelulusanApp.selectStudent('${item.nisn}', '${item.nama.replace(/'/g, "\\'")}', '${item.kelas}')">
                        ${item.kelas} - ${item.nama}
                    </div>
                `;
            });

            resultsDiv.innerHTML = html;
            resultsDiv.style.display = 'block';
        } catch (err) {
            console.error('Error fetching search results:', err);
        }
    }

    selectStudent(nisn, nama, kelas) {
        document.getElementById('input-search-nama').value = kelas + ' - ' + nama;
        document.getElementById('input-nisn').value = nisn;
        document.getElementById('search-results-dropdown').style.display = 'none';

        this.submitForm();
    }

    async submitForm() {
        const form = document.getElementById('form-cek-kelulusan');
        const resultDiv = document.getElementById('hasil-kelulusan');
        const nisn = document.getElementById('input-nisn').value;
        const pin = document.getElementById('input-pin-cek').value;

        if (!nisn) {
            resultDiv.className = 'status-box error';
            resultDiv.innerHTML = 'Silakan pilih nama dari daftar pencarian yang muncul.';
            resultDiv.style.display = 'block';
            return;
        }

        resultDiv.className = 'status-box info';
        resultDiv.innerHTML = 'Memeriksa status kelulusan...';
        resultDiv.style.display = 'block';

        const formData = new FormData();
        formData.append('nisn', nisn);
        formData.append('pin', pin);

        try {
            const res = await fetch(`${this.apiEndpoint}?action=cek_kelulusan`, {
                method: 'POST',
                body: formData
            });

            const response = await res.json();

            if (!response.success) {
                resultDiv.className = 'status-box error';
                resultDiv.innerHTML = `<strong>Gagal:</strong> ${response.message}`;
                return;
            }

            const data = response.data;
            if (data.status === 'LULUS') {
                resultDiv.className = 'status-box success';
                resultDiv.innerHTML = `
                <h3>🎉 SELAMAT! 🎉</h3>
                <div class="status-grid">
                    <div class="status-item">
                        <span class="status-label">Nama</span>
                        <span class="status-value">${data.nama}</span>
                    </div>
                    <div class="status-item">
                        <span class="status-label">Kelas</span>
                        <span class="status-value">${data.kelas}</span>
                    </div>
                    <div class="status-item" style="grid-column: 1 / -1;">
                        <span class="status-label">Status Kelulusan</span>
                        <span class="status-badge badge-lulus">LULUS</span>
                    </div>
                    <div class="status-item" style="grid-column: 1 / -1;">
                        <span class="status-label">Tahun Ajaran</span>
                        <span class="status-value">${data.tahun_ajaran}</span>
                    </div>
                </div>`;
            } else {
                resultDiv.className = 'status-box danger';
                resultDiv.innerHTML = `
                <h3>MOHON MAAF</h3>
                <div class="status-grid">
                    <div class="status-item">
                        <span class="status-label">Nama Murid</span>
                        <span class="status-value">${data.nama}</span>
                    </div>
                    <div class="status-item">
                        <span class="status-label">Kelas</span>
                        <span class="status-value">${data.kelas}</span>
                    </div>
                    <div class="status-item" style="grid-column: 1 / -1;">
                        <span class="status-label">Status Kelulusan</span>
                        <span class="status-badge badge-tidak-lulus">TIDAK LULUS</span>
                    </div>
                </div>`;
            }
        } catch (err) {
            resultDiv.className = 'status-box error';
            resultDiv.innerHTML = `<strong>Error:</strong> Gagal terhubung ke server.`;
        }
    }
}

class PrestasiManager {
    constructor(apiEndpoint) {
        this.apiEndpoint = apiEndpoint;
        this.PIN_STORAGE_KEY_INPUT_PRESTASI = 'pin_input_prestasi_sman1telukbintan';
        this.prestasiBuffer = [];
        this.publishedPrestasiData = [];
        this.currentView = 'data';

        this.initEventListeners();
    }

    initEventListeners() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.init());
        } else {
            this.init();
        }
    }

    init() {
        this.loadPin();
        this.renderPrestasiTable();
        this.loadPrestasiData();
    }

    toggleView() {
        const inputView = document.getElementById('inputView');
        const dataView = document.getElementById('dataView');
        const toggleButton = document.getElementById('viewToggle');
        const pinInput = document.getElementById('pinInput');
        const pinLocked = pinInput && pinInput.getAttribute('data-locked') === 'true';

        if (this.currentView === 'data') {
            dataView.style.display = 'none';
            inputView.style.display = 'block';
            toggleButton.textContent = 'Data Prestasi';
            this.currentView = 'input';

            const msgDiv = document.getElementById('statusMessage');
            if (!pinLocked) {
                msgDiv.className = 'status-msg info';
                msgDiv.innerHTML = 'Silakan masukkan PIN untuk memulai.';
            } else {
                msgDiv.className = 'status-msg success';
                msgDiv.innerHTML = 'PIN sudah divalidasi. Anda dapat mulai input data.';
                setTimeout(() => {
                    msgDiv.className = 'status-msg';
                    msgDiv.innerHTML = '';
                }, 3000);
            }
        } else {
            inputView.style.display = 'none';
            dataView.style.display = 'block';
            toggleButton.textContent = 'Input Data';
            this.currentView = 'data';
            this.loadPrestasiData();
        }
    }

    setLoadingState(isLoading) {
        const buttons = document.querySelectorAll('button');
        const pinInput = document.getElementById('pinInput');
        const checkPinBtn = document.getElementById('checkPinButton');

        buttons.forEach(button => {
            if (!button.classList.contains('delete-entry-btn') && !button.classList.contains('remove-btn')) {
                button.disabled = isLoading;
            }
        });

        if (pinInput && checkPinBtn) {
            const isLocked = pinInput.getAttribute('data-locked') === 'true';
            pinInput.disabled = isLoading || isLocked;
            checkPinBtn.disabled = isLoading || isLocked;
        }

        const msgDiv = document.getElementById('statusMessage');
        if (msgDiv) {
            if (isLoading) {
                msgDiv.className = 'status-msg info';
                msgDiv.innerHTML = 'Memproses permintaan... Mohon tunggu.';
            } else {
                const pinLocked = pinInput && pinInput.getAttribute('data-locked') === 'true';
                if (!pinLocked && document.getElementById('inputView').style.display === 'block') {
                    msgDiv.className = 'status-msg info';
                    msgDiv.innerHTML = 'Silakan masukkan PIN untuk memulai.';
                }
            }
        }
    }

    savePin(pin) {
        const today = this.getTodayDate();
        sessionStorage.setItem(this.PIN_STORAGE_KEY_INPUT_PRESTASI, JSON.stringify({ pin: pin, date: today }));
    }

    getStoredPin() {
        const stored = sessionStorage.getItem(this.PIN_STORAGE_KEY_INPUT_PRESTASI);
        if (!stored) return null;

        try {
            const data = JSON.parse(stored);
            const today = this.getTodayDate();
            if (data.date === today && data.pin.length === 4) {
                return data.pin;
            } else {
                sessionStorage.removeItem(this.PIN_STORAGE_KEY_INPUT_PRESTASI);
                return null;
            }
        } catch (e) {
            sessionStorage.removeItem(this.PIN_STORAGE_KEY_INPUT_PRESTASI);
            return null;
        }
    }

    loadPin() {
        const pin = this.getStoredPin();
        if (pin) {
            const pinInput = document.getElementById('pinInput');
            if (pinInput) {
                pinInput.value = pin;
                this.checkPin(false);
            }
        }
    }

    displayMessage(type, message) {
        const msgDiv = document.getElementById('statusMessage');
        const inputView = document.getElementById('inputView');

        if (msgDiv && inputView && inputView.style.display === 'block') {
            msgDiv.className = 'status-msg ' + type;
            msgDiv.innerHTML = message;

            if (type !== 'error') {
                setTimeout(() => {
                    if (msgDiv.className.includes(type)) {
                        msgDiv.className = 'status-msg';
                        msgDiv.innerHTML = '';
                    }
                }, 7000);
            }
        }
    }

    getTodayDate() {
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    async checkPin(showFeedback = true) {
        const pinInput = document.getElementById('pinInput');
        const checkPinButton = document.getElementById('checkPinButton');
        const formContainer = document.getElementById('prestasiForm');
        if (!pinInput) return;

        const pin = pinInput.value.trim();
        if (pinInput.getAttribute('data-locked') === 'true') return;

        if (pin.length !== 4) {
            if (showFeedback) this.displayMessage('error', 'PIN harus 4 digit.');
            return;
        }

        if (showFeedback) {
            this.setLoadingState(true);
            this.displayMessage('info', 'Memverifikasi PIN...');

            try {
                const url = `${this.apiEndpoint}?action=checkPin&PIN=${pin}`;
                const response = await fetch(url);
                const data = await response.json();

                if (data.success) {
                    this.savePin(pin);
                    if (formContainer) formContainer.classList.remove('input-disabled');
                    pinInput.disabled = true;
                    if (checkPinButton) checkPinButton.disabled = true;
                    pinInput.setAttribute('data-locked', 'true');
                    this.displayMessage('success', data.message);
                } else {
                    if (formContainer) formContainer.classList.add('input-disabled');
                    pinInput.disabled = false;
                    if (checkPinButton) checkPinButton.disabled = false;
                    pinInput.removeAttribute('data-locked');
                    sessionStorage.removeItem(this.PIN_STORAGE_KEY_INPUT_PRESTASI);
                    this.displayMessage('error', data.message);
                }
            } catch (e) {
                this.displayMessage('error', `Kesalahan jaringan saat validasi PIN: ${e.message}`);
            } finally {
                this.setLoadingState(false);
            }
        } else {
            if (formContainer) formContainer.classList.remove('input-disabled');
            pinInput.disabled = true;
            if (checkPinButton) checkPinButton.disabled = true;
            pinInput.setAttribute('data-locked', 'true');
            this.displayMessage('success', 'PIN tersimpan valid. Data dimuat.');
        }
    }

    addPrestasiToBuffer() {
        const pinInput = document.getElementById('pinInput');
        if (!pinInput || pinInput.getAttribute('data-locked') !== 'true') {
            this.displayMessage('error', 'Harap masukkan dan cek PIN terlebih dahulu.');
            return;
        }

        const perwakilan = document.getElementById('perwakilanInput').value.trim();
        const juara = document.getElementById('juaraSelect').value;
        const namakompetisi = document.getElementById('namaKompetisiInput').value.trim();
        const penyelenggara = document.getElementById('penyelenggaraInput').value.trim();
        const tingkat = document.getElementById('tingkatSelect').value;
        const tahunlomba = document.getElementById('tahunLombaInput').value.trim();

        if (!perwakilan || !juara || !namakompetisi || !penyelenggara || !tingkat || !tahunlomba) {
            this.displayMessage('error', 'Mohon lengkapi semua kolom wajib (Perwakilan, Juara, Nama Kompetisi, Penyelenggara, Tingkat, Tahun Lomba).');
            return;
        }

        const newEntryKey = `${perwakilan}-${namakompetisi}-${tahunlomba}`;
        const isDuplicate = this.prestasiBuffer.some(item =>
            `${item.Perwakilan}-${item.NamaKompetisi}-${item.TahunLomba}` === newEntryKey
        );

        if (isDuplicate) {
            this.displayMessage('error', `Prestasi untuk ${perwakilan} di kompetisi ${namakompetisi} sudah ada di daftar sementara.`);
            return;
        }

        const newEntry = {
            Perwakilan: perwakilan,
            Juara: juara,
            NamaKompetisi: namakompetisi,
            Penyelenggara: penyelenggara,
            Tingkat: tingkat,
            TahunLomba: tahunlomba
        };

        this.prestasiBuffer.push(newEntry);
        this.renderPrestasiTable();
        this.displayMessage('info', `Prestasi ${namakompetisi} ditambahkan ke daftar sementara.`);

        document.getElementById('perwakilanInput').value = '';
        document.getElementById('namaKompetisiInput').value = '';
        document.getElementById('penyelenggaraInput').value = '';
        document.getElementById('tahunLombaInput').value = '';
    }

    renderPrestasiTable() {
        const tbody = document.getElementById('prestasiBody');
        if (!tbody) return;

        tbody.innerHTML = '';

        if (this.prestasiBuffer.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;">Belum ada prestasi ditambahkan.</td></tr>';
            const submitBtn = document.getElementById('submitButton');
            if (submitBtn) submitBtn.disabled = true;
        } else {
            this.prestasiBuffer.forEach((entry, index) => {
                const row = tbody.insertRow();
                row.innerHTML = `
                    <td>${entry.Perwakilan}</td>
                    <td>${entry.Juara}</td>
                    <td>${entry.NamaKompetisi}</td>
                    <td>${entry.Tingkat}</td>
                    <td>${entry.TahunLomba}</td>
                    <td><button class="remove-btn" onclick="prestasiApp.removePrestasiFromBuffer(${index})">Batal</button></td>
                `;
            });
            const submitBtn = document.getElementById('submitButton');
            if (submitBtn) submitBtn.disabled = false;
        }

        const bufferCount = document.getElementById('bufferCount');
        const submitCount = document.getElementById('submitCount');
        if (bufferCount) bufferCount.textContent = this.prestasiBuffer.length;
        if (submitCount) submitCount.textContent = this.prestasiBuffer.length;
    }

    removePrestasiFromBuffer(index) {
        this.prestasiBuffer.splice(index, 1);
        this.renderPrestasiTable();
        this.displayMessage('info', 'Satu entri prestasi dibatalkan dari daftar.');
    }

    async submitBatchPrestasi() {
        window.scrollTo({top: 0, behavior: 'smooth'});
    
        if (this.prestasiBuffer.length === 0) {
            this.displayMessage('error', 'Daftar prestasi sementara kosong.');
            return;
        }

        const pinInput = document.getElementById('pinInput');
        if (!pinInput || pinInput.getAttribute('data-locked') !== 'true') {
            this.displayMessage('error', 'PIN belum divalidasi. Mohon cek PIN kembali.');
            return;
        }

        const pin = pinInput.value.trim();
        this.setLoadingState(true);

        const prestasiDataToSend = this.prestasiBuffer.map(e => ({
            Perwakilan: e.Perwakilan,
            Juara: e.Juara,
            NamaKompetisi: e.NamaKompetisi,
            Penyelenggara: e.Penyelenggara,
            Tingkat: e.Tingkat,
            TahunLomba: e.TahunLomba
        }));

        let successSubmission = false;
        let totalWrites = 0;
        let totalUpdates = 0;

        this.displayMessage('info', `Mengirim ${prestasiDataToSend.length} data prestasi...`);
        try {
            const urlSubmit = `${this.apiEndpoint}?action=batchSubmitPrestasi`;
            const responseSubmit = await fetch(urlSubmit, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    PIN: pin,
                    items: prestasiDataToSend
                })
            });
            const dataSubmit = await responseSubmit.json();

            if (dataSubmit.success) {
                successSubmission = true;
                totalWrites = dataSubmit.successfulWrites || 0;
                totalUpdates = dataSubmit.successfulUpdates || 0;
            } else {
                this.displayMessage('error', `Pengiriman Prestasi Gagal: ${dataSubmit.message}`);
            }
        } catch (e) {
            this.displayMessage('error', `Kesalahan Jaringan Pengiriman Prestasi: ${e.message}`);
        }

        if (successSubmission) {
            let finalMsg = '';
            if (totalWrites > 0) finalMsg += `${totalWrites} Prestasi Baru dicatat. `;
            if (totalUpdates > 0) finalMsg += `${totalUpdates} Prestasi diperbarui. `;

            this.displayMessage('success', finalMsg || 'Proses selesai, namun tidak ada data baru yang dicatat.');

            this.prestasiBuffer = [];
            this.renderPrestasiTable();
            this.loadPrestasiData();
        }

        this.setLoadingState(false);
    }

    async loadPrestasiData() {
        const tbody = document.getElementById('publishedPrestasiBody');
        if (!tbody) return;

        if (this.currentView === 'data') {
            tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;">Memuat data...</td></tr>';
        } else {
            return;
        }

        try {
            const url = `${this.apiEndpoint}?view=prestasi`;
            const response = await fetch(url);
            const data = await response.json();

            if (data.error) {
                console.error(`Gagal memuat prestasi: ${data.error}`);
                this.renderPublishedPrestasiTable([]);
                return;
            }

            this.publishedPrestasiData = data;
            this.renderPublishedPrestasiTable(data);
        } catch (e) {
            console.error(`Kesalahan jaringan saat memuat prestasi: ${e.message}`);
            this.renderPublishedPrestasiTable([]);
        }
    }

    renderPublishedPrestasiTable(data) {
        const tbody = document.getElementById('publishedPrestasiBody');
        if (!tbody) return;

        tbody.innerHTML = '';

        if (!Array.isArray(data) || data.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;">Belum ada prestasi yang dipublikasikan.</td></tr>';
            return;
        }

        data.forEach(entry => {
            const row = tbody.insertRow();
            row.innerHTML = `
                <td>${entry.Juara || '-'}</td>
                <td>${entry.NamaKompetisi || '-'}</td>
                <td>${entry.Penyelenggara || '-'}</td>
                <td>${entry.Tingkat || '-'}</td>
                <td>${entry.TahunLomba || '-'}</td>
            `;
        });
    }
}