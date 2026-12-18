/* Nova Webs — portfolio assistant
   Zero dependencies, ships with the static site. Answers only from facts that
   exist on nova-webs (services, process, six live projects, free demo, WhatsApp
   number). Anything outside that knowledge base is handed to WhatsApp instead of
   being invented, and no price, timeline, rating or client count is ever stated
   because the site publishes none.

   Optional live-model mode: set NOVA_CHAT_CONFIG.endpoint to a serverless
   function that accepts POST {message} and returns {reply}. It is deliberately
   empty so the widget works with no key and no backend. */

(function () {
  'use strict';

  var CONFIG = (window.NOVA_CHAT_CONFIG = window.NOVA_CHAT_CONFIG || {});
  var WHATSAPP_NUMBER = '2347073977483';
  var WHATSAPP_DISPLAY = '0707 397 7483';
  var ENDPOINT = CONFIG.endpoint || '';

  function waLink(text) {
    return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text || "Hello Nova Webs, I'm interested in a website for my business.");
  }

  var WA_DEFAULT = waLink();

  /* ------------------------------------------------------------------ *
   * Knowledge base — every claim below traces to the live site.        *
   * ------------------------------------------------------------------ */

  var PROJECTS = [
    { name: 'Apapa Amusement Park', sector: 'entertainment & leisure', url: 'https://apapa-amusement-park-seven.vercel.app/', angle: 'helps visitors explore the park and plan a visit' },
    { name: 'Hommy Cleans', sector: 'cleaning services', url: 'https://hommy-cleans.vercel.app/', angle: 'presents pressure washing and deep cleaning clearly' },
    { name: 'CRIMMD Museum & Library', sector: 'culture & heritage', url: 'https://crimmd-museum-library.vercel.app/', angle: 'an editorial home for Nigerian history and collections' },
    { name: 'Soul of Life Cleaning', sector: 'cleaning services', url: 'https://soul-of-life-cleaning.vercel.app/', angle: 'ten services, real job photos, a quote form that lands in WhatsApp' },
    { name: 'Dr. Q Cleaning', sector: 'cleaning & fumigation', url: 'https://dr-q-cleaning-services.vercel.app/', angle: 'dark, glossy Lagos site with before and after work plus WhatsApp booking' },
    { name: 'IbomKleen Professionals', sector: 'cleaning services & products', url: 'https://ibomkleen-website.vercel.app/', angle: 'warm one-page site with services, products and WhatsApp enquiries' }
  ];

  var SERVICES = [
    { n: 'Business Websites', d: 'a clear place where customers understand your business, services and contact details' },
    { n: 'Portfolio & Showcase Websites', d: 'your projects, products, facilities or creative work presented with impact' },
    { n: 'Website Redesign', d: 'an outdated site refreshed into a modern, mobile-friendly experience' },
    { n: 'WhatsApp Lead Integration', d: 'interested visitors can start a WhatsApp conversation in one tap' }
  ];

  var PROCESS = [
    'We understand: your business, audience and what the site must achieve',
    'We design: layout, visual direction and content around your brand',
    'We build: developed and refined for mobile and desktop visitors',
    'We launch: after your review and approval, we prepare it for launch'
  ];

  var PACKAGES = {
    foundations: {
      name: 'Business Foundations',
      built: 'Business Website',
      why: 'A clear, modern home for your business: what you do, why you are credible, and a one-tap WhatsApp line for enquiries.',
      includes: ['Business website built around your services', 'WhatsApp lead integration so enquiries arrive as chats', 'Mobile and desktop layout with copy direction'],
      for: 'service businesses with no website yet'
    },
    showcase: {
      name: 'Showcase',
      built: 'Portfolio & Showcase Website',
      why: 'Built so the work does the selling: projects, products or facilities presented with impact, then a direct WhatsApp enquiry.',
      includes: ['Portfolio or product showcase layout', 'WhatsApp lead integration', 'Mobile and desktop layout with imagery direction'],
      for: 'creatives, venues, product sellers and anyone whose value is what they have made'
    },
    refresh: {
      name: 'Refresh & Upgrade',
      built: 'Website Redesign',
      why: 'Keeps what already works and replaces what does not: your current content, rebuilt as a modern mobile-first experience, plus a working WhatsApp line.',
      includes: ['Review and redesign of the existing site', 'Modern mobile-first rebuild', 'WhatsApp lead integration'],
      for: 'businesses whose site looks dated or is awkward on a phone'
    }
  };

  var NO_PRICE_LINE = 'Nova Webs does not publish package prices on the site, so I will not guess one. Pricing is quoted after a short chat about what you actually need.';

  function ul(items) {
    return '<ul>' + items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul>';
  }

  /* ------------------------------------------------------------------ *
   * Intent table                                                       *
   * ------------------------------------------------------------------ */

  var KB = [
    {
      id: 'services',
      kw: { services: 3, service: 3, offer: 3, build: 2, make: 1, websites: 2, website: 1, 'what do you': 3, 'what can you': 3, help: 1, 'what do you guys do': 4 },
      answer: function () {
        return 'Nova Webs builds <b>premium websites for businesses</b>. Four things, in the site\'s own words:' +
          ul(SERVICES.map(function (s) { return '<b>' + s.n + '</b> ' + s.d; })) +
          'Not sure which one you are? I can recommend a package from two quick questions.';
      },
      chips: ['Which package fits me?', 'Show me your work', 'How does the process go?']
    },
    {
      id: 'business',
      kw: { chatbot: 3, 'chat bot': 3, ai: 1, business: 3, corporate: 3, company: 2, enquiry: 2, enquiries: 2, leads: 2, customers: 1, 'business website': 5 },
      answer: function () {
        return '<b>Business Websites</b> are the core one: give customers a clear place to understand your business, your services and your contact details.' +
          ' In practice that is a strong first impression, your offers laid out plainly, and a WhatsApp button that opens a chat already written for them.' +
          '<span class="nv-src">from the services section</span>';
      },
      chips: ['See a business site example', 'Which package fits me?']
    },
    {
      id: 'portfolio',
      kw: { portfolio: 4, showcase: 4, gallery: 3, projects: 2, products: 2, 'show my work': 4, restaurant: 2, venue: 2, hotel: 2, shop: 2 },
      answer: function () {
        return '<b>Portfolio & Showcase Websites</b> present your projects, products, facilities or creative work with impact.' +
          ' That is the lane where the thing itself sells: spaces, builds, dishes, pieces, case studies.' +
          '<span class="nv-src">from the services section</span>';
      },
      chips: ['See a showcase example', 'Which package fits me?']
    },
    {
      id: 'redesign',
      kw: { redesign: 5, redesigning: 3, refresh: 3, outdated: 3, old: 2, revamp: 3, 'already have a website': 5, 'have a site': 4, update: 2, modernise: 3, modernize: 3 },
      answer: function () {
        return 'If a site already exists, <b>Website Redesign</b> is the fit: refresh it into a modern, mobile-friendly experience instead of starting from zero.' +
          ' You keep the business and the content, and the presentation gets rebuilt around them.';
      },
      chips: ['What would that include?', 'Which package fits me?']
    },
    {
      id: 'whatsapp',
      kw: { whatsapp: 5, 'lead integration': 5, chat: 2, enquiries2: 1, 'wa me': 3, integration: 2, contacts: 2 },
      answer: function () {
        return '<b>WhatsApp Lead Integration</b> is the fourth service: an interested visitor starts a conversation about your services in one tap.' +
          ' Every main button on this site works that way, and the demo builds do it too. Soul of Life sends its quote form straight to WhatsApp, for instance.' +
          '<span class="nv-src">from the services section and project notes</span>';
      },
      chips: ['Show me an example', 'Which package fits me?']
    },
    {
      id: 'process',
      kw: { process: 5, steps: 4, 'how do you work': 5, 'what happens': 4, launch: 3, 'get started': 4, begin: 2 },
      answer: function () {
        return 'Four steps, straight from the process section:' + ul(PROCESS) +
          'Nothing launches until you have seen it and approved it.';
      },
      chips: ['How much does it cost?', 'Can I get a free demo?']
    },
    {
      id: 'pricing',
      kw: { price: 5, prices: 5, pricing: 5, cost: 5, costs: 5, charge: 3, fee: 3, budget: 4, naira: 5, 'how much': 5, money: 2, quote: 3, payment: 3, pay: 2, deposit: 3, expensive: 3, 'rate card': 5 },
      answer: function () {
        return NO_PRICE_LINE + ' Ask for a quote on WhatsApp and they will price your actual scope rather than a generic figure.';
      },
      chips: ['What should I tell them?', 'Which package fits me?']
    },
    {
      id: 'timeline',
      kw: { long: 2, timeline: 5, deadline: 4, delivery: 3, days: 2, weeks: 2, 'how long': 5, fast: 2, urgent: 3, quick: 2, duration: 4 },
      answer: function () {
        return 'Turnaround is not published on the site, so I will not invent a number. The shape is understand, design, build, then launch after your approval, and Nova Webs can give you a real date on WhatsApp once they hear the scope.';
      },
      chips: ['Message Nova Webs', 'How does the process go?']
    },
    {
      id: 'work',
      kw: { work: 3, projects: 4, example: 3, examples: 4, portfolio2: 1, 'live site': 4, clients: 3, 'see your work': 5, sample: 3, samples: 3 },
      answer: function () {
        return 'Six live projects, all clickable from the work section:' + ul(PROJECTS.map(function (p) {
          return '<a class="nv-inline-link" href="' + p.url + '" target="_blank" rel="noopener"><b>' + p.name + '</b></a> (' + p.sector + '). ' + p.angle;
        }));
      },
      chips: ['Which fits my business?', 'How much does it cost?']
    },
    {
      id: 'demo',
      kw: { demo: 5, free: 3, obligation: 2, 'free demo': 5, trial: 2, preview: 2 },
      answer: function () {
        return 'Yes. Nova Webs offers a <b>free website demo, no obligation</b>. It is the fastest way to see your own business in the design instead of judging a template.' +
          ' The demo button on the page opens WhatsApp with the request already written.';
      },
      chips: ['What do I send them?', 'Show me your work']
    },
    {
      id: 'contact',
      kw: { contact: 5, number: 4, phone: 4, call: 3, reach: 3, 'talk to': 3, email: 2, text: 2, 'whatsapp number': 5, 'get in touch': 5 },
      answer: function () {
        return 'One number does everything: WhatsApp <b>' + WHATSAPP_DISPLAY + '</b>. Every button on this site opens that chat with a message already started, and you can rewrite it before you hit send.';
      },
      chips: ['Message on WhatsApp', 'Can I get a free demo?']
    },
    {
      id: 'location',
      kw: { where: 3, located: 5, location: 5, based: 4, office: 3, address: 3, 'based in': 4 },
      answer: function () {
        return 'The site does not state a location, so I am not going to make one up. The work speaks to it though: most of the projects shown were built for businesses in Lagos and Uyo. Ask on WhatsApp for exactly where they are based.';
      },
      chips: ['Message Nova Webs', 'Show me your work']
    },
    {
      id: 'tech',
      kw: { tech: 3, technology: 3, stack: 5, wordpress: 5, react: 3, hosting: 4, host: 2, vercel: 3, domain: 4, seo: 5, google: 2, speed: 3, mobile: 2, responsive: 3, plugin: 3, shopify: 3, wix: 3 },
      answer: function () {
        return 'SEO is not mentioned anywhere on this site, so I cannot claim it is part of the service.' +
          ' What the site does show is custom-built sites on modern hosting (the live demos sit on Vercel), with mobile and desktop treated as separate design jobs rather than one shrunk into the other.' +
          ' Search visibility, domains and plugin needs are WhatsApp questions, not something I should guess at.';
      },
      chips: ['Message Nova Webs', 'Show me your work']
    },
    {
      id: 'maintenance',
      kw: { maintenance: 5, edits: 4, changes: 3, 'after launch': 5, support: 4, care: 2, fix: 2, update: 1 },
      answer: function () {
        return 'Post-launch support is not described on the site, so I will not promise terms for it. Ask on WhatsApp what happens after launch. The process only commits to you reviewing and approving before it goes live.';
      },
      chips: ['Message Nova Webs', 'How does the process go?']
    },
    {
      id: 'packages',
      kw: { package: 5, packages: 5, bundle: 4, plan: 3, plans: 3, tier: 3, which: 2, recommend: 5, recommendation: 5, 'which package': 6, fit: 4, fits: 4, suits: 4, 'best for me': 5 },
      action: 'recommend'
    },
    {
      id: 'greet',
      kw: { hi: 3, hello: 3, hey: 3, yo: 3, morning: 2, afternoon: 2, evening: 2, 'good day': 3, sup: 2 },
      answer: function () {
        return 'Hey. I am the Nova Webs assistant. I can explain what they build, recommend a package, and point you at real live projects. What is the business?';
      },
      chips: ['What do you build?', 'Which package fits me?', 'Show me your work']
    },
    {
      id: 'thanks',
      kw: { thanks: 5, thank: 5, 'thank you': 5, appreciate: 4, perfect: 4 },
      answer: function () {
        return 'Anytime. For a real answer on price or timing, WhatsApp ' + WHATSAPP_DISPLAY + ' is the fastest route, and the free demo is still on the table.';
      },
      chips: ['Can I get a free demo?', 'Show me your work']
    },
    {
      id: 'bye',
      kw: { bye: 5, goodbye: 5, later: 3, cya: 4, nope: 3, nothing: 3 },
      answer: function () {
        return 'Cool. This chat stays here whenever you want it. WhatsApp ' + WHATSAPP_DISPLAY + ' if you would rather talk to a human now.';
      },
      chips: ['Which package fits me?', 'Message Nova Webs']
    }
  ];

  /* ------------------------------------------------------------------ *
   * Matching                                                           *
   * ------------------------------------------------------------------ */

  var STOP = ('a an the is are was were am i my me we our us you your it its of to in on for with and or but how much can could would should will be been have has had there here that this these those please about tell know any some just also if so at by from as than then them they he she his her not no yes okay ok thanks thank').split(' ');

  function normalize(text) {
    return (' ' + String(text).toLowerCase().replace(/[^a-z0-9\s']/g, ' ').replace(/\s+/g, ' ') + ' ');
  }

  function stem(word) {
    if (word.length > 4 && /ies$/.test(word)) return word.slice(0, -3) + 'y';
    if (word.length > 4 && /(ses|xes|ches|shes)$/.test(word)) return word.slice(0, -2);
    if (word.length > 3 && /s$/.test(word) && !/ss$/.test(word)) return word.slice(0, -1);
    return word;
  }

  function tokens(text) {
    return normalize(text).trim().split(' ').filter(function (t) {
      return t && STOP.indexOf(t) === -1;
    }).map(stem);
  }

  function score(text) {
    var lower = normalize(text);
    var toks = tokens(text);
    var best = null;

    KB.forEach(function (entry) {
      var s = 0;
      Object.keys(entry.kw).forEach(function (key) {
        var weight = entry.kw[key];
        var k = key.toLowerCase();
        if (k.indexOf(' ') > -1) {
          if (lower.indexOf(' ' + k + ' ') > -1) s += weight * 1.7;
          return;
        }
        if (toks.indexOf(stem(k)) > -1) s += weight;
      });
      if (s > 0 && (!best || s > best.score)) best = { entry: entry, score: s };
    });
    return best;
  }

  /* ------------------------------------------------------------------ *
   * Package quiz                                                       *
   * ------------------------------------------------------------------ */

  var flow = null;

  var BIZ_LABEL = {
    service: 'a service business',
    product: 'a shop or products',
    creative: 'portfolio or creative work',
    other: 'something else'
  };

  function startFlow() {
    flow = { step: 1, business: null, hasSite: null, priority: null };
    return {
      html: 'Two quick questions. <b>What kind of business is it?</b>',
      chips: ['Service business', 'Shop / products', 'Portfolio / creative', 'Something else']
    };
  }

  function recommendAnswer() {
    var key;
    if (flow.hasSite === 'old') key = 'refresh';
    else if (flow.business === 'creative' || flow.business === 'product' || flow.priority === 'show') key = 'showcase';
    else key = 'foundations';

    var p = PACKAGES[key];
    var summary = 'Hello Nova Webs. The site assistant recommended the ' + p.name + ' package. Business: ' + BIZ_LABEL[flow.business] + '. ' +
      (flow.hasSite === 'old' ? 'I already have a website that needs a refresh.' : 'I do not have a website yet.') +
      ' What matters most to me: ' + (flow.priority === 'show' ? 'showing off the work' : flow.priority === 'trust' ? 'looking modern and trustworthy' : 'getting enquiries on WhatsApp') + '.';

    return {
      html: 'That points to <b>' + p.name + '</b>, built on <b>' + p.built + '</b>.' +
        ul(p.includes) +
        'Best for ' + p.for + '. Pricing is not published on the site, so the number comes from WhatsApp once they hear the scope.' +
        '<span class="nv-src">recommendation built from the four services listed on this site</span>',
      chips: ['Send that to WhatsApp', 'Show me your work', 'Ask something else'],
      wa: { text: summary, label: 'SEND THIS TO WHATSAPP', note: WHATSAPP_DISPLAY }
    };
  }

  function flowStep(text) {
    var t = normalize(text);
    if (flow.step === 1) {
      if (/service|clean|plumb|repair|event|salon|laundry|fumig|logist|consult|rental|school|clinic|pressure/.test(t)) flow.business = 'service';
      else if (/shop|product|store|sell|food|restaurant|boutique|merch/.test(t)) flow.business = 'product';
      else if (/portfolio|creative|design|photo|art|music|content|film|architect/.test(t)) flow.business = 'creative';
      else flow.business = 'other';
      flow.step = 2;
      return { html: 'Got it. <b>Do you already have a website?</b>', chips: ['No, starting fresh', 'Yes, but it looks outdated'] };
    }
    if (flow.step === 2) {
      flow.hasSite = /yes|have|old|outdat|exist|already|but/.test(t) ? 'old' : 'fresh';
      flow.step = 3;
      return { html: 'Last one. <b>What matters most to you?</b>', chips: ['Getting enquiries on WhatsApp', 'Showing off my work', 'Looking modern and trustworthy'] };
    }
    if (flow.step === 3) {
      if (/enquir|whatsapp|lead|chat|message|contact/.test(t)) flow.priority = 'enquiry';
      else if (/show|work|portfolio|product|look at/.test(t)) flow.priority = 'show';
      else flow.priority = 'trust';
      var out = recommendAnswer();
      flow = null;
      return out;
    }
    flow = null;
    return null;
  }

  /* ------------------------------------------------------------------ *
   * Unknown-answer behaviour                                           *
   * ------------------------------------------------------------------ */

  var unknownCount = 0;

  function fallback() {
    unknownCount += 1;
    if (unknownCount === 1) {
      return {
        html: 'That one is not in the details I have, and I would rather say so than make something up. I can cover the services, the process, the live projects and which package fits you.' +
          ' For anything past that, WhatsApp <b>' + WHATSAPP_DISPLAY + '</b> reaches Nova Webs directly.',
        chips: ['What do you build?', 'Which package fits me?', 'Message Nova Webs']
      };
    }
    return {
      html: 'I will not guess at that one. WhatsApp <b>' + WHATSAPP_DISPLAY + '</b> gets you a real answer from Nova Webs, and the free demo is still open.',
      chips: ['Message Nova Webs', 'What do you build?']
    };
  }

  /* ------------------------------------------------------------------ *
   * Reply resolution                                                   *
   * ------------------------------------------------------------------ */

  var WA_INTENT = /^(send that to whatsapp|message nova webs|message on whatsapp|send it|talk to a human|send to whatsapp|what should i tell them)$/i;

  function resolve(input) {
    var text = String(input || '').trim();
    if (!text) return null;

    if (flow) {
      var stepOut = flowStep(text);
      if (stepOut) return stepOut;
    }

    if (WA_INTENT.test(text)) {
      return {
        html: 'Opening WhatsApp with that message ready for you to edit before sending.',
        chips: ['Ask something else'],
        wa: { text: '', label: 'OPEN WHATSAPP', note: WHATSAPP_DISPLAY }
      };
    }

    if (/^ask something else$/i.test(text)) {
      return { html: 'Go ahead. What else do you want to know?', chips: ['What do you build?', 'How much does it cost?', 'Show me your work'] };
    }

    var hit = score(text);
    if (!hit || hit.score < 2.5) return fallback();

    unknownCount = 0;
    if (hit.entry.action === 'recommend') return startFlow();
    return { html: hit.entry.answer(), chips: hit.entry.chips };
  }

  /* ------------------------------------------------------------------ *
   * UI                                                                 *
   * ------------------------------------------------------------------ */

  var root, panel, log, repliesEl, input, form;
  var lastFocus = null;
  var isOpen = false;
  var busy = false;

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function build() {
    root = el('div', 'nv-chat-root');
    root.setAttribute('data-open', 'false');

    var launcher = el('button', 'nv-launcher');
    launcher.type = 'button';
    launcher.innerHTML = '<span class="nv-dot"></span><span>Ask about your website</span><span class="nv-launcher-arrow">↗</span>';
    launcher.setAttribute('aria-label', 'Open the Nova Webs assistant');
    launcher.setAttribute('aria-expanded', 'false');

    panel = el('section', 'nv-panel');
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Nova Webs assistant');
    panel.setAttribute('tabindex', '-1');

    var head = el('div', 'nv-head');
    head.innerHTML = '<span class="nv-avatar">N.</span><span class="nv-head-copy"><b>Nova Webs assistant</b><small>Online · answers from this site</small></span>';
    var close = el('button', 'nv-icon-btn', '&#10005;');
    close.type = 'button';
    close.setAttribute('aria-label', 'Close the assistant');
    head.appendChild(close);

    log = el('div', 'nv-log');
    log.setAttribute('role', 'log');
    log.setAttribute('aria-live', 'polite');
    log.setAttribute('aria-relevant', 'additions');

    repliesEl = el('div', 'nv-replies');

    var foot = el('div', 'nv-foot');
    form = el('form', 'nv-form');
    input = el('input', 'nv-input');
    input.type = 'text';
    input.setAttribute('placeholder', 'Ask about your project');
    input.setAttribute('aria-label', 'Your message');
    input.setAttribute('autocomplete', 'off');
    input.setAttribute('maxlength', '300');
    var send = el('button', 'nv-send', '&#8599;');
    send.type = 'submit';
    send.setAttribute('aria-label', 'Send message');
    form.appendChild(input);
    form.appendChild(send);
    foot.appendChild(form);
    foot.appendChild(el('div', 'nv-foot-note', 'Answers from this site · no sign-up'));

    panel.appendChild(head);
    panel.appendChild(log);
    panel.appendChild(repliesEl);
    panel.appendChild(foot);

    root.appendChild(launcher);
    root.appendChild(panel);
    document.body.appendChild(root);

    launcher.addEventListener('click', open);
    close.addEventListener('click', closePanel);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = input.value;
      input.value = '';
      sendUser(v);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen) closePanel();
    });

    greeting();
  }

  function scrollDown() {
    requestAnimationFrame(function () {
      log.scrollTop = log.scrollHeight;
    });
  }

  function addUser(text) {
    log.appendChild(el('div', 'nv-msg user', escapeHtml(text)));
    scrollDown();
  }

  function addBot(html) {
    log.appendChild(el('div', 'nv-msg bot', html));
    scrollDown();
  }

  function typing() {
    var t = el('div', 'nv-msg bot', '<span class="nv-typing"><i></i><i></i><i></i></span>');
    log.appendChild(t);
    scrollDown();
    return t;
  }

  function setChips(list) {
    repliesEl.innerHTML = '';
    if (!list || !list.length) return;
    list.forEach(function (label) {
      var b = el('button', 'nv-chip', escapeHtml(label));
      b.type = 'button';
      b.addEventListener('click', function () { sendUser(label); });
      repliesEl.appendChild(b);
    });
  }

  function setWa(wa) {
    var existing = repliesEl.querySelector('.nv-wa');
    if (existing) existing.remove();
    if (!wa) return;
    var a = el('a', 'nv-wa');
    a.href = wa.text ? waLink(wa.text) : WA_DEFAULT;
    a.target = '_blank';
    a.rel = 'noopener';
    a.innerHTML = '<span>&#9673;</span><span style="flex:1">' + escapeHtml(wa.label || 'MESSAGE ON WHATSAPP') +
      (wa.note ? '<small>' + escapeHtml(wa.note) + '</small>' : '') + '</span><span>&#8599;</span>';
    repliesEl.appendChild(a);
  }

  function respond(out) {
    busy = true;
    setChips([]);
    setWa(null);
    var t = typing();
    setTimeout(function () {
      t.remove();
      var r = out || fallback();
      addBot(r.html);
      setChips(r.chips);
      if (r.wa) setWa(r.wa);
      busy = false;
    }, 380 + Math.random() * 220);
  }

  function sendUser(text) {
    text = String(text || '').trim();
    if (!text || busy) return;
    addUser(text);
    var out = resolve(text);
    if (ENDPOINT) {
      try {
        fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: text }) })
          .then(function (r) { return r.json(); })
          .then(function (data) {
            if (data && data.reply) {
              addBot(escapeHtml(data.reply).replace(/\n/g, '<br>'));
              setChips(['Which package fits me?', 'Message Nova Webs']);
            }
          }).catch(function () {});
      } catch (err) {}
    }
    respond(out);
  }

  function greeting() {
    addBot('Hi. I can explain what Nova Webs builds, recommend a package for your business, and show you the live work. What are you trying to get built?');
    setChips(['What do you build?', 'Which package fits me?', 'How much does it cost?', 'Show me your work']);
  }

  function open() {
    if (isOpen) return;
    isOpen = true;
    lastFocus = document.activeElement;
    root.setAttribute('data-open', 'true');
    var lb = root.querySelector('.nv-launcher');
    if (lb) lb.setAttribute('aria-expanded', 'true');
    setTimeout(function () { if (input) { try { input.focus({ preventScroll: true }); } catch (e) { input.focus(); } } }, 220);
    scrollDown();
  }

  function closePanel() {
    if (!isOpen) return;
    isOpen = false;
    root.setAttribute('data-open', 'false');
    var lb = root.querySelector('.nv-launcher');
    if (lb) {
      lb.setAttribute('aria-expanded', 'false');
      if (lastFocus !== lb) { try { lb.focus({ preventScroll: true }); } catch (e) { lb.focus(); } }
    }
  }

  function init() {
    if (document.querySelector('.nv-chat-root')) return;
    build();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.NovaChat = {
    open: open,
    close: closePanel,
    ask: function (text) { sendUser(text); },
    answer: function (text) { return resolve(text); },
    packages: PACKAGES,
    projects: PROJECTS,
    services: SERVICES,
    number: WHATSAPP_DISPLAY,
    waLink: waLink
  };
})();
