(function () {
  const MAX_LEN = 600;
  let open = false;
  let sending = false;
  let history = [];
  let lastLang = null;
  let lastRole = null;

  const COPY = {
    bn: {
      fab: 'সহায়ক',
      title: 'WorkShield BD সহায়ক',
      sub: {
        guest: 'লগইন/নিবন্ধনের আগেই অ্যাপ সম্পর্কে জানুন',
        worker: 'শ্রমিক ড্যাশবোর্ড সহায়তা',
        employer: 'নিয়োগকর্তা ড্যাশবোর্ড সহায়তা',
        officer: 'নিরাপত্তা কর্মকর্তা সহায়তা',
        admin: 'অ্যাডমিন ড্যাশবোর্ড সহায়তা',
      },
      welcome: {
        guest: 'আসসালামু আলাইকুম! ওয়ার্কশিল্ড বিডি কীভাবে কাজ করে, কীভাবে নিবন্ধন করবেন বা লগইন করবেন — যা খুশি জিজ্ঞেস করুন।',
        worker: 'হ্যালো! হাজিরা, ব্রেক বিয়োগ, ওভারটাইম, বেতনের হিসাব, কম বেতনের আপত্তি, ঝুঁকি রিপোর্ট বা অভিযোগ নিয়ে প্রশ্ন করুন।',
        employer: 'হ্যালো! সাইট তৈরি, চুক্তি সংশোধন, হাজিরা/ওভারটাইম অনুমোদন, বেতন বা অসঙ্গতি সমাধান নিয়ে প্রশ্ন করুন।',
        officer: 'হ্যালো! ঝুঁকির অগ্রাধিকার, সমাধান, মেরামতের ছবি বা ১০-দফা পরিদর্শন চেকলিস্ট নিয়ে প্রশ্ন করুন।',
        admin: 'হ্যালো! ব্যবহারকারী ব্যবস্থাপনা, গোপনীয় অভিযোগ, ৪৮ ঘণ্টার SLA বা অ্যানালিটিক্স নিয়ে প্রশ্ন করুন।',
      },
      placeholder: 'আপনার প্রশ্ন লিখুন…',
      send: 'পাঠান',
      clear: 'নতুন চ্যাট',
      close: 'বন্ধ করুন',
      thinking: 'উত্তর খুঁজছি…',
      sources: 'সূত্র:',
      chips: {
        guest: ['ওয়ার্কশিল্ড বিডি কী?', 'শ্রমিক হিসেবে কীভাবে নিবন্ধন করব?', 'নিয়োগকর্তা হিসেবে কীভাবে যুক্ত হব?'],
        worker: ['চেক-ইন কীভাবে করব?', 'বেতন কম পেলে কী করব?', 'ঝুঁকি রিপোর্ট কীভাবে করব?'],
        employer: ['বেতন হিসাব কীভাবে হয়?', 'চুক্তি কীভাবে সংশোধন করব?', 'ওভারটাইম অনুমোদন কীভাবে করব?'],
        officer: ['জরুরি ঝুঁকি কীভাবে সামলাব?', 'পরিদর্শন চেকলিস্ট কীভাবে ব্যবহার করব?', 'মেরামতের ছবি কীভাবে যোগ করব?'],
        admin: ['গোপনীয় অভিযোগ কে দেখতে পায়?', '৪৮ ঘণ্টার SLA কীভাবে কাজ করে?', 'পাসওয়ার্ড কীভাবে রিসেট করব?'],
      },
    },
    en: {
      fab: 'Help',
      title: 'WorkShield BD Assistant',
      sub: {
        guest: 'Ask about the app before signing up or logging in',
        worker: 'Worker dashboard help',
        employer: 'Employer dashboard help',
        officer: 'Safety Officer dashboard help',
        admin: 'Admin dashboard help',
      },
      welcome: {
        guest: 'Welcome! Ask anything about how WorkShield BD works or how to register as a worker or employer.',
        worker: 'Hi! Ask about site-code check-in, break deductions, overtime, wage math, salary discrepancies, hazard reports, or complaints.',
        employer: 'Hi! Ask about creating worksites, agreement versioning, approvals, payroll allowances/deductions, or discrepancy resolution.',
        officer: 'Hi! Ask about hazard priority classification, resolution deadlines, repair photos, or the 10-item inspection checklist.',
        admin: 'Hi! Ask about user access management, confidential complaints, 48-hour SLA escalations, or platform analytics.',
      },
      placeholder: 'Ask a question…',
      send: 'Send',
      clear: 'Clear',
      close: 'Close',
      thinking: 'Searching guides…',
      sources: 'Sources:',
      chips: {
        guest: ['What is WorkShield BD?', 'How do I register as a worker?', 'How do I sign up as an employer?'],
        worker: ['How do I check in?', 'What if my salary is short?', 'How do I file a complaint?'],
        employer: ['How is payroll calculated?', 'How do I revise an agreement?', 'How do partial payments work?'],
        officer: ['How does hazard priority work?', 'How do inspections work?', 'How do I verify a fix?'],
        admin: ['Who sees confidential complaints?', 'How does 48h SLA work?', 'How do I manage user access?'],
      },
    },
  };

  function getLang() {
    try {
      if (typeof state !== 'undefined' && state && state.lang === 'en') return 'en';
      if (document.documentElement.lang === 'en') return 'en';
    } catch {
      // default bn
    }
    return 'bn';
  }

  function getRole() {
    try {
      if (typeof state !== 'undefined' && state && state.user && state.user.role) {
        const r = state.user.role;
        if (['worker', 'employer', 'officer', 'admin'].includes(r)) return r;
      }
    } catch {
      // guest fallback
    }
    return 'guest';
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  const root = el('div', 'rag-root');
  const fab = el('button', 'rag-fab');
  fab.type = 'button';
  fab.setAttribute('aria-label', 'WorkShield BD Help Assistant');
  const fabIcon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  fabIcon.setAttribute('viewBox', '0 0 24 24');
  fabIcon.setAttribute('width', '20');
  fabIcon.setAttribute('height', '20');
  fabIcon.setAttribute('fill', 'none');
  fabIcon.setAttribute('stroke', 'currentColor');
  fabIcon.setAttribute('stroke-width', '2.1');
  fabIcon.setAttribute('stroke-linecap', 'round');
  fabIcon.setAttribute('stroke-linejoin', 'round');
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z');
  fabIcon.appendChild(path);
  const fabLabel = el('span', 'rag-fab-lbl', 'সহায়ক');
  fab.appendChild(fabIcon);
  fab.appendChild(fabLabel);

  const panel = el('section', 'rag-panel');
  panel.setAttribute('hidden', '');
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'WorkShield BD Help Assistant');

  const header = el('div', 'rag-head');
  const headText = el('div', 'rag-head-txt');
  const titleEl = el('b', '', '');
  const subEl = el('span', '', '');
  headText.appendChild(titleEl);
  headText.appendChild(subEl);

  const headBtns = el('div', 'rag-head-acts');
  const clearBtn = el('button', 'rag-hbtn', '');
  clearBtn.type = 'button';
  const closeBtn = el('button', 'rag-hbtn rag-x', '×');
  closeBtn.type = 'button';
  headBtns.appendChild(clearBtn);
  headBtns.appendChild(closeBtn);
  header.appendChild(headText);
  header.appendChild(headBtns);

  const body = el('div', 'rag-body');
  const chipsWrap = el('div', 'rag-chips');

  const form = el('form', 'rag-form');
  const input = el('input', 'rag-input');
  input.type = 'text';
  input.maxLength = MAX_LEN;
  input.autocomplete = 'off';
  const sendBtn = el('button', 'rag-send', '');
  sendBtn.type = 'submit';
  form.appendChild(input);
  form.appendChild(sendBtn);

  panel.appendChild(header);
  panel.appendChild(body);
  panel.appendChild(chipsWrap);
  panel.appendChild(form);
  root.appendChild(panel);
  root.appendChild(fab);

  function addMessageBubble(role, text, sources, isError) {
    const row = el('div', `rag-msg ${role === 'user' ? 'user' : isError ? 'err' : 'bot'}`);
    const bubble = el('div', 'rag-bubble', text);
    row.appendChild(bubble);
    if (Array.isArray(sources) && sources.length > 0) {
      const srcRow = el('div', 'rag-sources');
      const copy = COPY[getLang()];
      srcRow.appendChild(el('span', 'rag-src-lbl', copy.sources));
      sources.forEach((s) => {
        if (s && s.title) srcRow.appendChild(el('span', 'rag-src-chip', s.title));
      });
      row.appendChild(srcRow);
    }
    body.appendChild(row);
    body.scrollTop = body.scrollHeight;
    return row;
  }

  function renderChips() {
    const lang = getLang();
    const role = getRole();
    const copy = COPY[lang];
    chipsWrap.innerHTML = '';
    const list = copy.chips[role] || copy.chips.guest;
    list.forEach((q) => {
      const btn = el('button', 'rag-chip', q);
      btn.type = 'button';
      btn.addEventListener('click', () => {
        if (!sending) {
          input.value = q;
          submitMessage(q);
        }
      });
      chipsWrap.appendChild(btn);
    });
  }

  function syncLabels(resetWelcome) {
    const lang = getLang();
    const role = getRole();
    const copy = COPY[lang];
    fabLabel.textContent = copy.fab;
    titleEl.textContent = copy.title;
    subEl.textContent = copy.sub[role] || copy.sub.guest;
    clearBtn.textContent = copy.clear;
    closeBtn.setAttribute('aria-label', copy.close);
    input.placeholder = copy.placeholder;
    sendBtn.textContent = copy.send;
    renderChips();
    if (resetWelcome || body.children.length === 0) {
      body.innerHTML = '';
      addMessageBubble('assistant', copy.welcome[role] || copy.welcome.guest);
    }
    lastLang = lang;
    lastRole = role;
  }

  async function submitMessage(raw) {
    const text = String(raw || '').trim().slice(0, MAX_LEN);
    if (!text || sending) return;
    const lang = getLang();
    const role = getRole();
    const copy = COPY[lang];

    sending = true;
    input.value = '';
    input.disabled = true;
    sendBtn.disabled = true;
    addMessageBubble('user', text);

    const priorHistory = history.slice(-4);
    const pendingRow = addMessageBubble('assistant', copy.thinking);

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 26000);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          message: text,
          role,
          lang,
          history: priorHistory,
        }),
      });
      let data = {};
      try {
        data = await res.json();
      } catch {
        data = {};
      }
      pendingRow.remove();
      if (!res.ok) {
        const msg = data && data.error ? data.error : `Request failed (${res.status})`;
        addMessageBubble('assistant', msg, null, true);
      } else {
        const reply = (data && data.answer ? String(data.answer) : '').trim();
        if (!reply) {
          addMessageBubble('assistant', 'Empty response from assistant.', null, true);
        } else {
          addMessageBubble('assistant', reply, data.sources || []);
          history.push({ role: 'user', text }, { role: 'assistant', text: reply });
          if (history.length > 8) history = history.slice(-8);
        }
      }
    } catch (err) {
      pendingRow.remove();
      const timedOut = err && err.name === 'AbortError';
      const msg = timedOut
        ? (lang === 'bn'
            ? 'উত্তর আসতে বেশি সময় লাগছে। অনুগ্রহ করে আবার চেষ্টা করুন।'
            : 'The response took too long. Please try again.')
        : (err instanceof Error ? err.message : 'Network error. Please try again.');
      addMessageBubble('assistant', msg, null, true);
    } finally {
      clearTimeout(timer);
      sending = false;
      input.disabled = false;
      sendBtn.disabled = false;
      input.focus();
    }
  }

  fab.addEventListener('click', () => {
    open = !open;
    if (open) {
      panel.removeAttribute('hidden');
      const roleChanged = lastRole !== getRole();
      const langChanged = lastLang !== getLang();
      syncLabels(roleChanged && history.length === 0 ? true : langChanged && history.length === 0);
      input.focus();
    } else {
      panel.setAttribute('hidden', '');
    }
  });

  closeBtn.addEventListener('click', () => {
    open = false;
    panel.setAttribute('hidden', '');
  });

  clearBtn.addEventListener('click', () => {
    history = [];
    syncLabels(true);
    input.focus();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    submitMessage(input.value);
  });

  // Keep widget labels synchronized when language or user role switches
  const observer = new MutationObserver(() => {
    if (lastLang !== getLang() || lastRole !== getRole()) {
      syncLabels(history.length === 0);
    }
  });
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  setInterval(() => {
    if (lastRole !== getRole() || lastLang !== getLang()) {
      syncLabels(history.length === 0);
    }
  }, 1500);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      document.body.appendChild(root);
      syncLabels(true);
    });
  } else {
    document.body.appendChild(root);
    syncLabels(true);
  }
})();
