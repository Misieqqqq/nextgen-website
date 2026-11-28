/* NextGen website — language switcher and mobile navigation.
   No tracking, no network requests, no cookies. The chosen language is
   remembered in localStorage only on the visitor's own device. */
(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.remove('no-js');

  var PL = {
    'meta.title': 'NextGen — niezależny launcher Minecraft: Java Edition (w trakcie rozwoju)',
    'meta.desc': 'NextGen to niezależny launcher i klient Minecraft: Java Edition w aktywnym rozwoju, ułatwiający grę z modami, integrację z serwerami i personalizację klienta. Nie jest oficjalnym produktem Minecraft.',
    'meta.privacyTitle': 'Prywatność — NextGen',
    'skip': 'Przejdź do treści',
    'nav.label': 'Główna nawigacja',
    'nav.menu': 'Menu',
    'nav.overview': 'Przegląd',
    'nav.features': 'Funkcje',
    'nav.security': 'Bezpieczeństwo',
    'nav.faq': 'FAQ',
    'nav.contact': 'Kontakt',
    'nav.lang': 'Język',
    'nav.home': 'NextGen — strona główna',

    'hero.status': 'W trakcie rozwoju',
    'hero.title': 'Nowa generacja doświadczeń w Minecraft.',
    'hero.lede': 'NextGen to niezależny launcher i klient Minecraft: Java Edition, który ma uprościć grę z modami, integrację z serwerami i personalizację klienta.',
    'hero.cta1': 'Poznaj NextGen',
    'hero.cta2': 'Dowiedz się o bezpieczeństwie',
    'hero.note': 'Wersja przedpremierowa · najpierw Windows · brak powiązań z Mojang i Microsoft',

    'about.eyebrow': 'O NextGen',
    'about.title': 'Niezależny launcher, tworzony z dbałością.',
    'about.p1': 'NextGen to niezależny launcher i klient firm trzecich dla Minecraft: Java Edition. Jest rozwijany przez niezależny zespół i nie jest powiązany, wspierany ani zatwierdzony przez Mojang Studios ani Microsoft.',
    'about.p2': 'Projekt jest w aktywnym rozwoju. Pierwsze wydanie planowane jest na system Windows. Skupiamy się na ułatwieniu gry z modami i konfiguracji pod konkretne serwery, z poszanowaniem własności konta Minecraft.',
    'about.l1': 'Niezależny projekt firm trzecich',
    'about.l2': 'Wymaga legalnego konta Minecraft: Java Edition',
    'about.l3': 'Windows jako pierwsza platforma docelowa',
    'about.l4': 'Obecnie w fazie przedpremierowej — jeszcze niedostępny do pobrania',

    'features.eyebrow': 'Obszary produktu',
    'features.title': 'Co tworzy NextGen.',
    'features.intro': 'Część fundamentów jest w aktywnym rozwoju, pozostałe elementy są zaplanowane. Żadna z poniższych funkcji nie jest jeszcze gotowa do użytku produkcyjnego.',
    'tag.dev': 'W rozwoju',
    'tag.planned': 'Planowane',
    'legend.dev': 'trwają prace nad fundamentami',
    'legend.planned': 'zaprojektowane, jeszcze niezaimplementowane',
    'f.launcher': 'Zarządzanie instancjami i usprawniona konfiguracja gry, dzięki którym osobne profile z modami pozostają uporządkowane.',
    'f.client': 'Dostosowywanie klienta i personalizacja HUD, oparte na loaderze modów Fabric.',
    'f.live': 'Kontrolowane, deklaratywne rozszerzenia interfejsu dostarczane przez serwery — projektowane tak, by ograniczały się do tego, na co klient wyraźnie pozwala, zamiast uruchamiać dowolny kod serwera.',
    'f.modsync': 'Synchronizacja modów dla konkretnych serwerów, aby dołączanie do serwera z modami wymagało mniej ręcznej konfiguracji.',
    'f.studio': 'Edytor wizualny pomagający twórcom serwerów projektować rozszerzenia interfejsu Live Engine.',
    'f.adaptive': 'Optymalizacja wydajności dopasowująca ustawienia do sprzętu gracza.',
    'f.trust': 'Funkcje bezpieczeństwa i weryfikacji treści dla pobieranych modów i treści dostarczanych przez serwery.',

    'sec.eyebrow': 'Uwierzytelnianie i bezpieczeństwo',
    'sec.title': 'Twoje konto Microsoft zostaje w Microsoft.',
    'sec.intro': 'Poniżej opisujemy planowany sposób działania uwierzytelniania. Produkcyjne uwierzytelnianie nie jest jeszcze zaimplementowane i oczekuje na zatwierdzenie dostępu do API Minecraft.',
    'sec.flowLabel': 'Planowany proces logowania',
    'sec.s1t': 'Oficjalne logowanie Microsoft',
    'sec.s1': 'NextGen otwiera własną stronę logowania Microsoft w przeglądarce systemowej, korzystając z OAuth 2.0 Authorization Code Flow z PKCE.',
    'sec.s2t': 'Bez zbierania haseł',
    'sec.s2': 'Dane logowania wpisujesz wyłącznie na stronie Microsoft. NextGen nigdy nie prosi o hasło do konta Microsoft, nie otrzymuje go ani nie przechowuje.',
    'sec.s3t': 'Weryfikacja własności',
    'sec.s3': 'Posiadanie Minecraft: Java Edition musi zostać zweryfikowane przez oficjalne usługi, zanim gra zostanie zainstalowana lub uruchomiona w wersji produkcyjnej.',
    'sec.s4t': 'Lokalne przechowywanie tokenów',
    'sec.s4': 'Tokeny uwierzytelniające mają być bezpiecznie przechowywane na Twoim urządzeniu.',
    'sec.commit': 'Nasze zobowiązania',
    'sec.c1': 'NextGen nigdy nie będzie zbierać haseł do kont Microsoft.',
    'sec.c2': 'NextGen nie będzie omijać weryfikacji posiadania Minecraft.',
    'sec.c3': 'NextGen nie będzie obsługiwać nieautoryzowanego („crackowanego”) uwierzytelniania kont.',
    'sec.c4': 'Produkcyjne uwierzytelnianie zostanie udostępnione dopiero po zatwierdzeniu API i implementacji.',
    'sec.fine': 'NextGen nie przeszedł zewnętrznego audytu bezpieczeństwa i nie posiada certyfikatów bezpieczeństwa. Będziemy rzetelnie opisywać nasze praktyki w miarę ich wdrażania.',

    'status.eyebrow': 'Stan rozwoju',
    'status.title': 'Wersja przedpremierowa, w aktywnym rozwoju.',
    'status.p': 'NextGen nie został jeszcze wydany. Nie ma publicznych wersji, a funkcje mogą się zmieniać w trakcie rozwoju. Projekt powstaje w nowoczesnym, natywnym stosie technologicznym:',
    'status.stack': 'Stos technologiczny',

    'faq.title': 'Najczęściej zadawane pytania',
    'faq.q1': 'Czym jest NextGen?',
    'faq.a1': 'NextGen to niezależny launcher i klient Minecraft: Java Edition, obecnie w trakcie rozwoju. Ma uprościć grę z modami, integrację z serwerami i personalizację klienta.',
    'faq.q2': 'Czy NextGen jest oficjalnym produktem Minecraft?',
    'faq.a2': 'Nie. NextGen to niezależny projekt firm trzecich. Nie jest oficjalnym produktem Minecraft i nie jest zatwierdzony przez Mojang ani Microsoft, ani z nimi powiązany.',
    'faq.q3': 'Czy NextGen będzie wymagać legalnego konta Minecraft?',
    'faq.a3': 'Tak. Potrzebne będzie konto Microsoft z zakupionym Minecraft: Java Edition. Posiadanie gry zostanie zweryfikowane przez oficjalne usługi przed jej instalacją lub uruchomieniem, a nieautoryzowane konta nie będą obsługiwane.',
    'faq.q4': 'Czy NextGen można już pobrać?',
    'faq.a4': 'Jeszcze nie. NextGen jest w fazie przedpremierowej i nie ma publicznych plików do pobrania. Każdy plik podający się za wydanie NextGen nie pochodzi od tego projektu.',
    'faq.q5': 'Jak będzie działać uwierzytelnianie Microsoft?',
    'faq.a5': 'NextGen otworzy oficjalną stronę logowania Microsoft w Twojej przeglądarce (OAuth 2.0 Authorization Code Flow z PKCE). Hasło wpisujesz tylko na stronie Microsoft i NextGen nigdy go nie widzi. Jest to zaplanowane i oczekuje na zatwierdzenie API — nie jest jeszcze zaimplementowane produkcyjnie.',
    'faq.q6': 'Jakie platformy będą obsługiwane?',
    'faq.a6': 'Pierwszą platformą docelową jest Windows. Obsługa innych platform może zostać rozważona później, ale obecnie nie ma takich zobowiązań.',

    'contact.eyebrow': 'Kontakt',
    'contact.title': 'Skontaktuj się z projektem.',
    'contact.p': 'W sprawie pytań dotyczących NextGen skontaktuj się z zespołem projektu. Nie udzielamy pomocy w sprawach kont Minecraft — w takich przypadkach skontaktuj się bezpośrednio z Minecraft Help.',
    'contact.issues': 'Utwórz zgłoszenie na GitHub',
    'contact.email': 'Napisz e-mail',

    'footer.label': 'Stopka',
    'footer.eula': 'EULA Minecraft',
    'footer.guidelines': 'Wytyczne użytkowania Minecraft',
    'footer.privacy': 'Prywatność',
    'footer.note': 'Minecraft jest znakiem towarowym Mojang Synergies AB. Wszystkie grafiki na tej stronie są oryginalne.',

    'pv.eyebrow': 'Informacje o prywatności',
    'pv.title': 'Prywatność',
    'pv.updated': 'Ostatnia aktualizacja: 28 listopada 2026',
    'pv.intro': 'Ta strona opisuje, jak działa obecna statyczna witryna NextGen. Nie opisuje przyszłej aplikacji NextGen, która będzie miała osobne informacje o prywatności przed wydaniem.',
    'pv.h1': 'Ta witryna',
    'pv.p1': 'Ta witryna jest statyczna: składa się wyłącznie z plików HTML, CSS, JavaScript i obrazów. Witryna:',
    'pv.l1': 'nie ma kont użytkowników, formularzy ani logowania,',
    'pv.l2': 'nie używa narzędzi analitycznych, reklam ani skryptów śledzących,',
    'pv.l3': 'nie ustawia plików cookie,',
    'pv.l4': 'nie ładuje czcionek, skryptów ani innych zasobów z serwerów zewnętrznych.',
    'pv.p1b': 'Jeśli zmienisz język, wybór (EN lub PL) zostanie zapisany w pamięci lokalnej Twojej przeglądarki (localStorage), aby witryna go zapamiętała. Ta wartość pozostaje na Twoim urządzeniu i nie jest nigdzie wysyłana. Możesz ją usunąć, czyszcząc dane witryny w przeglądarce.',
    'pv.h2': 'Hosting (GitHub Pages)',
    'pv.p2': 'Witryna jest hostowana w GitHub Pages, usłudze GitHub, Inc. Podczas odwiedzania witryny GitHub może przetwarzać informacje techniczne, takie jak adres IP, w celu dostarczenia strony i zapewnienia bezpieczeństwa usługi. Przetwarzanie to podlega zasadom GitHub, a nie projektu NextGen:',
    'pv.ghPages': 'Dokumentacja GitHub Pages — dane i prywatność',
    'pv.ghPrivacy': 'Oświadczenie o prywatności GitHub',
    'pv.h3': 'Linki zewnętrzne',
    'pv.p3': 'Witryna zawiera linki do zewnętrznych stron (np. minecraft.net i github.com). Po ich otwarciu obowiązują zasady prywatności danego serwisu.',
    'pv.h4': 'Przyszła aplikacja NextGen',
    'pv.p4': 'Launcher NextGen jest w fazie przedpremierowej i nie jest jeszcze dostępny. Planowane jest logowanie przez oficjalną stronę Microsoft (OAuth 2.0 z PKCE), bez zbierania haseł, z tokenami uwierzytelniającymi przechowywanymi na urządzeniu użytkownika. Praktyki te są planowane, a nie wdrożone. Przed jakimkolwiek wydaniem zostaną opublikowane osobne informacje o prywatności aplikacji.',
    'pv.h5': 'Kontakt',
    'pv.p5': 'Pytania dotyczące tej strony można kierować przez dane kontaktowe podane na stronie głównej.',
    'pv.note': 'Ta strona ma charakter informacyjny i opisuje obecny stan techniczny witryny. Nie stanowi porady prawnej ani deklaracji zgodności z określonymi przepisami.',
    'pv.back': '← Powrót na stronę główną'
  };

  var nodes = document.querySelectorAll('[data-i18n]');
  var attrNodes = document.querySelectorAll('[data-i18n-attr]');
  var EN = {};
  var enAttr = [];
  var i;
  for (i = 0; i < nodes.length; i++) EN[nodes[i].getAttribute('data-i18n')] = nodes[i].textContent;
  for (i = 0; i < attrNodes.length; i++) {
    var spec = attrNodes[i].getAttribute('data-i18n-attr').split(':');
    enAttr.push({ el: attrNodes[i], attr: spec[0], key: spec[1], value: attrNodes[i].getAttribute(spec[0]) });
  }
  var metaDesc = document.querySelector('meta[name="description"]');
  var page = root.getAttribute('data-page') || 'home';
  EN['meta.title'] = document.title;
  EN['meta.desc'] = metaDesc ? metaDesc.content : '';

  function store(lang) {
    try { localStorage.setItem('ng-lang', lang); } catch (e) { /* storage unavailable */ }
  }
  function stored() {
    try { return localStorage.getItem('ng-lang'); } catch (e) { return null; }
  }

  function apply(lang) {
    var dict = lang === 'pl' ? PL : EN;
    var j;
    for (j = 0; j < nodes.length; j++) {
      var k = nodes[j].getAttribute('data-i18n');
      if (dict[k] != null) nodes[j].textContent = dict[k];
    }
    for (j = 0; j < enAttr.length; j++) {
      var a = enAttr[j];
      a.el.setAttribute(a.attr, lang === 'pl' && PL[a.key] ? PL[a.key] : a.value);
    }
    root.lang = lang;
    if (page === 'home') {
      document.title = dict['meta.title'];
      if (metaDesc) metaDesc.content = dict['meta.desc'];
    } else if (lang === 'pl') {
      document.title = PL['meta.privacyTitle'];
    } else {
      document.title = EN['meta.title'];
    }
    var btns = document.querySelectorAll('.lang-btn');
    for (j = 0; j < btns.length; j++) {
      btns[j].setAttribute('aria-pressed', String(btns[j].getAttribute('data-lang') === lang));
    }
  }

  var param = null;
  try { param = new URLSearchParams(location.search).get('lang'); } catch (e) { /* old browser */ }
  var initial = param === 'pl' || param === 'en' ? param : (stored() === 'pl' ? 'pl' : 'en');
  if (initial !== 'en') apply(initial);

  document.addEventListener('click', function (ev) {
    var btn = ev.target.closest && ev.target.closest('.lang-btn');
    if (!btn) return;
    var lang = btn.getAttribute('data-lang');
    apply(lang);
    store(lang);
  });

  // Mobile navigation
  var nav = document.querySelector('.nav');
  var toggle = document.querySelector('.nav-toggle');
  if (nav && toggle) {
    var setOpen = function (open) {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    };
    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (ev) {
      if (ev.target.closest && ev.target.closest('.nav-links a')) setOpen(false);
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && nav.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  // Highlight the section currently in view (visual only; no tracking).
  var links = document.querySelectorAll('.nav-links a[href^="#"]');
  if ('IntersectionObserver' in window && links.length) {
    var map = {};
    for (i = 0; i < links.length; i++) map[links[i].getAttribute('href').slice(1)] = links[i];
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting || !map[en.target.id]) return;
        for (var n = 0; n < links.length; n++) links[n].removeAttribute('aria-current');
        map[en.target.id].setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(map).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) io.observe(el);
    });
  }
})();
