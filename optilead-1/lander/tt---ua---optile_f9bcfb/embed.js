const translations = {
    en: {
        started: "Your video has already started",
        click_to_listen: "Click to listen"
    },
    ru: {
        started: "Ваше видео уже началось",
        click_to_listen: "Нажмите, чтобы слушать"
    },
    it: {
        started: "Il tuo video è già iniziato",
        click_to_listen: "Clicca per ascoltare"
    },
    ar: {
        started: "بدأ الفيديو الخاص بك بالفعل",
        click_to_listen: "انقر للاستماع"
    },
    es: {
        started: "Tu video ya ha comenzado",
        click_to_listen: "Haz clic para escuchar"
    },
    fr: {
        started: "Votre vidéo a déjà commencé",
        click_to_listen: "Cliquez pour écouter"
    },
    tr: {
        started: "Videonuz zaten başladı",
        click_to_listen: "Dinlemek için tıklayın"
    },
    ro: {
        started: "Videoclipul a început deja",
        click_to_listen: "Fă clic pentru a asculta"
    },
    ur: {
        started: "آپ کی ویڈیو پہلے ہی شروع ہو چکی ہے",
        click_to_listen: "سننے کے لیے کلک کریں"
    },
    th: {
        started: "วิดีโอของคุณเริ่มเล่นแล้ว",
        click_to_listen: "คลิกเพื่อฟัง"
    },
    uk: {
        started: "Ваше відео вже почалося",
        click_to_listen: "Натисніть, щоб слухати"
    },
    hi: {
        started: "आपका वीडियो पहले ही शुरू हो चुका है",
        click_to_listen: "सुनने के लिए क्लिक करें"
    },
    de: {
        started: "Dein Video hat bereits begonnen",
        click_to_listen: "Klicken Sie zum Anhören"
    },
    bn: {
        started: "আপনার ভিডিওটি ইতিমধ্যেই শুরু হয়েছে",
        click_to_listen: "শোনার জন্য ক্লিক করুন"
    },
    kk: {
        started: "Сіздің видеоңыз басталды",
        click_to_listen: "Тыңдау үшін басыңыз"
    },
    pl: {
        started: "Twój film już się rozpoczął",
        click_to_listen: "Kliknij, aby słuchać"
    },
    cs: {
        started: "Vaše video již začalo",
        click_to_listen: "Klikněte pro poslech"
    },
    ka: {
        started: "თქვენი ვიდეო უკვე დაწყებულია",
        click_to_listen: "დასაჭერად დააჭირეთ მოსასმენად"
    },
    da: {
        started: "Din video er allerede startet",
        click_to_listen: "Klik for at lytte"
    },
    lv: {
        started: "Jūsu video jau ir sācies",
        click_to_listen: "Noklikšķiniet, lai klausītos"
    },
    lt: {
        started: "Jūsų vaizdo įrašas jau prasidėjo",
        click_to_listen: "Spustelėkite, kad klausytumėtės"
    },
    hu: {
        started: "A videód már elindult",
        click_to_listen: "Kattints a hallgatáshoz"
    },
    bg: {
        started: "Вашето видео вече е започнало",
        click_to_listen: "Кликнете, за да слушате"
    },
    fi: {
        started: "Videosi on jo alkanut",
        click_to_listen: "Klikkaa kuunnellaksesi"
    },
    id: {
        started: "Video Anda sudah dimulai",
        click_to_listen: "Klik untuk mendengarkan"
    },
    el: {
        started: "Το βίντεό σας έχει ήδη ξεκινήσει",
        click_to_listen: "Κάντε κλικ για να ακούσετε"
    },
    tl: {
        started: "Nagsimula na ang iyong video",
        click_to_listen: "I-click upang makinig"
    },
    nl: {
        started: "Je video is al gestart",
        click_to_listen: "Klik om te luisteren"
    },
    bs: {
        started: "Vaš video je već počeo",
        click_to_listen: "Kliknite da slušate"
    },
    me: {
        started: "Vaš video je već počeo",
        click_to_listen: "Kliknite da slušate"
    },
    sr: {
        started: "Ваш видео је већ почео",
        click_to_listen: "Кликните да слушате"
    },
    pt: {
        started: "Seu vídeo já começou",
        click_to_listen: "Clique para ouvir"
    },
    az: {
        started: "Videonuz artıq başladı",
        click_to_listen: "Dinləmək üçün klikləyin"
    }
  };
  
  
  
  (function(){
    const CSS_ID = 'lv-widget-styles';
    if (!document.getElementById(CSS_ID)) {
      const s = document.createElement('style');
      s.id = CSS_ID;
      s.textContent = `
        .lv-wrapper { position: relative; width: 100%; min-height: 460px; background: #000; }
        .lv-wrapper video { position: absolute; top:0; left:0; width:100%; height:100%; object-fit: contain; }
        .lv-overlay { position:absolute; top:0; left:0; width:100%; height:100%;
          background: rgba(0,0,0,0.3); display:flex; justify-content:center; align-items:center;
          cursor:pointer; z-index:2; }
        .lv-play-icon { font-size:60px; color:#fff; border:2px solid #fff; border-radius:50%;
          width:90px; height:90px; display:flex; justify-content:center; align-items:center;
          text-align:center; line-height:85px; padding-left:5px; box-sizing:border-box;
          transition: transform 0.2s; }
        .lv-play-icon:hover { transform: scale(1.1); }
        .lv-form-wrapper { display:none; padding:20px; background:#f0f0f0; border-radius:5px; text-align:center; }
        .lv-form-wrapper img { max-width:600px; margin-bottom:15px; border-radius:5px; }
        .lv-form-wrapper p { margin-bottom:15px; font-size:1.1em; white-space:pre-wrap; }
        .lv-form-wrapper input { width:100%; padding:10px; margin-bottom:10px; border:1px solid #ccc; border-radius:4px; box-sizing:border-box; }
        .lv-form-wrapper button { width:100%; padding:12px; background:#0d6efd; color:#fff; border:none; border-radius:4px; cursor:pointer; font-size:1.2em; }
        .lv-form-wrapper .lv-feedback { margin-top:10px; }
      `;
      document.head.appendChild(s);
    }
  
    function detectLang(){
      const htmlLang = (document.documentElement.lang || '').toLowerCase().split('-')[0];
      if (typeof translations !== 'undefined' && translations[htmlLang]) return htmlLang;
      const navLang = (navigator.language || '').toLowerCase().split('-')[0];
      if (typeof translations !== 'undefined' && translations[navLang]) return navLang;
      return 'uk';
    }
  
    function mountLocalWidget(container){
      const src = container.getAttribute('data-src') || 'videos/video111.mp4';
      const langKey = detectLang();
      const lang = (typeof translations !== 'undefined' && translations[langKey]) ? translations[langKey] : {started:'', click_to_listen:''};
  
      const wrapper = document.createElement('div');
      wrapper.className = 'lv-wrapper';
  
      const video = document.createElement('video');
      video.setAttribute('playsinline', '');
      video.setAttribute('preload', 'metadata');
      video.muted = true;
  
      const source = document.createElement('source');
      source.src = src;
      source.type = 'video/mp4';
      video.appendChild(source);
  
      const overlay = document.createElement('div');
      overlay.className = 'lv-overlay';
      overlay.innerHTML = `
        <div style="
          display:flex; flex-direction:column; align-items:center; justify-content:center;
          text-align:center; color:white; font-family:sans-serif;
          background: rgba(0, 61, 91, 0.85);
          border: 1px solid white;
          padding: 22px 40px;
          border-radius: 8px;
        ">
          <div style="font-size: 20px; font-weight: bold; margin-bottom: 16px;">
            ${lang.started}
          </div>
          <div class="lv-play-icon" aria-label="Play">
            <svg width="38" height="38" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
              <path d="M8 5v14l11-7z"/>
            </svg>
          </div>
          <div style="font-size: 18px; font-weight: bold;">
            ${lang.click_to_listen}
          </div>
        </div>
      `;
  
      wrapper.appendChild(video);
      wrapper.appendChild(overlay);
  
      container.innerHTML = '';
      container.appendChild(wrapper);
  
      const start = () => {
        overlay.style.display = 'none';
        video.muted = false;
        video.play().catch(()=>{});
      };
      overlay.addEventListener('click', start);
      overlay.querySelector('.lv-play-icon').addEventListener('click', start);
  
      video.addEventListener('click', () => {
        if (video.paused) {
          overlay.style.display = 'none';
          video.play();
        } else {
          overlay.style.display = 'flex';
          video.pause();
        }
      });
  
      video.addEventListener('ended', () => {
        wrapper.style.display = 'none';
        if (typeof setEndVideo === 'function') {
          setEndVideo(); 
        }
      });
    }
  
    function boot(){
      document.querySelectorAll('.embedpvideo').forEach(mountLocalWidget);
    }
  
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', boot);
    } else {
      boot();
    }
  })();