(() => {
  const MATERIALS = {
    travertine: {
      code: 'MAT-TRV-01 · Batu Alam',
      title: 'Travertine Honed Tropis',
      img: 'assets/plates/swatch-travertine.png',
      alt: 'Sampel permukaan batu travertine honed',
      desc: 'Batu gamping berpori alami dengan penyelesaian permukaan dof halus (honed). Memberikan serapan panas lebih rendah dibanding granit gelap sekaligus menjaga karakter visual hangat di bawah cahaya matahari Indonesia.',
      size: '20 mm · 600 × 1200 mm',
      finish: 'Honed matte + pelapis anti-noda',
      use: 'Dinding foyer, koridor, lantai ruang utama',
      care: 'Pembersih pH netral, coating ulang 2 tahunan'
    },
    teak: {
      code: 'MAT-JTI-02 · Kayu Solid',
      title: 'Jati Kiln-Dry Grade A',
      img: 'assets/plates/swatch-teak.png',
      alt: 'Sampel serat kayu jati solid Indonesia',
      desc: 'Kayu jati solid berumur matang yang melalui proses pengeringan oven hingga kadar air 10–12% agar stabil di iklim tropis lembap. Digunakan untuk kisi peneduh fasad, plafon berirama, serta kabinet dapur kustom.',
      size: '18–35 mm · Panjang modul hingga 2400 mm',
      finish: 'Natural water-based satin matte',
      use: 'Kabinet dapur, pintu solid, kisi peneduh matahari',
      care: 'Lap kering mikrofiber, penyegaran minyak kayu berkala'
    },
    brass: {
      code: 'MAT-KNG-03 · Logam Detail',
      title: 'Kuningan Sikat Anodized',
      img: 'assets/plates/swatch-brass.png',
      alt: 'Sampel permukaan logam kuningan sikat',
      desc: 'Pelat logam kuningan dengan tekstur sapuan halus satu arah dan lapisan pelindung tahan oksidasi. Ditempatkan terukur sebagai garis tali air antar-bidang batu dan kayu serta perangkat pegangan pintu kustom.',
      size: '3–6 mm · Profil L, T & pelat potong CNC',
      finish: 'Brushed satin + clear coat pelindung',
      use: 'Lis sambungan dinding, handle kabinet, detail tangga',
      care: 'Lap lembap tanpa bahan abrasif atau amonia'
    }
  };

  const PROJECTS = {
    setiabudi: {
      code: 'KR-01 · Hunian & Interior',
      title: 'Villa Setiabudi',
      img: 'assets/plates/hero-interior-photo.png',
      alt: 'Interior Villa Setiabudi dengan kabinet jati dan lantai batu alam',
      summary: 'Hunian dua lantai di Jakarta Selatan yang menata ulang sirkulasi koridor menjadi sumbu terang menghadap taman dalam. Seluruh kabinet penyimpanan terintegrasi dengan dinding batu travertine agar ruang terasa lapang dan tenang.',
      loc: 'Jakarta Selatan',
      area: '360 m²',
      scope: 'Arsitektur, Interior & Bangun',
      mat: 'Travertine Honed, Kayu Jati',
      year: '2025 (Ilustrasi) · 9 Bulan'
    },
    kemang: {
      code: 'KR-02 · Hunian Baru',
      title: 'Rumah Kemang',
      img: 'assets/portfolio/rumah-kemang.png',
      alt: 'Tampak teras dan kisi kayu jati Rumah Kemang menghadap taman tropis',
      summary: 'Rumah tinggal tropis dengan teritisan dalam dan kisi kayu vertikal untuk meredam panas sore. Tata massa berbentuk L mengelilingi kolam dan taman tengah sehingga seluruh kamar mendapat ventilasi silang alami.',
      loc: 'Kemang Timur, Jakarta',
      area: '420 m²',
      scope: 'Desain & Konstruksi Penuh',
      mat: 'Batu Travertine, Kisi Jati, Beton Ekspos',
      year: '2025 (Ilustrasi) · 11 Bulan'
    },
    dago: {
      code: 'KR-03 · Renovasi & Interior',
      title: 'Paviliun Dago',
      img: 'assets/portfolio/paviliun-dago.png',
      alt: 'Ruang keluarga Paviliun Dago dengan atap miring balok kayu dan dinding batu alam',
      summary: 'Pembaruan total paviliun keluarga di dataran tinggi Bandung dengan membuka langit-langit menjadi rangka atap miring berbalok kayu jati ekspos serta bukaan pintu geser kaca penuh ke halaman samping.',
      loc: 'Dago Atas, Bandung',
      area: '280 m²',
      scope: 'Renovasi Struktur & Interior',
      mat: 'Kayu Jati Ekspos, Travertine Dinding',
      year: '2024 (Ilustrasi) · 7 Bulan'
    },
    menteng: {
      code: 'KR-04 · Komersial & Studio',
      title: 'Kantor Rupa Menteng',
      img: 'assets/portfolio/kantor-menteng.png',
      alt: 'Ruang rapat Kantor Rupa Menteng dengan meja kayu panjang dan pencahayaan alami',
      summary: 'Alih fungsi bangunan dua lantai menjadi kantor konsultan dan galeri materi presentasi klien. Mengutamakan peredaman akustik ruang rapat, pencahayaan kerja netral, dan jalur kabel lantai yang tersembunyi rapi.',
      loc: 'Menteng, Jakarta Pusat',
      area: '610 m²',
      scope: 'Interior Komersial & MEP',
      mat: 'Meja Kayu Solid, Panel Akustik, Kuningan',
      year: '2024 (Ilustrasi) · 6 Bulan'
    }
  };

  function pulseUpdate(el) {
    if (!el) return;
    el.classList.remove('is-updating');
    void el.offsetWidth;
    el.classList.add('is-updating');
  }

  // Material Tabs
  const matTabs = Array.from(document.querySelectorAll('.material-tab'));
  const matPanel = document.getElementById('material-detail-panel');
  const matEls = {
    img: document.getElementById('mat-img'),
    code: document.getElementById('mat-code'),
    title: document.getElementById('mat-title'),
    desc: document.getElementById('mat-desc'),
    size: document.getElementById('mat-size'),
    finish: document.getElementById('mat-finish'),
    use: document.getElementById('mat-use'),
    care: document.getElementById('mat-care')
  };

  function selectMaterial(key, scrollIntoView) {
    const data = MATERIALS[key];
    if (!data) return;
    matTabs.forEach((btn) => {
      const active = btn.dataset.material === key;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    matEls.img.src = data.img;
    matEls.img.alt = data.alt;
    matEls.code.textContent = data.code;
    matEls.title.textContent = data.title;
    matEls.desc.textContent = data.desc;
    matEls.size.textContent = data.size;
    matEls.finish.textContent = data.finish;
    matEls.use.textContent = data.use;
    matEls.care.textContent = data.care;
    pulseUpdate(matPanel);

    if (scrollIntoView) {
      const section = document.getElementById('material');
      if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  matTabs.forEach((btn) => {
    btn.addEventListener('click', () => selectMaterial(btn.dataset.material, false));
  });

  document.querySelectorAll('[data-select-material]').forEach((btn) => {
    btn.addEventListener('click', () => selectMaterial(btn.dataset.selectMaterial, true));
  });

  // Portfolio Dossier & Ledger Filter
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const ledgerRows = Array.from(document.querySelectorAll('.ledger-item'));
  const dossierEl = document.getElementById('project-dossier');
  const projEls = {
    img: document.getElementById('proj-img'),
    code: document.getElementById('proj-code'),
    title: document.getElementById('proj-title'),
    summary: document.getElementById('proj-summary'),
    loc: document.getElementById('proj-loc'),
    area: document.getElementById('proj-area'),
    scope: document.getElementById('proj-scope'),
    mat: document.getElementById('proj-mat'),
    year: document.getElementById('proj-year')
  };

  function selectProject(key) {
    const p = PROJECTS[key];
    if (!p) return;
    ledgerRows.forEach((row) => {
      const selected = row.dataset.project === key;
      row.classList.toggle('is-selected', selected);
      row.setAttribute('aria-selected', selected ? 'true' : 'false');
    });
    projEls.img.src = p.img;
    projEls.img.alt = p.alt;
    projEls.code.textContent = p.code;
    projEls.title.textContent = p.title;
    projEls.summary.textContent = p.summary;
    projEls.loc.textContent = p.loc;
    projEls.area.textContent = p.area;
    projEls.scope.textContent = p.scope;
    projEls.mat.textContent = p.mat;
    projEls.year.textContent = p.year;
    pulseUpdate(dossierEl);
  }

  ledgerRows.forEach((row) => {
    row.addEventListener('click', () => selectProject(row.dataset.project));
    row.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectProject(row.dataset.project);
      }
    });
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      let firstVisible = null;
      let currentStillVisible = false;
      ledgerRows.forEach((row) => {
        const cats = (row.dataset.cat || '').split(' ');
        const match = cat === 'semua' || cats.includes(cat);
        row.hidden = !match;
        if (match && !firstVisible) firstVisible = row;
        if (match && row.classList.contains('is-selected')) currentStillVisible = true;
      });
      if (!currentStillVisible && firstVisible) {
        selectProject(firstVisible.dataset.project);
      }
    });
  });

  // Consultation Form Brief Builder
  const form = document.getElementById('consult-form');
  const briefOutput = document.getElementById('brief-output');
  const briefPreview = document.getElementById('brief-preview');
  const waBriefLink = document.getElementById('wa-brief-link');
  const copyBriefBtn = document.getElementById('copy-brief-btn');
  const resetFormBtn = document.getElementById('reset-form-btn');
  const copyStatus = document.getElementById('copy-status');
  const errName = document.getElementById('err-name');
  const errArea = document.getElementById('err-area');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('client-name');
      const typeInput = document.getElementById('project-type');
      const areaInput = document.getElementById('project-area');
      const notesInput = document.getElementById('project-notes');

      const name = nameInput.value.trim();
      const area = areaInput.value.trim();
      const type = typeInput.value;
      const notes = notesInput.value.trim() || 'Belum ada catatan tambahan.';

      errName.textContent = name ? '' : 'Mohon isi nama Anda terlebih dahulu.';
      errArea.textContent = area ? '' : 'Mohon isi lokasi dan perkiraan luas bangunan.';

      if (!name) {
        nameInput.focus();
        return;
      }
      if (!area) {
        areaInput.focus();
        return;
      }

      const summary = [
        'Halo Tim Karsa Ruang,',
        '',
        `Nama: ${name}`,
        `Jenis Pekerjaan: ${type}`,
        `Lokasi & Perkiraan Luas: ${area}`,
        `Ringkasan Kebutuhan: ${notes}`,
        '',
        'Mohon info jadwal diskusi awal yang tersedia.'
      ].join('\n');

      briefPreview.textContent = summary;
      waBriefLink.href = `https://wa.me/6281200000000?text=${encodeURIComponent(summary)}`;
      copyStatus.textContent = '';
      form.hidden = true;
      briefOutput.hidden = false;
    });

    resetFormBtn.addEventListener('click', () => {
      briefOutput.hidden = true;
      form.hidden = false;
      copyStatus.textContent = '';
    });

    copyBriefBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(briefPreview.textContent);
        copyStatus.textContent = 'Ringkasan brief berhasil disalin.';
      } catch {
        copyStatus.textContent = 'Silakan salin teks brief secara manual di atas.';
      }
    });
  }
})();
