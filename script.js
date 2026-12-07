// --- Translations Dictionary ---
const translations = {
    id: {
        nav_home: "Beranda",
        nav_about: "Tentang",
        nav_skills: "Keahlian",
        nav_experience: "Pengalaman",
        nav_projects: "Proyek",
        nav_maps: "Peta",
        nav_awards: "Sertifikasi",
        nav_contact: "Kontak",
        hero_hello: "Halo, Saya",
        hero_im: "Dan saya seorang",
        hero_desc: "Saya seorang Sarjana Geofisika (S.Si) dengan minat kuat di bidang Geoinformatika, pengembangan WebGIS, dan integrasi Artificial Intelligence. Saya berdedikasi membangun solusi data spasial yang efisien.",
        btn_cv: "Unduh CV",
        btn_projects: "Lihat Proyek",
        about_heading: "◉ DATASET_01: PROFIL",
        about_desc: "Saya memiliki pengalaman dalam merancang dan mengembangkan platform WebGIS yang dilengkapi chatbot berbasis AI untuk berbagai kebutuhan. Saya mahir menggunakan teknologi GIS modern untuk pemrosesan dan presentasi data spasial. Sebagai lulusan Geofisika (S.Si) dari Universitas Hasanuddin dengan GPA 3.81, komitmen saya adalah terus mengembangkan solusi inovatif yang menggabungkan GIS dan Kecerdasan Buatan.",
        about_edu_title: "PENDIDIKAN",
        about_edu_val: "Geofisika",
        about_edu_inst: "Universitas Hasanuddin",
        about_loc_title: "DOMISILI",
        about_loc_val: "Makassar, Indonesia",
        about_loc_tz: "Waktu Indonesia Tengah",
        skills_heading: "◉ LEGEND: KEAHLIAN",
        skills_cat1: "WebGIS & Data Spasial",
        skills_item1: "Perangkat Lunak GIS: ArcMap/ArcGIS, QGIS",
        skills_item2: "Pengembangan WebGIS (Flask, Leaflet, Folium)",
        skills_item3: "Analisis Spasial: Overlay, Buffer, Interpolasi, Analisis Raster, Terrain Analysis, Suitability Analysis",
        skills_item4: "Geospatial Machine Learning untuk Pemodelan Kesesuaian Lahan",
        skills_cat2: "Perangkat Lunak & AI",
        skills_item5: "Pemrograman Python untuk GIS (GeoPandas, Rasterio, GDAL, PyGMT)",
        skills_item6: "Integrasi Chatbot AI (RAG, n8n, Supabase)",
        skills_item7: "Manajemen Database (PostgreSQL/PostGIS, MySQL)",
        skills_item8: "Pengembangan UI/UX untuk Aplikasi GIS",
        skills_cat4: "Survei Lapangan & Pemetaan",
        skills_item11: "Dukungan Survei Drone / UAV (Persiapan & Misi Terbang)",
        skills_item12: "Setup GNSS Geodetik Receiver (Base & Rover)",
        skills_item13: "Survei Inventarisasi & Verifikasi Lahan Transmigrasi (HPL)",
        skills_item14: "Koreksi Topologi & Editing Data Spasial (Python & QGIS)",
        skills_cat3: "Bahasa",
        skills_item9: "Bahasa Indonesia — Penutur Asli (Native)",
        skills_item10: "Bahasa Inggris — Upper-Intermediate (CEFR, EF SET)",
        exp_heading: "◉ TIMELINE: PENGALAMAN",
        exp_date0: "2026",
        exp_title0: "Asisten Survei & Pemetaan (Survey & Mapping Assistant)",
        exp_subtitle0: "Tim Inventarisasi & Verifikasi Tanah Transmigrasi HPL, Papua Barat",
        exp_desc0: "• Melakukan survei lapangan dan pemetaan guna mendukung inventarisasi serta verifikasi tanah transmigrasi (HPL) di Provinsi Papua Barat.<br>• Mendukung operasional survei drone melalui persiapan lapangan dan pengamatan eksekusi misi penerbangan.<br>• Membantu pelaksanaan survei GNSS geodetik dengan setting unit base dan rover di titik kontrol tanah.<br>• Mengedit dan memperbarui shapefile tutupan lahan tahun 2024 (polygon cut dan merge), serta mengembangkan skrip Python untuk koreksi topologi data spasial (overlaps dan gaps).",
        exp_date1: "2025",
        exp_title1: "Junior Web Developer",
        exp_desc1: "• Mengembangkan platform WebGIS: GeoAI Barru, Geopangansidrap, dan Sijagung.<br>• Menerapkan fitur chatbot AI via n8n dan Supabase untuk interaktivitas pengguna.<br>• Manajemen data spasial dengan PostgreSQL/PostGIS dan MySQL.<br>• Meningkatkan UI/UX aplikasi GIS menggunakan Leaflet dan Folium.",
        exp_date2: "2025",
        exp_title2: "GIS Transmission Planning Intern",
        exp_subtitle2: "UPT PLN Makassar",
        exp_desc2: "• Membuat peta distribusi spasial Saluran Udara Tegangan Tinggi (SUTT) di Kota Makassar.<br>• Membuat peta kerentanan tanah longsor untuk tiap lokasi SUTT.",
        exp_date3: "2025",
        exp_title3: "Surveyor Lapangan",
        exp_subtitle3: "Hasanuddin University – LPPM Witaris",
        exp_desc3: "• Melakukan survei lapangan untuk memetakan kelompok tani (POKTAN) menggunakan teknik pengumpulan data geospasial.<br>• Mengumpulkan dan memvalidasi data spasial dan atribut untuk setiap wilayah yang dipetakan.",
        exp_date4: "2024",
        exp_title4: "Data Entry Intern",
        exp_subtitle4: "Kedaireka MBKM, Kabupaten Barru",
        exp_desc4: "• Berkolaborasi dengan Pemerintah Kabupaten Barru dalam program Kedaireka MBKM untuk mengembangkan platform WebGIS analisis kesesuaian lahan pertanian.<br>• Membantu membangun sistem WebGIS interaktif untuk mendukung pemangku kepentingan lokal dalam efisiensi sumber daya pertanian dan pengambilan keputusan tata guna lahan.<br>• Berkontribusi dalam entry, organisasi, dan verifikasi data spasial dan atribut di dalam platform.",
        proj_heading: "◉ LAYERS: PROYEK TERBARU",
        proj_desc1: "Platform geospasial yang dilengkapi dengan lapisan analisis AI dan elemen peta interaktif.",
        proj_desc2: "Platform WebGIS untuk pemetaan pertanian dan analisis ketahanan pangan.",
        proj_desc3: "WebGIS pertanian yang dirancang untuk melacak dan memonitor produksi jagung.",
        proj_desc4: "Aplikasi manajemen bengkel dengan peran Admin/Mekanik, sistem kasir (POS), dan manajemen inventaris.",
        proj_desc5: "Integrasi API Groq, n8n, dan Supabase vector database untuk kueri data spasial yang cerdas.",
        proj_desc6: "WebGIS analisis kesesuaian lahan budidaya tanaman semangka di Kab. Barru, dilengkapi fitur AI Chatbot untuk analisis dan pemantauan lahan.",
        proj_desc7: "Tool geoprocessing berbasis web untuk operasi spasial (merge, clip, union, buffer) langsung di browser. Mendukung upload data GeoJSON dan Shapefile ZIP, manajemen layer & symbology, serta beberapa pilihan basemap interaktif.",
        proj_desc8: "WebGIS perbandingan klasifikasi multi-temporal tutupan pesisir Barru–Pangkep (2020 vs 2025) berbasis citra satelit Sentinel-2 dan MapLibre GL JS dengan komparasi peta interaktif.",
        proj_desc9: "WebGIS analisis kesesuaian fisik lahan permukiman di Kabupaten Luwu berbasis integrasi GIS-AHP multi-kriteria dengan proyeksi luas-sama (LAEA) dan visualisasi interaktif.",
        proj_desc10: "WebGIS pemodelan kerentanan tanah longsor Kabupaten Luwu berbasis Random Forest (5-Fold Spatial Block CV, grid 60 m) dengan MapLibre GL JS, inspeksi piksel, dan analisis SHAP.",
        proj_desc11: "WebGIS analisis Daya Dukung dan Daya Tampung Lingkungan Hidup (D3TLH) Nasional 2025 untuk modul BCPI dan Karst-Gambut (IKG) berbasis Leaflet, mendukung upload SHP/GPKG/GeoJSON serta editor tabel lookup.",
        awards_heading: "Penghargaan",
        award_title1: "Gold Prize – ACRS 2025 (Asian Association on Remote Sensing)",
        award_desc1: "Diberikan untuk proyek \"WebGIS-Based GeoAI Application for Agricultural Land Governance in Barru Regency, South Sulawesi, Indonesia\" yang dipresentasikan pada 46th Asian Conference on Remote Sensing (ACRS 2025).",
        cert_heading: "Sertifikasi",
        cert_issuer1: "NASA Applied Remote Sensing Training (ARSET)",
        cert_title1: "Fundamentals of Remote Sensing",
        cert_date1: "10 November 2026",
        cert_desc1: "Pelatihan online gratis dari NASA ARSET tentang dasar-dasar penginderaan jauh: jenis orbit satelit, resolusi spasial, spektral, dan temporal, serta respons spektral berbagai permukaan Bumi.",
        cert_issuer2: "Kaggle Learn",
        cert_title2: "Geospatial Analysis",
        cert_date2: "10 November 2026",
        cert_desc2: "Kursus Python untuk analisis geospasial: GeoPandas, peta interaktif dengan Folium, sistem koordinat (CRS), geocoding, spatial join, dan analisis kedekatan (proximity).",
        cert_btn_view: "Lihat sertifikat",
        cert_btn_download: "Unduh file asli",
        contact_heading: "Hubungi Saya!",
        contact_sub: "Silakan hubungi saya melalui saluran komunikasi di bawah ini.",
        footer_text: "© 2026 GEOPHYSICS_LAB. Hak Cipta Dilindungi Undang-undang.",
        typed_strings: ['Sarjana Geofisika', 'Pengembang WebGIS', 'Arsitek Solusi AI', 'Analis Data Spasial'],
        chat_welcome: "<span class='text-secondary font-bold'>[SYS]:</span> Terminal siap. Ada yang bisa saya bantu terkait keahlian, proyek, atau pengalaman Herfiadi?",
        chat_suggest_1: "Apa saja proyek WebGIS Herfiadi?",
        chat_suggest_2: "Bagaimana latar belakang pendidikannya?",
        chat_suggest_3: "Bagaimana cara menghubungi Herfiadi?",
        chat_placeholder: "Kirim query...",
        side_home: "Home Base",
        side_about: "Dataset: Profil",
        side_skills: "Legend: Keahlian",
        side_experience: "Timeline: Pengalaman",
        side_projects: "Layers: Proyek",
        side_maps: "Maps: Jenis Peta",
        nav_running: "Lari",
        side_running: "Off-Duty: Lari",
        side_awards: "Sertifikasi",
        side_contact: "Hubungi",
        side_send: "KIRIM PESAN",
        side_linkedin: "LinkedIn",
        side_github: "GitHub",
        running_heading: "◉ OFF_DUTY: LARI",
        running_sub: "Kegiatan di luar layar",
        running_lead: "Lari sudah jadi bagian dari keseharian saya — bukan sekadar olahraga, tapi cara saya membersihkan pikiran setelah seharian di depan komputer. Dari putaran 7 km di sekitar kompleks sampai half marathon, setiap sesi punya ceritanya sendiri. Tiga rekaman di bawah ini hanya sebagian kecil dari jejak yang sudah saya tempuh.",
        run_01_title: "Lari 7 km",
        run_01_desc: "Rute pendek berbentuk lintasan tertutup.",
        run_01_detail: "Geometri: polyline loop · Sumber: Strava (GPS) · Kategori: jarak menengah",
        run_02_title: "Half Marathon",
        run_02_desc: "Setengah maraton lewat jalur berpohon yang teduh.",
        run_02_detail: "Geometri: polyline · Sumber: Strava (GPS) · Kategori: half marathon",
        run_03_title: "Half Marathon — Rute Hati",
        run_03_desc: "Lintasan GPS-nya kebetulan membentuk hati.",
        run_03_detail: "Geometri: polyline loop · Sumber: Strava (GPS) · Kategori: half marathon",
        run_stat_dist: "Jarak",
        run_stat_time: "Waktu",
        run_stat_pace: "Pace /km",
        run_btn_detail: "Lihat data",
        run_btn_close: "Tutup"
    },
    en: {
        nav_home: "Home",
        nav_about: "About",
        nav_skills: "Skills",
        nav_experience: "Experience",
        nav_projects: "Projects",
        nav_maps: "Maps",
        nav_awards: "Certifications",
        nav_contact: "Contact",
        hero_hello: "Hello, I'm",
        hero_im: "And I'm a",
        hero_desc: "I hold a Bachelor's degree (S.Si) in Geophysics with a strong interest in Geoinformatics, WebGIS development, and Artificial Intelligence integration. I'm passionate about building scalable spatial data solutions.",
        btn_cv: "Download CV",
        btn_projects: "View Projects",
        about_heading: "◉ DATASET_01: PROFILE",
        about_desc: "I have experience in designing and developing WebGIS platforms equipped with AI-based chatbots for various use cases. I am proficient in utilizing modern GIS technologies for processing and presenting spatial data. As a Geophysics graduate (S.Si) from Hasanuddin University with a GPA of 3.81, my commitment lies in continuously developing innovative solutions at the intersection of GIS and Artificial Intelligence.",
        about_edu_title: "EDUCATION",
        about_edu_val: "Geophysics",
        about_edu_inst: "Hasanuddin University",
        about_loc_title: "LOCATION",
        about_loc_val: "Makassar, Indonesia",
        about_loc_tz: "Central Indonesia Time",
        skills_heading: "◉ LEGEND: SKILLS",
        skills_cat1: "WebGIS & Spatial Data",
        skills_item1: "GIS Software: ArcMap/ArcGIS, QGIS",
        skills_item2: "WebGIS Development (Flask, Leaflet, Folium)",
        skills_item3: "Spatial Analysis: Overlay, Buffer, Interpolation, Raster Analysis, Terrain Analysis, Suitability Analysis",
        skills_item4: "Geospatial Machine Learning for Land Suitability Modeling",
        skills_cat2: "Software & AI",
        skills_item5: "Python Programming for GIS (GeoPandas, Rasterio, GDAL, PyGMT)",
        skills_item6: "AI Chatbot Integration (RAG, n8n, Supabase)",
        skills_item7: "Database Management (PostgreSQL/PostGIS, MySQL)",
        skills_item8: "UI/UX Development for GIS Applications",
        skills_cat4: "Field Survey & Mapping Support",
        skills_item11: "Drone / UAV Survey Assistance (Field Prep & Flight Mission)",
        skills_item12: "GNSS Geodetic Receiver Setup (Base & Rover)",
        skills_item13: "Land Inventory & Verification Field Survey (HPL)",
        skills_item14: "Spatial Data Topology Correction & Editing (Python & QGIS)",
        skills_cat3: "Languages",
        skills_item9: "Indonesian — Native",
        skills_item10: "English — Upper-Intermediate (CEFR, EF SET)",
        exp_heading: "◉ TIMELINE: EXPERIENCE",
        exp_date0: "2026",
        exp_title0: "Survey & Mapping Assistant",
        exp_subtitle0: "HPL Transmigration Land Inventory & Verification Team, West Papua",
        exp_desc0: "• Conducted field surveys and mapping to support inventory and verification of transmigration land (HPL) in West Papua Province.<br>• Assisted drone survey operations by supporting field preparation and observing the execution of pre-planned flight missions.<br>• Assisted GNSS geodetic field surveys by setting up base and rover units; data processing was handled by the technical team.<br>• Edited and updated 2024 land cover shapefiles (polygon cut and merge) and developed a Python script to correct topology errors (overlaps and gaps).",
        exp_date1: "2025",
        exp_title1: "Junior Web Developer",
        exp_desc1: "• Developed WebGIS platforms: GeoAI Barru, Geopangansidrap, and Sijagung.<br>• Implemented AI chatbot features via n8n and Supabase to enhance interactivity.<br>• Managed spatial data with PostgreSQL/PostGIS and MySQL.<br>• Improved UI/UX for GIS applications using Leaflet and Folium.",
        exp_date2: "2025",
        exp_title2: "GIS Transmission Planning Intern",
        exp_subtitle2: "UPT PLN Makassar",
        exp_desc2: "• Developed a spatial distribution map of High-Voltage Transmission Towers (SUTT) in Makassar City.<br>• Created a landslide susceptibility map for each SUTT location.",
        exp_date3: "2025",
        exp_title3: "Field Surveyor",
        exp_subtitle3: "Hasanuddin University – LPPM Witaris",
        exp_desc3: "• Conducted field surveys to map agricultural farmer groups (POKTAN) using geospatial data collection techniques.<br>• Collected and validated spatial and attribute data for each mapped area.",
        exp_date4: "2024",
        exp_title4: "Data Entry Intern",
        exp_subtitle4: "Kedaireka MBKM, Kabupaten Barru",
        exp_desc4: "• Collaborated with the Barru Regency Government under the Kedaireka MBKM program to develop a WebGIS platform for agricultural land suitability analysis.<br>• Assisted in building an interactive WebGIS system to support local stakeholders in agricultural resource efficiency and land-use decision-making.<br>• Contributed to spatial and attribute data entry, organization, and verification within the platform.",
        proj_heading: "◉ LAYERS: LATEST PROJECTS",
        proj_desc1: "Geospatial platform featuring an AI analysis layer and interactive map elements.",
        proj_desc2: "WebGIS platform for agricultural mapping and food security analysis.",
        proj_desc3: "Agricultural WebGIS tailored for tracking and monitoring corn production.",
        proj_desc4: "Workshop management web application with Admin/Mechanic roles, POS workflow, and inventory management.",
        proj_desc5: "Integration of Groq API, n8n, and Supabase vector database for intelligent spatial data queries.",
        proj_desc6: "WebGIS for watermelon cultivation suitability analysis in Barru Regency, equipped with an AI Chatbot for agricultural monitoring and analysis.",
        proj_desc7: "Web-based geoprocessing tool for spatial operations (merge, clip, union, buffer) directly in the browser. Supports GeoJSON and Shapefile ZIP uploads, layer & symbology management, and multiple interactive basemaps.",
        proj_desc8: "Multi-temporal coastal land cover classification WebGIS for Barru–Pangkep (2020 vs 2025) powered by Sentinel-2 satellite imagery and MapLibre GL JS with interactive map comparison.",
        proj_desc9: "WebGIS for settlement land suitability analysis in Luwu Regency based on multi-criteria GIS-AHP modeling with equal-area projection (LAEA) and interactive map visualization.",
        proj_desc10: "Landslide susceptibility WebGIS for Luwu Regency powered by Random Forest (5-Fold Spatial Block CV, 60 m grid) with MapLibre GL JS, pixel inspection, and SHAP feature importance.",
        proj_desc11: "National Environmental Carrying Capacity (D3TLH) 2025 WebGIS for BCPI and Karst-Peatland (IKG) spatial analysis built with Leaflet, supporting SHP/GPKG/GeoJSON uploads and an interactive lookup table editor.",
        awards_heading: "Awards",
        award_title1: "Gold Prize – ACRS 2025 (Asian Association on Remote Sensing)",
        award_desc1: "Awarded for the project \"WebGIS-Based GeoAI Application for Agricultural Land Governance in Barru Regency, South Sulawesi, Indonesia\" presented at the 46th Asian Conference on Remote Sensing (ACRS 2025).",
        cert_heading: "Certifications",
        cert_issuer1: "NASA Applied Remote Sensing Training (ARSET)",
        cert_title1: "Fundamentals of Remote Sensing",
        cert_date1: "10 November 2026",
        cert_desc1: "Free online training from NASA ARSET covering the fundamentals of remote sensing: satellite orbit types, spatial, spectral, and temporal resolution, and the spectral response of different Earth surfaces.",
        cert_issuer2: "Kaggle Learn",
        cert_title2: "Geospatial Analysis",
        cert_date2: "10 November 2026",
        cert_desc2: "Python course on geospatial analysis: GeoPandas, interactive maps with Folium, coordinate reference systems, geocoding, spatial joins, and proximity analysis.",
        cert_btn_view: "View certificate",
        cert_btn_download: "Download original",
        contact_heading: "Contact Me!",
        contact_sub: "Please feel free to contact me through the communication channels below.",
        footer_text: "© 2026 GEOPHYSICS_LAB. All Rights Reserved.",
        typed_strings: ['Geophysics Graduate', 'WebGIS Developer', 'AI Solutions Architect', 'Spatial Data Analyst'],
        chat_welcome: "<span class='text-secondary font-bold'>[SYS]:</span> Terminal ready. How can I assist with your spatial data exploration?",
        chat_suggest_1: "What WebGIS projects has Herfiadi built?",
        chat_suggest_2: "What is his educational background?",
        chat_suggest_3: "How can I contact Herfiadi?",
        chat_placeholder: "Enter query...",
        side_home: "Home Base",
        side_about: "Dataset: Profile",
        side_skills: "Legend: Skills",
        side_experience: "Timeline: Experience",
        side_projects: "Layers: Projects",
        side_maps: "Maps: Map Types",
        nav_running: "Running",
        side_running: "Off-Duty: Running",
        side_awards: "Certifications",
        side_contact: "Connect",
        side_send: "SEND MESSAGE",
        side_linkedin: "LinkedIn",
        side_github: "GitHub",
        running_heading: "◉ OFF_DUTY: RUNNING",
        running_sub: "Outside the screen",
        running_lead: "Running has become part of my daily routine — not just exercise, but a way to clear my head after long hours in front of the screen. From 7 km loops to half marathons, every session has its own story. These three recordings are just a small part of the trail I've covered.",
        run_01_title: "7 km Run",
        run_01_desc: "A short closed-loop route.",
        run_01_detail: "Geometry: polyline loop · Source: Strava (GPS) · Category: mid distance",
        run_02_title: "Half Marathon",
        run_02_desc: "A half marathon along a shaded tree-lined path.",
        run_02_detail: "Geometry: polyline · Source: Strava (GPS) · Category: half marathon",
        run_03_title: "Half Marathon — Heart Route",
        run_03_desc: "The GPS trace accidentally formed a heart shape.",
        run_03_detail: "Geometry: polyline loop · Source: Strava (GPS) · Category: half marathon",
        run_stat_dist: "Distance",
        run_stat_time: "Time",
        run_stat_pace: "Pace /km",
        run_btn_detail: "View data",
        run_btn_close: "Close"
    },
    jp: {
        nav_home: "ホーム",
        nav_about: "私について",
        nav_skills: "スキル",
        nav_experience: "経歴",
        nav_projects: "プロジェクト",
        nav_maps: "マップ",
        nav_awards: "認定・資格",
        nav_contact: "連絡先",
        hero_hello: "こんにちは、私の名前は",
        hero_im: "私は",
        hero_desc: "私は地球物理学の学士号（S.Si）を取得しており、地球情報学、WebGIS開発、人工知能の統合に強い関心を持っています。効率的な空間データソリューションの構築に情熱を注いでいます。",
        btn_cv: "経歴書をダウンロード",
        btn_projects: "プロジェクト表示",
        about_heading: "◉ DATASET_01: プロフィール",
        about_desc: "私は様々な用途に応じたAIチャットボットを備えたWebGISプラットフォームの設計および開発の経験があります。空間データの処理と提示のための最新のGIS技術の活用に熟練しています。ハサヌディン大学をGPA 3.81で卒業した地球物理学（S.Si）の学位を背景に、GISと人工知能の交差点で革新的なソリューションを開発し続けることに取り組んでいます。",
        about_edu_title: "学歴",
        about_edu_val: "地球物理学",
        about_edu_inst: "ハサヌディン大学",
        about_loc_title: "所在地",
        about_loc_val: "マカッサル、インドネシア",
        about_loc_tz: "中部インドネシア時間",
        skills_heading: "◉ LEGEND: スキル",
        skills_cat1: "WebGIS & 空間データ",
        skills_item1: "GISソフトウェア: ArcMap/ArcGIS, QGIS",
        skills_item2: "WebGIS開発 (Flask, Leaflet, Folium)",
        skills_item3: "空間解析: オーバーレイ、バッファ、内挿、ラスター解析、地形解析 (Terrain Analysis), 適性分析 (Suitability Analysis)",
        skills_item4: "土地適性モデリングのための地理空間機械学習",
        skills_cat2: "ソフトウェア & AI",
        skills_item5: "GIS用Pythonプログラミング (GeoPandas, Rasterio, GDAL, PyGMT)",
        skills_item6: "AIチャットボット統合 (RAG, n8n, Supabase)",
        skills_item7: "データベース管理 (PostgreSQL/PostGIS, MySQL)",
        skills_item8: "GISアプリケーションのUI/UX開発",
        skills_cat4: "現地測量およびマッピング支援",
        skills_item11: "ドローン / UAV測量支援（準備および飛行ミッション）",
        skills_item12: "GNSS測地受信機の設置（基地局および移動局）",
        skills_item13: "移住地（HPL）目録作成・検証の現地調査",
        skills_item14: "空間トポロジー修正およびデータ編集 (Python & QGIS)",
        skills_cat3: "言語",
        skills_item9: "インドネシア語 — 母国語 (Native)",
        skills_item10: "英語 — 中上級 (CEFR, EF SET)",
        exp_heading: "◉ TIMELINE: 経歴",
        exp_date0: "2026",
        exp_title0: "測量およびマッピングアシスタント (Survey & Mapping Assistant)",
        exp_subtitle0: "西パプア州HPL移住地目録・検証チーム",
        exp_desc0: "• 西パプア州における移住地（HPL）の目録作成および検証を支援するための現地測量とマッピングを実施。<br>• 現場の準備および事前飛行ミッションの監視を通じてドローン測量業務をサポート。<br>• 基準点へのGNSS基地局および移動局の設置を支援（データ処理は技術チームが担当）。<br>• 2024年の土地被覆シェープファイルの編集・更新（ポリゴンの分割・結合）、および空間トポロジーエラー（重複や隙間）を修正するPythonスクリプトを開発。",
        exp_date1: "2025",
        exp_title1: "ジュニアWeb開発者",
        exp_desc1: "• WebGISプラットフォーム「GeoAI Barru」「Geopangansidrap」「Sijagung」の開発。<br>• ユーザー対話性を向上させるためのn8nおよびSupabaseを介したAIチャットボット機能の実装。<br>• PostgreSQL/PostGISとMySQLを使用した空間データの管理。<br>• LeafletとFoliumを使用したGISアプリケーションのUI/UXの改善。",
        exp_date2: "2025",
        exp_title2: "GIS送電計画インターン",
        exp_subtitle2: "UPT PLNマカッサル",
        exp_desc2: "• 各SUTT地点の地滑り感受性マップの作成。<br>• マカッサル市における高圧送電塔（SUTT）の空間分布図の作成。",
        exp_date3: "2025",
        exp_title3: "フィールドサーベイヤー",
        exp_subtitle3: "ハサヌディン大学 – LPPM Witaris",
        exp_desc3: "• 地理空間データ収集技術を使用した農業農家グループ（POKTAN）のマッピングのための現地調査。<br>• マッピングされた各領域の空間および属性データの収集と検証。",
        exp_date4: "2024",
        exp_title4: "データ入力インターン",
        exp_subtitle4: "Kedaireka MBKM、バル県",
        exp_desc4: "• 農業適地分析のためのWebGISプラットフォーム開発に向け、Kedaireka MBKMプログラムのもとでバル県政府と協働。<br>• 農業資源の効率化および土地利用の意思決定において、地域のステークホルダーを支援するインタラクティブなWebGISシステムの構築を補助。<br>• プラットフォーム内における空間および属性データの入力、整理、検証に貢献。",
        proj_heading: "◉ LAYERS: 最新のプロジェクト",
        proj_desc1: "AI分析レイヤーとインタラクティブなマップ要素を備えた地理空間プラットフォーム。",
        proj_desc2: "農業マッピングと食料安全保障分析のためのWebGISプラットフォーム。",
        proj_desc3: "トウモロコシ生産の追跡と監視に特化した農業WebGIS。",
        proj_desc4: "管理者/メカニックの役割、POSワークフロー、在庫管理を備えたワークショップ管理Webアプリケーション。",
        proj_desc5: "高度な空間データクエリ用のGroq API、n8n、およびSupabaseベクターデータベースの統合。",
        proj_desc6: "バル県のスイカ栽培適性分析用WebGIS。農地監視と分析を支援するAIチャットボット機能を搭載。",
        proj_desc7: "ブラウザ上で直接空間操作（マージ、クリップ、ユニオン、バッファ）を行うためのWebベースの地理処理ツール。GeoJSONやShapefile ZIPのアップロード、レイヤーとシンボルの管理、複数のインタラクティブなベースマップをサポートします。",
        proj_desc8: "Sentinel-2衛星画像とMapLibre GL JSを活用し、バル〜パンケップ沿岸域の被覆分類（2020年 vs 2025年）を比較するマルチテンポラルWebGISプラットフォーム。",
        proj_desc9: "多基準GIS-AHPモデリングと等面積投影（LAEA）に基づく、ルウ県における居住適地分析のためのインタラクティブWebGISプラットフォーム。",
        proj_desc10: "ランダムフォレスト（5分割空間ブロックCV、60mグリッド）によるルウ県の地滑り感受性モデリングWebGIS。MapLibre GL JS、ピクセル検査、SHAP特徴量重要度分析を搭載。",
        proj_desc11: "Leafletベースの2025年インドネシア国家環境収容力（D3TLH）WebGIS。BCPIおよびカルスト・泥炭地（IKG）の空間解析に対応し、SHP/GPKG/GeoJSONのアップロードやルックアップテーブル編集機能を搭載。",
        awards_heading: "受賞歴",
        award_title1: "ゴールドプライズ（最優秀賞） – ACRS 2025 (アジア遠隔探査協会)",
        award_desc1: "第46回アジア遠隔探査会議（ACRS 2025）にて発表されたプロジェクト「WebGIS-Based GeoAI Application for Agricultural Land Governance in Barru Regency, South Sulawesi, Indonesia」に対して授与されました。",
        cert_heading: "修了証・認定",
        cert_issuer1: "NASA Applied Remote Sensing Training (ARSET)",
        cert_title1: "Fundamentals of Remote Sensing",
        cert_date1: "2026年11月10日",
        cert_desc1: "NASA ARSETによる無料オンライン研修。衛星軌道の種類、空間・分光・時間分解能、地表の分光反射特性など、リモートセンシングの基礎を網羅。",
        cert_issuer2: "Kaggle Learn",
        cert_title2: "Geospatial Analysis",
        cert_date2: "2026年11月10日",
        cert_desc2: "地理空間分析のためのPythonコース。GeoPandas、Foliumを用いたインタラクティブマップ、座標参照系（CRS）、ジオコーディング、空間結合（Spatial Join）、近接性分析を習得。",
        cert_btn_view: "修了証を見る",
        cert_btn_download: "原本をダウンロード",
        contact_heading: "お問い合わせ",
        contact_sub: "以下の連絡先からお気軽にお問い合わせください。",
        footer_text: "© 2026 GEOPHYSICS_LAB. All Rights Reserved.",
        typed_strings: ['地球物理学卒業生', 'WebGIS 開発者', 'AI ソリューションアーキテクト', '空間データ アナリスト'],
        chat_welcome: "<span class='text-secondary font-bold'>[SYS]:</span> ターミナル準備完了。空間データの探索をどのようにサポートできますか？",
        chat_suggest_1: "ヘルフィアディはどのようなWebGISプロジェクトを構築しましたか？",
        chat_suggest_2: "彼の学歴はどうなっていますか？",
        chat_suggest_3: "ヘルフィアディに連絡するにはどうすればいいですか？",
        chat_placeholder: "クエリを入力...",
        side_home: "ホームベース",
        side_about: "データセット: プロフィール",
        side_skills: "凡例: スキル",
        side_experience: "タイムライン: 経歴",
        side_projects: "レイヤー: プロジェクト",
        side_maps: "マップ: 地図種類",
        nav_running: "ランニング",
        side_running: "趣味: ランニング",
        side_awards: "認定・資格",
        side_contact: "コネクト",
        side_send: "メッセージ送信",
        side_linkedin: "LinkedIn",
        side_github: "GitHub",
        running_heading: "◉ OFF_DUTY: ランニング",
        running_sub: "スクリーンの外の活動",
        running_lead: "ランニングは私の日課の一部になっています。7kmのループからハーフマラソンまで、それぞれのセッションに独自のストーリーがあります。以下の3つの記録は、これまで歩んできた道のりのほんの一部です。",
        run_01_title: "7km ラン",
        run_01_desc: "閉じたループコースの短いラン。",
        run_01_detail: "ジオメトリ: ポリラインループ · ソース: Strava (GPS) · カテゴリ: 中距離",
        run_02_title: "ハーフマラソン",
        run_02_desc: "木陕の涅しい道を走るハーフマラソン。",
        run_02_detail: "ジオメトリ: ポリライン · ソース: Strava (GPS) · カテゴリ: ハーフマラソン",
        run_03_title: "ハーフマラソン — ハートルート",
        run_03_desc: "GPSの軌跡が偶然ハートの形を描いた。",
        run_03_detail: "ジオメトリ: ポリラインループ · ソース: Strava (GPS) · カテゴリ: ハーフマラソン",
        run_stat_dist: "距離",
        run_stat_time: "タイム",
        run_stat_pace: "ペース /km",
        run_btn_detail: "データを見る",
        run_btn_close: "閉じる"
    },
    zh: {
        nav_home: "首页",
        nav_about: "关于",
        nav_skills: "技能",
        nav_experience: "经历",
        nav_projects: "项目",
        nav_maps: "地图",
        nav_awards: "专业认证",
        nav_contact: "联系",
        hero_hello: "你好，我是",
        hero_im: "我是一名",
        hero_desc: "我持有地球物理学学士学位（S.Si），对地理信息学、WebGIS 开发及人工智能集成有浓厚兴趣。我致力于构建高效且可扩展的空间数据解决方案。",
        btn_cv: "下载简历",
        btn_projects: "查看项目",
        about_heading: "◉ 数据集_01: 个人简介",
        about_desc: "我拥有为各类需求设计和开发集成 AI 聊天机器人的 WebGIS 平台的丰富经验，熟练运用现代 GIS 技术进行空间数据的处理与可视化呈现。作为哈萨努丁大学地球物理学（S.Si）毕业生，GPA 3.81，我致力于持续探索 GIS 与人工智能交叉领域的创新解决方案。",
        about_edu_title: "教育背景",
        about_edu_val: "地球物理学",
        about_edu_inst: "哈萨努丁大学",
        about_loc_title: "所在地",
        about_loc_val: "望加锡，印度尼西亚",
        about_loc_tz: "印度尼西亚中部时间",
        skills_heading: "◉ 图例: 技能",
        skills_cat1: "WebGIS 与空间数据",
        skills_item1: "GIS 软件：ArcMap/ArcGIS、QGIS",
        skills_item2: "WebGIS 开发（Flask、Leaflet、Folium）",
        skills_item3: "空间分析：叠加分析、缓冲区、插值、栅格分析、地形分析、适宜性分析",
        skills_item4: "面向土地适宜性建模的地理空间机器学习",
        skills_cat2: "软件与人工智能",
        skills_item5: "面向 GIS 的 Python 编程（GeoPandas、Rasterio、GDAL、PyGMT）",
        skills_item6: "AI 聊天机器人集成（RAG、n8n、Supabase）",
        skills_item7: "数据库管理（PostgreSQL/PostGIS、MySQL）",
        skills_item8: "GIS 应用 UI/UX 开发",
        skills_cat4: "野外调查与测绘支持",
        skills_item11: "无人机/UAV 测绘支持（现场准备与飞行任务监控）",
        skills_item12: "GNSS 大地测量接收机架设（基准站与流动站）",
        skills_item13: "移民安置地（HPL）清查与核实野外调查",
        skills_item14: "空间拓扑检查修正与数据编辑（Python & QGIS）",
        skills_cat3: "语言能力",
        skills_item9: "印度尼西亚语 — 母语",
        skills_item10: "英语 — 中高级（CEFR, EF SET）",
        exp_heading: "◉ 时间轴: 工作经历",
        exp_date0: "2026",
        exp_title0: "测量与制图助理 (Survey & Mapping Assistant)",
        exp_subtitle0: "西巴布亚省 HPL 移民土地清查与核实团队",
        exp_desc0: "• 开展野外测绘工作，支持西巴布亚省移民土地（HPL）的清查与核实。<br>• 协助无人机航测作业，包括前期准备与预定飞行任务监控。<br>• 协助架设 GNSS 大地测量基准站与流动站（数据处理由技术团队负责）。<br>• 编辑更新 2024 年土地覆被 Shapefile（多边形切割与合并），并开发 Python 脚本自动修复空间拓扑错误（重叠与缝隙）。",
        exp_date1: "2025",
        exp_title1: "初级 Web 开发工程师",
        exp_desc1: "• 开发 WebGIS 平台：GeoAI Barru、Geopangansidrap 和 Sijagung。<br>• 通过 n8n 和 Supabase 实现 AI 聊天机器人功能，提升用户交互体验。<br>• 使用 PostgreSQL/PostGIS 和 MySQL 进行空间数据管理。<br>• 借助 Leaflet 和 Folium 优化 GIS 应用的 UI/UX。",
        exp_date2: "2025",
        exp_title2: "GIS 输电规划实习生",
        exp_subtitle2: "UPT PLN 望加锡",
        exp_desc2: "• 制作望加锡市高压输电塔（SUTT）空间分布图。<br>• 为各 SUTT 站点创建山体滑坡易发性评估地图。",
        exp_date3: "2025",
        exp_title3: "野外测量员",
        exp_subtitle3: "哈萨努丁大学 – LPPM Witaris",
        exp_desc3: "• 运用地理空间数据采集技术开展农业农户群组（POKTAN）野外调查与制图。<br>• 针对每个制图区域收集并验证空间数据与属性数据。",
        exp_date4: "2024",
        exp_title4: "数据录入实习生",
        exp_subtitle4: "Kedaireka MBKM，巴鲁县",
        exp_desc4: "• 在 Kedaireka MBKM 计划框架下与巴鲁县政府合作，开发农业用地适宜性分析 WebGIS 平台。<br>• 协助构建交互式 WebGIS 系统，支持当地利益相关方优化农业资源配置与土地利用决策。<br>• 参与平台内空间及属性数据的录入、整理与核实工作。",
        proj_heading: "◉ 图层: 最新项目",
        proj_desc1: "集成 AI 分析图层与交互式地图元素的地理空间平台。",
        proj_desc2: "用于农业制图和粮食安全分析的 WebGIS 平台。",
        proj_desc3: "专为玉米生产追踪与监测设计的农业 WebGIS。",
        proj_desc4: "具备管理员/技师角色、POS 收银工作流及库存管理功能的汽修门店管理 Web 应用。",
        proj_desc5: "集成 Groq API、n8n 和 Supabase 向量数据库，实现智能化空间数据查询。",
        proj_desc6: "巴鲁县西瓜种植适宜性分析 WebGIS，内置 AI 聊天机器人，支持农业监测与分析。",
        proj_desc7: "基于Web的地理处理工具，直接在浏览器中进行空间操作（合并、裁剪、联合、缓冲区）。支持上传 GeoJSON 和 Shapefile ZIP、图层与符号系统管理以及多种交互式底图。",
        proj_desc8: "基于 Sentinel-2 卫星影像与 MapLibre GL JS 的巴鲁—潘凯普海岸覆盖分类（2020 vs 2025）多时相时空对比交互式 WebGIS 平台。",
        proj_desc9: "基于多准则 GIS-AHP 空间分析与等面积投影（LAEA）的卢武县居住用地适宜性评估交互式 WebGIS 平台。",
        proj_desc10: "基于随机森林（5折空间分块交叉验证，60米栅格）的卢武县山体滑坡易发性 WebGIS 平台，集成 MapLibre GL JS、像元属性查询与 SHAP 特征重要性分析。",
        proj_desc11: "基于 Leaflet 的 2025 年印尼国家环境承载力（D3TLH）WebGIS 平台，支持 BCPI 与喀斯特—泥炭地（IKG）空间分析、SHP/GPKG/GeoJSON 上传以及交互式查表编辑器。",
        awards_heading: "奖项与荣誉",
        award_title1: "金奖 – ACRS 2025（亚洲遥感协会）",
        award_desc1: "凭借项目 \"WebGIS-Based GeoAI Application for Agricultural Land Governance in Barru Regency, South Sulawesi, Indonesia\" 在第 46 届亚洲遥感大会（ACRS 2025）上荣获金奖。",
        cert_heading: "专业认证",
        cert_issuer1: "NASA Applied Remote Sensing Training (ARSET)",
        cert_title1: "Fundamentals of Remote Sensing",
        cert_date1: "2026年11月10日",
        cert_desc1: "NASA ARSET 免费在线培训，涵盖遥感基础知识：卫星轨道类型、空间/光谱/时间分辨率以及不同地表特征的光谱反射特性。",
        cert_issuer2: "Kaggle Learn",
        cert_title2: "Geospatial Analysis",
        cert_date2: "2026年11月10日",
        cert_desc2: "地理空间分析 Python 课程：涵盖 GeoPandas、Folium 交互式地图、坐标参考系（CRS）、地理编码、空间连接（Spatial Join）以及邻近性分析。",
        cert_btn_view: "查看证书",
        cert_btn_download: "下载原件",
        contact_heading: "联系我！",
        contact_sub: "欢迎通过以下渠道与我取得联系。",
        footer_text: "© 2026 GEOPHYSICS_LAB. 版权所有。",
        typed_strings: ['地球物理学毕业生', 'WebGIS 开发工程师', 'AI 解决方案架构师', '空间数据分析师'],
        chat_welcome: "<span class='text-secondary font-bold'>[SYS]:</span> 终端已就绪。请问有什么关于 Herfiadi 的技能、项目或经历想了解的吗？",
        chat_suggest_1: "Herfiadi 开发了哪些 WebGIS 项目？",
        chat_suggest_2: "他的教育背景是什么？",
        chat_suggest_3: "如何联系 Herfiadi？",
        chat_placeholder: "输入查询...",
        side_home: "首页基地",
        side_about: "数据集: 个人简介",
        side_skills: "图例: 技能",
        side_experience: "时间轴: 工作经历",
        side_projects: "图层: 最新项目",
        side_maps: "地图: 地图类型",
        nav_running: "跑步",
        side_running: "业余: 跑步",
        side_awards: "专业认证",
        side_contact: "联系",
        side_send: "发送消息",
        side_linkedin: "LinkedIn",
        side_github: "GitHub",
        running_heading: "◉ OFF_DUTY: 跑步",
        running_sub: "屏幕之外的活动",
        running_lead: "跑步已成为我日常生活的一部分——不仅仅是运动，更是我在长时间盯着屏幕后放空思绪的方式。从 7 公里的绕圈到半程马拉松，每次跑步都有它自己的故事。以下三条记录只是我留下的足迹中的一小部分。",
        run_01_title: "7 公里跑",
        run_01_desc: "短距离闭合环线路线。",
        run_01_detail: "几何: 折线环 · 来源: Strava (GPS) · 类别: 中距离",
        run_02_title: "半程马拉松",
        run_02_desc: "沿绿阴小道跑完半程马拉松。",
        run_02_detail: "几何: 折线 · 来源: Strava (GPS) · 类别: 半程马拉松",
        run_03_title: "半程马拉松 — 心形路线",
        run_03_desc: "GPS 轨迹偶然形成了心形。",
        run_03_detail: "几何: 折线环 · 来源: Strava (GPS) · 类别: 半程马拉松",
        run_stat_dist: "距离",
        run_stat_time: "时间",
        run_stat_pace: "配速 /km",
        run_btn_detail: "查看数据",
        run_btn_close: "关闭"
    }
};

let typedInstance = null;

// --- Language Switcher Logic ---
function updateLanguage(lang) {
    const data = translations[lang];
    if (!data) return;

    // Update all static text with data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (data[key]) {
            el.innerHTML = data[key];
        }
    });

    // Update all placeholders with data-i18n-placeholder
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (data[key]) {
            el.placeholder = data[key];
        }
    });

    // Update Typed.js dynamically
    if (typedInstance) {
        typedInstance.destroy();
    }
    
    // Safety check for typing animation element
    if (document.querySelector('.multiple-text')) {
        typedInstance = new Typed('.multiple-text', {
            strings: data.typed_strings,
            typeSpeed: 50,
            backSpeed: 50,
            backDelay: 1000,
            loop: true
        });
    }

    // Save language preference
    localStorage.setItem('portfolio_lang', lang);
    document.documentElement.lang = lang;
}

const langSwitch = document.getElementById('lang-switch');
if (langSwitch) {
    langSwitch.addEventListener('change', (e) => {
        updateLanguage(e.target.value);
    });
}

// --- Theme Toggle Logic (Preserved for codebase stability, safely skipped if toggle icon is absent) ---
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

function updateTheme(isLight) {
    if (isLight) {
        body.classList.add('light-mode');
        if (themeToggle) themeToggle.classList.replace('bx-moon', 'bx-sun');
        localStorage.setItem('portfolio_theme', 'light');
    } else {
        body.classList.remove('light-mode');
        if (themeToggle) themeToggle.classList.replace('bx-sun', 'bx-moon');
        localStorage.setItem('portfolio_theme', 'dark');
    }
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const isLightMode = !body.classList.contains('light-mode');
        updateTheme(isLightMode);
    });
}

// Initialize Theme (Default: Light for Technical Cartography design style)
const savedTheme = localStorage.getItem('portfolio_theme') || 'light';
updateTheme(savedTheme === 'light');

// Initialize Language (Default: ID unless specified in localStorage)
const savedLang = localStorage.getItem('portfolio_lang') || 'id';
if (langSwitch) {
    langSwitch.value = savedLang;
}
updateLanguage(savedLang);

// --- Navigation & Animate on Scroll UI ---
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

if (menuIcon && navbar) {
    menuIcon.onclick = () => {
        menuIcon.classList.toggle('bx-x');
        navbar.classList.toggle('active');
    };
}

let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('nav a');

// --- Reusable Smooth Scroll Helper ---
function scrollToSection(targetId) {
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
    }
}
window.scrollToSection = scrollToSection;

// Bind smooth scroll to top navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        scrollToSection(targetId);
    });
});

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height) {
            // Update Top Navigation
            navLinks.forEach(links => {
                links.classList.remove('active');
                const linkSelector = 'nav a[href*=' + id + ']';
                const linkEl = document.querySelector(linkSelector);
                if (linkEl) {
                    linkEl.classList.add('active');
                }
            });

            // Update Sidebar Navigation
            const sidebarLinks = document.querySelectorAll('[id^="sidebar-link-"]');
            sidebarLinks.forEach(link => {
                link.classList.remove('bg-secondary/10', 'text-secondary');
                link.classList.add('text-on-surface-variant');
                if (link.getAttribute('id') === 'sidebar-link-' + id) {
                    link.classList.remove('text-on-surface-variant');
                    link.classList.add('bg-secondary/10', 'text-secondary');
                }
            });
        };
    });

    let header = document.querySelector('nav');
    if (header) {
        header.classList.toggle('sticky', window.scrollY > 100);
    }

    if (menuIcon && navbar) {
        menuIcon.classList.remove('bx-x');
        navbar.classList.remove('active');
    }
};

// --- Chatbot Logic (Configured for Stitch's new widget IDs) ---
const chatWindow = document.getElementById('ai-chat');
const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');
const chatMessages = document.getElementById('chat-messages');
const chatSuggestions = document.getElementById('chat-suggestions');

let chatHistory = [];

// Toggle Chat Window
function toggleChat() {
    if (chatWindow) {
        chatWindow.classList.toggle('hidden');
        if (!chatWindow.classList.contains('hidden')) {
            scrollToBottom();
        }
    }
}

// Scroll to bottom
function scrollToBottom() {
    if (chatMessages) {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
}

// Expose toggleChat to window so HTML onclick handlers can trigger it
window.toggleChat = toggleChat;

// Parse basic Markdown (bold, lists, links, paragraphs) into safe HTML
function parseMarkdown(text) {
    // 1. Escape HTML tags to prevent injection
    let html = text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");

    // 2. Inline Code: `code` -> <code>code</code>
    html = html.replace(/`(.*?)`/g, '<code style="background: rgba(22, 35, 46, 0.05); border: 1px solid rgba(22, 35, 46, 0.1); padding: 0.1rem 0.3rem; font-family: monospace; font-size: 0.9em; color: #A6673A;">$1</code>');

    // 3. Bold: **text** -> <strong>text</strong>
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

    // 4. Links: [text](url) -> <a href="$2" target="_blank" style="color: #A6673A; text-decoration: underline; font-weight: 600;">$1</a>
    html = html.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" style="color: #A6673A; text-decoration: underline; font-weight: 600; word-break: break-word;">$1</a>');

    // 5. Line-by-line parsing for lists and paragraphs
    const lines = html.split('\n');
    let inBulletList = false;
    let inNumList = false;
    let result = [];

    for (let i = 0; i < lines.length; i++) {
        let line = lines[i].trim();
        
        // Match bullet list (* or -)
        const bulletMatch = line.match(/^[\*\-]\s+(.*)$/);
        // Match numbered list (1., 2., etc.)
        const numListMatch = line.match(/^(\d+)\.\s+(.*)$/);

        if (bulletMatch) {
            if (inNumList) {
                result.push('</ol>');
                inNumList = false;
            }
            if (!inBulletList) {
                result.push('<ul style="margin-left: 1.15rem; margin-top: 0.35rem; margin-bottom: 0.35rem; list-style-type: disc; padding-left: 0;">');
                inBulletList = true;
            }
            result.push(`<li style="margin-bottom: 0.35rem; line-height: 1.5; word-break: break-word;">${bulletMatch[1]}</li>`);
        } else if (numListMatch) {
            if (inBulletList) {
                result.push('</ul>');
                inBulletList = false;
            }
            if (!inNumList) {
                result.push('<ol style="margin-left: 1.15rem; margin-top: 0.35rem; margin-bottom: 0.35rem; list-style-type: decimal; padding-left: 0;">');
                inNumList = true;
            }
            result.push(`<li style="margin-bottom: 0.35rem; line-height: 1.5; word-break: break-word;">${numListMatch[2]}</li>`);
        } else {
            if (inBulletList) {
                result.push('</ul>');
                inBulletList = false;
            }
            if (inNumList) {
                result.push('</ol>');
                inNumList = false;
            }
            
            if (line === '') {
                result.push('<div style="height: 0.5rem;"></div>');
            } else {
                result.push(`<p style="margin-bottom: 0.45rem; line-height: 1.5; word-break: break-word;">${line}</p>`);
            }
        }
    }

    if (inBulletList) result.push('</ul>');
    if (inNumList) result.push('</ol>');

    return result.join('');
}

// Append message
function appendMessage(sender, text) {
    if (!chatMessages) return;
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', `${sender}-message`, 'self-start', 'max-w-[92%]', 'p-3', 'border', 'font-label-data', 'text-xs', 'sm:text-[13px]', 'break-words', 'leading-relaxed');
    messageDiv.style.wordBreak = 'break-word';
    messageDiv.style.overflowWrap = 'anywhere';
    
    if (sender === 'bot') {
        messageDiv.classList.add('bg-[#16232e]/5', 'border-outline/10');
        messageDiv.innerHTML = parseMarkdown(text);
    } else {
        messageDiv.classList.replace('self-start', 'self-end');
        messageDiv.classList.add('bg-[#A6673A]/10', 'border-[#A6673A]/35', 'text-secondary');
        const paragraph = document.createElement('p');
        paragraph.textContent = text;
        paragraph.style.wordBreak = 'break-word';
        paragraph.style.overflowWrap = 'anywhere';
        messageDiv.appendChild(paragraph);
    }
    
    chatMessages.appendChild(messageDiv);
    scrollToBottom();
}

// Show Typing Indicator
function showTypingIndicator() {
    if (!chatMessages) return;
    const indicatorDiv = document.createElement('div');
    indicatorDiv.classList.add('message', 'bot-message', 'typing-indicator-container', 'self-start', 'bg-[#16232e]/5', 'border', 'border-outline/10', 'p-2');
    indicatorDiv.id = 'typing-indicator';
    
    indicatorDiv.innerHTML = `
        <div style="display: flex; gap: 4px; padding: 4px 8px;">
            <div style="width: 6px; height: 6px; background-color: #A6673A; border-radius: 50%; animation: bounce 1.4s infinite ease-in-out both;"></div>
            <div style="width: 6px; height: 6px; background-color: #A6673A; border-radius: 50%; animation: bounce 1.4s infinite ease-in-out both; animation-delay: 0.2s;"></div>
            <div style="width: 6px; height: 6px; background-color: #A6673A; border-radius: 50%; animation: bounce 1.4s infinite ease-in-out both; animation-delay: 0.4s;"></div>
        </div>
        <style>
            @keyframes bounce {
                0%, 80%, 100% { transform: scale(0); }
                40% { transform: scale(1.0); }
            }
        </style>
    `;
    chatMessages.appendChild(indicatorDiv);
    scrollToBottom();
}

// Remove Typing Indicator
function removeTypingIndicator() {
    const indicator = document.getElementById('typing-indicator');
    if (indicator) {
        indicator.remove();
    }
}

// Send message to serverless API
async function sendMessage(text) {
    if (!text.trim()) return;

    // Append user message
    appendMessage('user', text);
    if (chatInput) chatInput.value = '';
    
    // Hide suggestions after the first message
    if (chatSuggestions) chatSuggestions.style.display = 'none';

    // Show typing indicator
    showTypingIndicator();

    try {
        const activeLang = document.documentElement.lang || 'id';
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                message: text,
                history: chatHistory,
                language: activeLang
            })
        });

        removeTypingIndicator();

        if (!response.ok) {
            let errorMessage = 'Gagal terhubung ke asisten AI';
            try {
                const errorData = await response.json();
                if (errorData && errorData.error) {
                    errorMessage = errorData.error;
                }
            } catch (e) {}
            throw new Error(errorMessage);
        }

        const data = await response.json();
        
        // Append bot reply
        appendMessage('bot', data.reply);

        // Update history
        chatHistory.push({ role: 'user', content: text });
        chatHistory.push({ role: 'assistant', content: data.reply });

        // Keep history size small (last 6 messages)
        if (chatHistory.length > 12) {
            chatHistory = chatHistory.slice(-12);
        }

    } catch (error) {
        removeTypingIndicator();
        
        let displayError = 'Maaf, terjadi gangguan koneksi. Silakan coba lagi nanti atau hubungi Herfiadi secara langsung.';
        if (error.message.includes('Groq API Key is not configured')) {
            displayError = '<strong>Konfigurasi Diperlukan:</strong> Groq API Key belum dikonfigurasi di dashboard Vercel.<br><br>Silakan tambahkan environment variable <code>GROQ_API_KEY</code> di pengaturan proyek Vercel Anda, lalu lakukan redeploy.';
        } else if (error.message.includes('Groq API Error')) {
            displayError = `<strong>Groq API Error:</strong> ${error.message}`;
        }
        
        appendMessage('bot', displayError);
        console.error(error);
    }
}

// Form Submit
if (chatForm) {
    chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (chatInput) {
            const text = chatInput.value;
            sendMessage(text);
        }
    });
}

// Suggestions click handler
document.querySelectorAll('.suggestion-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const text = btn.textContent;
        sendMessage(text);
    });
});

// Technical console text effect
const logData = () => {
    const timestamp = new Date().toLocaleTimeString('en-GB', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
    console.log(`[${timestamp}] GEO_SYSTEM_IDLE: Awaiting spatial input...`);
};
setInterval(logData, 10000);
logData();

// --- Lightbox Modal Logic ---
const lightboxModal = document.getElementById('lightbox-modal');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxClose = document.getElementById('lightbox-close');

function openLightbox(src, alt, captionText) {
    if (lightboxModal && lightboxImg && lightboxCaption) {
        lightboxImg.src = src;
        lightboxImg.alt = alt;
        lightboxCaption.textContent = captionText || alt || "IMAGE_PREVIEW";
        lightboxModal.classList.remove('hidden');
        lightboxModal.classList.add('flex');
        document.body.style.overflow = 'hidden'; // Disable background scroll
    }
}

function closeLightbox() {
    if (lightboxModal) {
        lightboxModal.classList.remove('flex');
        lightboxModal.classList.add('hidden');
        document.body.style.overflow = ''; // Restore background scroll
    }
}

if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
}

if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
        if (e.target === lightboxModal) {
            closeLightbox();
        }
    });
}

window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeLightbox();
    }
});

// Expose openLightbox to window for inline onclick triggers
window.openLightbox = openLightbox;


// --- Running Section: "Lihat data" toggle ---
document.addEventListener('DOMContentLoaded', () => {
    function initRunToggles() {
        document.querySelectorAll('#running .run-toggle').forEach(btn => {
            if (btn._runInitialized) return;
            btn._runInitialized = true;
            btn.addEventListener('click', () => {
                const card = btn.closest('article');
                const detail = card.querySelector('.run-detail');
                const span = btn.querySelector('[data-i18n]');
                const isOpen = btn.getAttribute('aria-expanded') === 'true';
                if (isOpen) {
                    detail.classList.add('hidden');
                    btn.setAttribute('aria-expanded', 'false');
                    // re-apply current language label
                    const lang = document.getElementById('lang-switch') ? document.getElementById('lang-switch').value : 'id';
                    const t = translations[lang];
                    if (span && t) span.textContent = t['run_btn_detail'] || 'Lihat data';
                } else {
                    detail.classList.remove('hidden');
                    btn.setAttribute('aria-expanded', 'true');
                    const lang = document.getElementById('lang-switch') ? document.getElementById('lang-switch').value : 'id';
                    const t = translations[lang];
                    if (span && t) span.textContent = t['run_btn_close'] || 'Tutup';
                }
            });
        });
    }
    initRunToggles();

    // Also re-init when language changes so button text follows
    const langSwitch = document.getElementById('lang-switch');
    if (langSwitch) {
        langSwitch.addEventListener('change', () => {
            const lang = langSwitch.value;
            const t = translations[lang];
            if (!t) return;
            document.querySelectorAll('#running .run-toggle').forEach(btn => {
                const span = btn.querySelector('[data-i18n]');
                if (!span) return;
                const isOpen = btn.getAttribute('aria-expanded') === 'true';
                span.textContent = isOpen ? (t['run_btn_close'] || 'Close') : (t['run_btn_detail'] || 'View data');
            });
        });
    }
});
