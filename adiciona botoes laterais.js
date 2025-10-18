<script>
/* ============================================================================
   🎯 CHATWOOT – INJETOR DE LINKS NA SIDEBAR (padrão nativo)
   Versão: H.U.E Optimized v4.0
   ========================================================================== */

/* ⚙️ CONFIG (se precisar mudar, edite aqui) */
const PHONE      = '5581999999999';        // Número WhatsApp (DDI+DDD+número)
const PREFILL    = 'Vim do crm';           // Texto pré-preenchido no WhatsApp
const SITE_URL   = 'https://app.lovty.com.br'; // URL do site
const LABEL_WA   = 'Suporte Lovty';   // Texto do botão WhatsApp
const LABEL_SITE = 'IA Lovty';         // Texto do botão Site
const ICON_WA    = 'i-lucide-message-circle'; // Ícone WhatsApp
const ICON_SITE  = 'i-lucide-bot';          // Ícone Site

// 🎨 ÍCONES LUCIDE QUE FUNCIONAM NO CHATWOOT (36 testados)
// ============================================================================
// 💬 COMUNICAÇÃO
// i-lucide-message-circle       💬 Mensagem (ótimo para WhatsApp)
// i-lucide-message-square-quote 💬 Mensagem com aspas
// i-lucide-life-buoy            🛟 Ajuda/Suporte
//
// 👤 PESSOAS
// i-lucide-contact              👤 Contato
// i-lucide-square-user          👤 Usuário
// i-lucide-users                👥 Time
//
// ⚙️ SISTEMA
// i-lucide-bolt                 ⚡ Configurações
// i-lucide-layout-dashboard     📋 Dashboard
// i-lucide-library-big          📚 Biblioteca/Portal
// i-lucide-briefcase            💼 Empresa
// i-lucide-inbox                📥 Inbox
// i-lucide-bot                  🤖 Bot
//
// 🔧 FERRAMENTAS
// i-lucide-search               🔍 Busca
// i-lucide-pen-line             ✏️ Editar
// i-lucide-code                 💻 Código
// i-lucide-workflow             🔄 Automação
// i-lucide-blocks               📦 Integrações
// i-lucide-toy-brick            🧱 Macro
//
// 🛡️ SEGURANÇA
// i-lucide-shield               🛡️ Segurança
// i-lucide-shield-plus          🛡️ Segurança+
//
// 📊 DADOS
// i-lucide-chart-spline         📊 Relatórios
// i-lucide-tags                 🏷️ Tags
// i-lucide-clock-alert          ⏰ SLA/Alerta
// i-lucide-list-filter          📋 Filtro
//
// ➡️ NAVEGAÇÃO E SETAS
// i-lucide-arrow-left           ← Voltar
// i-lucide-arrow-right          → Avançar
// i-lucide-arrow-left-to-line   ← Voltar (c/ linha)
// i-lucide-arrow-right-to-line  → Avançar (c/ linha)
// i-lucide-arrow-up-down        ↕ Vertical
// i-lucide-chevron-left         ‹ Seta fina esquerda
// i-lucide-chevron-right        › Seta fina direita
// i-lucide-chevron-up           ⌃ Seta fina cima
// i-lucide-chevron-down         ⌄ Seta fina baixo
// i-lucide-menu                 ☰ Menu
//
// 🔄 AÇÕES
// i-lucide-refresh-ccw          🔄 Atualizar
// i-lucide-x                    ❌ Fechar
// ============================================================================

/* ⚠️ NÃO ALTERE ABAIXO, A MENOS QUE SAIBA O QUE ESTÁ FAZENDO */
(() => {
  const TAG_ATTR = 'data-lovty-inject';

  const ITEMS = [
    { label: LABEL_WA,   href: `https://wa.me/${PHONE}?text=${encodeURIComponent(PREFILL)}`, icon: ICON_WA,   target: '_blank' },
    { label: LABEL_SITE, href: SITE_URL,                                                      icon: ICON_SITE, target: '_self'  },
  ];

  const norm = s => (s || '').replace(/\s+/g,' ').trim();
  const getText = el => norm(el?.innerText || el?.textContent || '');

  function findSidebar() {
    return document.querySelector('aside');
  }

  // Localiza o <ul> raiz que contém "Configurações" e "Aplicativos do Painel"
  function findRootUl() {
    const aside = findSidebar();
    if (!aside) return null;
    const allUls = aside.querySelectorAll('ul');
    for (const ul of allUls) {
      const lis = Array.from(ul.children).filter(n => n.tagName?.toLowerCase() === 'li');
      const texts = lis.map(li => getText(li));
      const hasSettings = texts.some(t => /configurações/i.test(t) || /settings/i.test(t));
      const hasApps = texts.some(t => /aplicativos do painel/i.test(t) || /dashboard apps/i.test(t));
      if (hasSettings && hasApps) return ul;
    }
    return null;
  }

  function findDirectLiByText(ul, regex) {
    const lis = Array.from(ul.querySelectorAll(':scope > li'));
    return lis.find(li => regex.test(getText(li)));
  }

  function findTemplateLi(ul) {
    return (
      findDirectLiByText(ul, /aplicativos do painel/i) ||
      findDirectLiByText(ul, /dashboard apps/i) ||
      Array.from(ul.querySelectorAll(':scope > li')).find(li => li.querySelector('[class*="i-lucide"]'))
    );
  }

  function ensureLinkTrigger(li, iconClass, label, href, target) {
    let trigger = li.querySelector(':scope a, :scope button, :scope [role="button"]') || li;

    if (trigger.tagName.toLowerCase() !== 'a') {
      const link = document.createElement('a');
      link.className = trigger.className || '';
      while (trigger.firstChild) link.appendChild(trigger.firstChild);
      trigger.replaceWith(link);
      trigger = link;
    }

    const iconEl = trigger.querySelector('[class*="i-lucide"]');
    if (iconEl && iconClass) iconEl.className = `${iconClass} size-4`;

    const labelEl =
      trigger.querySelector('.text-sm, span[class*="truncate"]') ||
      trigger.querySelector('span') ||
      trigger;
    labelEl.textContent = label;

    trigger.setAttribute('href', href);
    trigger.setAttribute('role', 'link');
    trigger.setAttribute('tabindex', '0');
    trigger.setAttribute('target', target || '_self');
    trigger.setAttribute('rel', 'noopener noreferrer');

    return trigger;
  }

  function buildLiFromTemplate(templateLi, { label, href, icon, target }) {
    const li = templateLi.cloneNode(true);

    li.removeAttribute('id');
    li.querySelectorAll('[aria-expanded],[data-state],[aria-current]').forEach(n => {
      n.removeAttribute('aria-expanded'); n.removeAttribute('data-state'); n.removeAttribute('aria-current');
    });
    li.querySelectorAll('.active,.selected').forEach(n => n.classList.remove('active','selected'));

    const sub = li.querySelector(':scope > ul'); if (sub) sub.remove();

    ensureLinkTrigger(li, icon, label, href, target);
    li.setAttribute(TAG_ATTR,'1');
    return li;
  }

  function injectOnce() {
    const rootUl = findRootUl();
    if (!rootUl) return false;

    const liAnchor =
      findDirectLiByText(rootUl, /configurações/i) ||
      findDirectLiByText(rootUl, /settings/i);
    const liTemplate = findTemplateLi(rootUl);

    if (!liAnchor || !liTemplate) return false;

    rootUl.querySelectorAll(`:scope > li[${TAG_ATTR}]`).forEach(n => n.remove());

    let ref = liAnchor.nextSibling;
    ITEMS.forEach(cfg => {
      const li = buildLiFromTemplate(liTemplate, cfg);
      if (ref) rootUl.insertBefore(li, ref);
      else rootUl.appendChild(li);
      ref = li.nextSibling;
    });

    return true;
  }

  function whenReady(cb, max = 80, step = 150) {
    let tries = 0;
    const tick = () => {
      if (injectOnce()) return cb(true);
      tries++;
      if (tries >= max) return cb(false);
      setTimeout(tick, step);
    };
    tick();
  }

  function attachObserver() {
    const aside = findSidebar();
    if (!aside) return;
    const mo = new MutationObserver(() => {
      const has = document.querySelector(`li[${TAG_ATTR}]`);
      if (!has) injectOnce();
    });
    mo.observe(aside, { childList: true, subtree: true });
  }

  whenReady(() => {
    attachObserver();
  });
})();
</script>
