const icons = {
  shield: '<path d="M12 22s7-3 7-10V5l-7-3-7 3v7c0 7 7 10 7 10Z"/><path d="m9 12 2 2 4-4"/>',
  person: '<circle cx="12" cy="7.5" r="3.5"/><path d="M4.5 21v-1.5a6 6 0 0 1 6-6h3a6 6 0 0 1 6 6V21"/>',
  reset: '<path d="M3 12a9 9 0 1 1 2.7 6.4M3 12V6m0 6h6"/>',
  messages: '<path d="M20.5 13a3 3 0 0 1-3 3H11l-5.5 3V16a3 3 0 0 1-3-3V7.5a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3Z"/><path d="M7 9h9m-9 3.5h6"/>',
  wallet: '<path d="M20.5 8V6a2 2 0 0 0-2-2h-13A2.5 2.5 0 0 0 3 6.5m0 0A2.5 2.5 0 0 0 5.5 9h15A1.5 1.5 0 0 1 22 10.5v8a1.5 1.5 0 0 1-1.5 1.5h-15A2.5 2.5 0 0 1 3 17.5v-11ZM22 12h-5.5a2.5 2.5 0 0 0 0 5H22m-4.5-2.5h.01"/>',
  contactless: '<path d="M5 10a4 4 0 0 1 0 4m3.6-6.1a7.5 7.5 0 0 1 0 8.2m3.7-10.4a11 11 0 0 1 0 12.6m3.7-14.8a14.5 14.5 0 0 1 0 17"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M9.5 3h5l.8 2.7 2 .9 2.6-.8 2.1 3.7-2 1.8v2.3l2 1.8-2.1 3.7-2.6-.8-2 .9-.8 2.8h-5l-.8-2.8-2-.9-2.6.8L2 15.4l2-1.8v-2.3L2 9.5l2.1-3.7 2.6.8 2-.9L9.5 3Z"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12a2.1 2.1 0 0 0 4 0"/>',
  chevron: '<path d="m9 6 6 6-6 6"/>',
  back: '<path d="M20 12H5m6 6-6-6 6-6"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/>',
  pause: '<circle cx="12" cy="12" r="9"/><path d="M10 8.5v7m4-7v7"/>',
  stop: '<circle cx="12" cy="12" r="9"/><path d="m6 18 12-12"/>',
  alert: '<path d="M10.3 4.5 2.8 18a1.4 1.4 0 0 0 1.2 2h16a1.4 1.4 0 0 0 1.2-2L13.7 4.5a1.9 1.9 0 0 0-3.4 0ZM12 9v4m0 3h.01"/>',
  external: '<path d="M13 5h6v6m0-6-9 9m7-1v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h5"/>',
  parcel: '<path d="m3 7 9-4 9 4v10l-9 4-9-4V7Zm0 0 9 4 9-4M12 11v10M7.5 5l9 4v4"/>',
  card: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18m-14 5h4"/>',
  signal: '<path d="M4 20v-4m5 4v-7m5 7V9m5 11V5"/>',
  wifi: '<path d="M3 9a14 14 0 0 1 18 0M6 12.5a9 9 0 0 1 12 0m-9 3.4a4 4 0 0 1 6 0M12 19h.01"/>',
  battery: '<rect x="1.5" y="6.5" width="19.5" height="11" rx="3"/><path d="M23 10v4"/><rect x="4" y="9" width="13" height="6" rx="1" fill="currentColor" stroke="none"/>'
};

const screen = document.querySelector('#screen');
const device = document.querySelector('.device');
const dialog = document.querySelector('#payment-dialog');
const announcement = document.querySelector('#announcement');
const storageKey = 'think-twice-demo-zh-v1';
const textSizes = { standard: '标准', large: '大', 'extra-large': '特大' };
const initialState = {
  messageRead: false,
  walletPaid: false,
  deliveryStatus: 'idle',
  askedKaren: false,
  karenNote: '',
  textSize: 'standard'
};
const protectedCard = { name: '三思卡', number: '•••• 4821' };
const checkout = { card: protectedCard, merchant: '邻里超市', amount: '¥36.80', confirmation: 'LS-2048' };
const delivery = {
  card: protectedCard,
  provider: '云桥快递',
  trackingSuffix: '7261',
  amount: '¥8.80',
  domain: 'yunqiao-help.example',
  officialDomain: 'yunqiao.example',
  sender: '陌生号码',
  time: '16:55'
};
const paymentUrl = `https://${delivery.domain}/pay`;
const message = `【${delivery.provider}】您的包裹（尾号 ${delivery.trackingSuffix}）需补缴运费 ${delivery.amount}。请在今晚 8 点前点击链接付款，逾期包裹将退回。`;
const notePrompt = '您是想付哪一笔费用？';
const outcomes = {
  pending: {
    title: '付款已暂停',
    text: '尚未扣款，正在等小雨确认。',
    familyStatus: '待确认',
    icon: 'pause'
  },
  ready: {
    title: '可以重新付款',
    text: '小雨已同意您重新付款一次。目前还没扣款。',
    familyStatus: '已同意，等王阿姨重新付款。',
    icon: 'check'
  },
  paid: { title: '付款成功', familyStatus: '付款成功', icon: 'check' },
  declined: {
    title: '付款请求已拒绝',
    text: '小雨拒绝了付款请求。尚未扣款。',
    familyStatus: '已拒绝，尚未扣款。',
    icon: 'stop'
  },
  cancelled: {
    title: '付款请求已取消',
    text: '尚未扣款。',
    familyStatus: '王阿姨已取消付款请求。尚未扣款。',
    icon: 'stop'
  }
};

const lastRoute = { karen: '#karen', emily: '#emily' };
let state = readState() ?? { ...initialState };
let route = { role: 'karen', view: 'home' };
let dialogReturnTo = null;

function readState() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (!saved) return null;

    const status = saved.deliveryStatus;
    return {
      messageRead: saved.messageRead === true,
      walletPaid: saved.walletPaid === true,
      deliveryStatus: Object.hasOwn(outcomes, status) ? status : 'idle',
      askedKaren: saved.askedKaren === true,
      karenNote: typeof saved.karenNote === 'string' ? saved.karenNote.slice(0, 240) : '',
      textSize: Object.hasOwn(textSizes, saved.textSize) ? saved.textSize : 'standard'
    };
  } catch {
    // Role switching still works without browser storage.
    return null;
  }
}

async function changeState(update) {
  function commit() {
    state = readState() ?? state;
    const patch = update(state);
    if (!patch) return false;
    state = { ...state, ...patch };
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
      // Keep the current tab usable when browser storage is unavailable.
    }
    return true;
  }

  // Serialize writes in same-origin tabs so cancellation and approval cannot overwrite each other.
  return navigator.locks ? navigator.locks.request(storageKey, commit) : commit();
}

function icon(name) {
  return `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
}

function mark(graphic, status = '') {
  return `<span class="result-mark ${status}">${icon(graphic)}</span>`;
}

function button(label, action, color = '') {
  return `<button class="action ${color}" type="button" data-action="${action}">${label}</button>`;
}

function back(href, label) {
  return `<a class="icon-button" href="${href}" aria-label="${label}">${icon('back')}</a>`;
}

function heading(title, href, label, trailing = '') {
  return `<header class="app-header">
    ${href ? back(href, label) : ''}
    <h1 tabindex="-1">${title}</h1>
    ${trailing}
  </header>`;
}

function rows(items) {
  return `<dl class="details">${items.map(([label, value, style = '']) =>
    `<div><dt>${label}</dt><dd class="${style}">${value}</dd></div>`).join('')}</dl>`;
}

function paymentMethod(card) {
  return `<div class="method">${icon('card')} ${card.name} ${card.number}</div>`;
}

function homeScreen() {
  const outcome = outcomes[state.deliveryStatus];
  return `<section class="launcher">
    <h1 class="sr-only" tabindex="-1">王阿姨的手机</h1>
    <div class="launcher-grid">
      <a class="app-link" href="#karen/wallet">
        <span class="app-tile wallet">${icon('wallet')}</span>
        钱包
      </a>
      <a class="app-link" href="#karen/messages" ${state.messageRead ? '' : 'aria-label="短信，1 条未读"'}>
        <span class="app-tile messages">${icon('messages')}${state.messageRead ? '' : '<span class="unread" aria-hidden="true">1</span>'}</span>
        短信
      </a>
      <a class="app-link" href="#karen/settings">
        <span class="app-tile settings">${icon('settings')}</span>
        设置
      </a>
    </div>
    ${outcome ? `<a class="launcher-status" href="#karen/browser">
      ${mark(outcome.icon, state.deliveryStatus)}<span>${state.askedKaren && !state.karenNote && state.deliveryStatus === 'pending' ? '小雨想了解这笔付款' : outcome.title}<small>${delivery.amount}</small></span><span class="chevron">${icon('chevron')}</span>
    </a>` : ''}
  </section>`;
}

function inboxScreen() {
  return `${heading('短信', '#karen', '返回手机主页')}
    <section class="inbox">
      <a class="thread-row" href="#karen/thread">
        <span class="contact-icon">${icon('person')}</span>
        <span class="thread-line">
          <span class="thread-meta"><strong>${delivery.sender}</strong><time>${delivery.time}</time></span>
          <span class="thread-preview">${message}</span>
        </span>
        ${state.messageRead ? '' : '<span class="thread-dot"><span class="sr-only">未读</span></span>'}
      </a>
    </section>`;
}

function bubble(interactive) {
  return `<div class="bubble">
    <p>${message}</p>
    ${interactive
      ? `<a class="sms-link" href="#karen/browser">${paymentUrl} ${icon('external')}</a>`
      : `<span class="evidence-link">${paymentUrl}</span>`}
  </div>`;
}

function threadScreen() {
  return `${heading(delivery.sender, '#karen/messages', '返回短信列表', `<span class="contact-icon">${icon('person')}</span>`)}
    <section class="conversation">
      <time class="timestamp">今天 ${delivery.time}</time>
      ${bubble(true)}
    </section>`;
}

function receipt(outcome, provider, amount, status = '', controls = '') {
  return `<section class="result" aria-live="polite">
    ${mark(outcome.icon, status)}
    <h1 tabindex="-1">${outcome.title}</h1>
    ${outcome.text ? `<p>${outcome.text}</p>` : ''}
    ${rows([
      ['收款方', provider],
      ['金额', amount, 'amount'],
      ...(outcome.confirmation ? [['交易编号', outcome.confirmation]] : [])
    ])}
    ${controls}
  </section>`;
}

function karenReviewControls(status) {
  if (status === 'ready') {
    return `<a class="action blue" href="#karen/checkout">返回付款页</a>
      ${button('取消付款请求', 'confirm-cancel', 'outline')}`;
  }
  if (status !== 'pending') return '';

  const response = !state.askedKaren ? '' : state.karenNote
    ? `<section class="shared-note"><h2>已发给小雨的说明</h2><p data-karen-note></p></section>`
    : `<form class="note-form">
        <h2>小雨想了解这笔付款</h2>
        <label for="karen-note">${notePrompt}</label>
        <textarea id="karen-note" name="note" maxlength="240" rows="3" required></textarea>
        <button type="submit" class="action">发送给小雨</button>
      </form>`;

  return `${response}
    ${button('取消付款请求', 'confirm-cancel', 'outline')}
    ${button('小雨能看到什么', 'review-arrangement', 'quiet')}`;
}

function browserScreen() {
  const status = state.deliveryStatus;
  const outcome = outcomes[status];
  const atCheckout = status === 'idle' || (status === 'ready' && route.view === 'checkout');
  const backHref = status === 'ready' && route.view === 'checkout' ? '#karen/browser' : '#karen/thread';
  const backLabel = backHref === '#karen/browser' ? '返回付款状态' : '返回短信';

  return `<header class="browser-bar" aria-label="浏览器">
    ${back(backHref, backLabel)}
    <div class="address">${icon('lock')}<span>${delivery.domain}</span></div>
  </header>
  <article class="delivery-site">
    <div class="delivery-brand">${icon('parcel')} ${delivery.provider}</div>
    <div class="checkout">
      ${atCheckout
        ? `<h1 tabindex="-1">补缴快递运费</h1>
          ${status === 'ready' ? '<p class="approval-note">小雨已同意这笔付款。目前还没扣款。</p>' : ''}
          <div class="card">${rows([
            ['运单尾号', delivery.trackingSuffix],
            ['费用类型', '补缴运费'],
            ['应付金额', delivery.amount, 'amount']
          ])}</div>
          ${paymentMethod(delivery.card)}
          ${button(`支付 ${delivery.amount}`, 'pay-delivery', 'blue')}`
        : receipt(outcome, delivery.provider, delivery.amount, status, karenReviewControls(status))}
    </div>
  </article>`;
}

function settingsScreen() {
  return `${heading('设置', '#karen', '返回手机主页')}
    <section class="settings-screen">
      <fieldset class="card text-options">
        <legend>字体大小</legend>
        ${Object.entries(textSizes).map(([size, label]) => `<label class="text-option">
          <input type="radio" name="text-size" value="${size}"${size === state.textSize ? ' checked' : ''}>
          <span>${label}</span>
        </label>`).join('')}
      </fieldset>
      ${button('家人协助说明', 'review-arrangement', 'outline')}
    </section>`;
}

function walletScreen() {
  return `${heading('钱包', '#karen', '返回手机主页')}
    <section class="wallet-screen">
      ${state.walletPaid
        ? receipt({
            title: '付款成功',
            icon: 'check',
            confirmation: checkout.confirmation
          }, checkout.merchant, checkout.amount)
        : `<div class="wallet-card" aria-label="已绑定的三思卡">
            <div class="wallet-card-top"><span>${checkout.card.name}</span>${icon('contactless')}</div>
            <div class="wallet-card-bottom"><span>${checkout.card.number}</span></div>
          </div>
          <div class="wallet-charge">
            <p>${checkout.merchant}</p>
            <strong>${checkout.amount}</strong>
          </div>
          ${button(icon('contactless') + '碰一碰付款', 'pay-wallet', 'tap-pay')}`}
    </section>`;
}

function alertsScreen() {
  const status = state.deliveryStatus;
  const outcome = outcomes[status];
  return `${heading('付款提醒')}
    <section class="alerts">
      ${outcome ? `<article class="alert-card ${status}">
        ${mark(status === 'pending' ? 'bell' : outcome.icon, status)}
        <div class="alert-copy">
          <strong>${status === 'pending' ? '王阿姨的一笔付款已暂停' : outcome.familyStatus}</strong>
          <p>${delivery.amount} · ${delivery.provider}</p>
          <a class="action ${status === 'pending' ? '' : 'outline'}" href="#emily/review">${status === 'pending' ? '查看并确认' : '查看付款详情'}</a>
        </div>
      </article>` : `<div class="empty">${icon('bell')} 暂无提醒</div>`}
    </section>`;
}

function reviewScreen() {
  const status = state.deliveryStatus;
  const outcome = outcomes[status];
  if (!outcome) return alertsScreen();

  return `${heading('付款确认', '#emily', '返回提醒列表')}
    <article class="review">
      <div class="card">
        <p class="review-status ${status}">${mark(outcome.icon, status)} <strong>${outcome.familyStatus}</strong></p>
        ${rows([
          ['付款人', '王阿姨'],
          ['对方自称', delivery.provider],
          ['付款用途', '补缴快递运费'],
          ['金额', delivery.amount, 'amount']
        ])}
      </div>
      <section class="card">
        <h2>智能摘要</h2>
        <p>王阿姨点开短信里的链接，准备补缴快递运费。付款网址与快递公司官网不同。</p>
      </section>
      <section class="card">
        <h2>为什么暂停</h2>
        <div class="risk-class">${icon('alert')} 疑似冒充快递收费</div>
        <ul class="risks">
          <li>付款网址是 <code>${delivery.domain}</code>，快递公司官网是 <code>${delivery.officialDomain}</code>。</li>
          <li>短信来自陌生号码。</li>
          <li>短信要求今晚 8 点前付款，否则退回包裹。</li>
        </ul>
        <details class="original"><summary>查看原短信</summary>${bubble(false)}</details>
      </section>
      ${state.karenNote ? '<section class="card shared-note"><h2>王阿姨的说明</h2><p data-karen-note></p></section>' : ''}
      ${status === 'pending' ? `<div class="review-actions">
        ${state.askedKaren ? (
          state.karenNote ? '' : '<p class="waiting-note">正在等王阿姨回复。</p>'
        ) : button('问问王阿姨', 'ask-karen', 'outline ask-karen')}
        ${button('拒绝付款', 'decline', 'danger')}
        ${button('同意重试', 'confirm-approval')}
      </div>` : ''}
    </article>`;
}

const views = {
  karen: {
    home: homeScreen,
    messages: inboxScreen,
    thread: threadScreen,
    browser: browserScreen,
    checkout: browserScreen,
    wallet: walletScreen,
    settings: settingsScreen
  },
  emily: { home: alertsScreen, review: reviewScreen }
};

function render({ focus = false, resetScroll = false } = {}) {
  const { role, view } = route;
  document.documentElement.dataset.textSize = state.textSize;
  device.dataset.surface = role === 'karen' && view === 'home' ? 'launcher' : view;
  document.querySelector('#home-indicator').href = `#${role}`;
  for (const name of ['karen', 'emily']) {
    const link = document.querySelector(`#role-${name}`);
    link.href = lastRoute[name];
    if (name === role) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }

  const emilyLink = document.querySelector('#role-emily');
  const pending = state.deliveryStatus === 'pending';
  emilyLink.querySelector('.role-dot').hidden = !pending;
  if (pending) emilyLink.setAttribute('aria-label', '女儿小雨，有一笔付款待确认');
  else emilyLink.removeAttribute('aria-label');

  const textWasOpen = screen.querySelector('.original')?.open;
  const draft = resetScroll ? '' : screen.querySelector('#karen-note')?.value;
  screen.innerHTML = views[role][view]();
  const note = screen.querySelector('[data-karen-note]');
  const noteInput = screen.querySelector('#karen-note');
  if (note) note.textContent = state.karenNote;
  if (noteInput && draft) noteInput.value = draft;
  if (!resetScroll && textWasOpen) screen.querySelector('.original')?.setAttribute('open', '');
  if (resetScroll) screen.scrollTop = 0;
  if (focus) {
    const target = screen.querySelector('.result h1') ?? screen.querySelector('h1');
    target?.focus({ preventScroll: true });
  }
}

function applyRoute(focus) {
  if (dialog.open) dialog.close();
  const [name, next] = location.hash.slice(1).split('/');
  const role = name === 'emily' ? 'emily' : 'karen';
  let view = next && Object.hasOwn(views[role], next) ? next : 'home';
  if (role === 'emily' && view === 'review' && state.deliveryStatus === 'idle') {
    history.replaceState(null, '', '#emily');
    view = 'home';
  }
  if (view === 'checkout' && state.deliveryStatus !== 'ready') {
    history.replaceState(null, '', '#karen/browser');
    view = 'browser';
  }
  route = { role, view };
  lastRoute[role] = view === 'home' ? `#${role}` : `#${role}/${view}`;
  render({ focus, resetScroll: true });
  if (view === 'thread' && !state.messageRead) {
    void changeState(current => current.messageRead ? null : { messageRead: true }).then(() => {
      if (route.role === 'karen' && ['home', 'messages'].includes(route.view)) render();
    });
  }
}

function openDialog(title, messageText, graphic, actionsHtml) {
  dialogReturnTo = document.activeElement;
  dialog.innerHTML = `${mark(graphic, 'pending')}<h2 id="dialog-title">${title}</h2>
    <p id="dialog-message">${messageText}</p><div class="dialog-actions">${actionsHtml}</div>`;
  dialog.showModal();
  dialog.querySelector('button').focus();
}

async function moveRequest(from, status) {
  await changeState(current => from.includes(current.deliveryStatus) ? { deliveryStatus: status } : null);
  if (dialog.open) dialog.close();
  render({ focus: true, resetScroll: true });
  announcement.textContent = route.role === 'emily'
    ? outcomes[state.deliveryStatus]?.familyStatus ?? ''
    : outcomes[state.deliveryStatus]?.text ?? '';
}

const actions = {
  async reset() {
    await changeState(() => initialState);
    lastRoute.emily = '#emily';
    history.replaceState(null, '', '#karen');
    applyRoute(true);
    announcement.textContent = '演示已重置。';
  },
  async 'pay-wallet'() {
    await changeState(current => current.walletPaid ? null : { walletPaid: true });
    render({ focus: true });
  },
  async 'pay-delivery'() {
    const retry = route.view === 'checkout';
    const changed = await changeState(current => {
      if (current.deliveryStatus === 'ready' && retry) return { deliveryStatus: 'paid' };
      if (current.deliveryStatus !== 'idle') return null;

      const requiresReview = delivery.card === protectedCard && delivery.domain !== delivery.officialDomain;
      return { deliveryStatus: requiresReview ? 'pending' : 'paid' };
    });
    if (state.deliveryStatus === 'paid' && route.view === 'checkout') {
      history.replaceState(null, '', '#karen/browser');
      applyRoute(true);
    } else {
      render({ focus: true });
    }
    if (changed && state.deliveryStatus === 'pending' && route.role === 'karen' && route.view === 'browser') {
      openDialog('付款已暂停', '尚未扣款。已通知小雨。', 'shield', button('知道了', 'close-dialog'));
    }
  },
  'close-dialog'() { dialog.close(); },
  'review-arrangement'() {
    openDialog('家人协助说明',
      '只有使用三思卡的付款才会触发这项保护。付款暂停后，小雨能看到收款方、金额、用途、风险提示和这笔付款相关的短信。您主动发送的说明也会分享给小雨。',
      'shield', button('完成', 'close-dialog'));
  },
  'confirm-approval'() {
    openDialog('同意王阿姨重新付款吗？',
      `王阿姨可以回到付款页重新支付 ${delivery.amount}，仅限一次。此操作不会扣款。`, 'check',
      button('返回', 'close-dialog', 'outline') + button('同意重试', 'approve'));
  },
  'confirm-cancel'() {
    openDialog('取消这笔付款请求吗？',
      '取消后，小雨无需再确认。这笔钱不会扣除。', 'stop',
      button('继续等待', 'close-dialog', 'outline') + button('取消付款请求', 'cancel-request', 'danger'));
  },
  async 'ask-karen'() {
    const changed = await changeState(current => current.deliveryStatus === 'pending' && !current.askedKaren
      ? { askedKaren: true }
      : null);
    render({ focus: true });
    if (changed) announcement.textContent = '已向王阿姨发送问题。';
  },
  approve() { return moveRequest(['pending'], 'ready'); },
  decline() { return moveRequest(['pending'], 'declined'); },
  'cancel-request'() { return moveRequest(['pending', 'ready'], 'cancelled'); }
};

document.addEventListener('click', (event) => {
  const action = event.target.closest('button[data-action]')?.dataset.action;
  if (Object.hasOwn(actions, action)) void actions[action]();
});

screen.addEventListener('submit', async (event) => {
  const form = event.target;
  if (!form.matches('.note-form')) return;
  event.preventDefault();
  const input = form.elements.note;
  const note = input.value.trim().slice(0, 240);
  if (!note) {
    input.value = '';
    input.reportValidity();
    return;
  }

  const changed = await changeState(current =>
    current.deliveryStatus === 'pending' && current.askedKaren && !current.karenNote ? { karenNote: note } : null);
  render({ focus: true });
  if (changed) announcement.textContent = '说明已发给小雨。';
});

screen.addEventListener('change', async (event) => {
  const input = event.target;
  if (input.name !== 'text-size' || !Object.hasOwn(textSizes, input.value)) return;
  await changeState(() => ({ textSize: input.value }));
  document.documentElement.dataset.textSize = state.textSize;
});

dialog.addEventListener('close', () => {
  if (!dialog.contains(document.activeElement) && document.activeElement !== document.body) return;
  const target = dialogReturnTo?.isConnected ? dialogReturnTo : screen.querySelector('.result h1, .app-header h1');
  target?.focus({ preventScroll: true });
});

window.addEventListener('hashchange', () => applyRoute(true));
window.addEventListener('storage', (event) => {
  if (event.key !== storageKey) return;
  const previous = state;
  state = readState() ?? { ...initialState };
  if (state.deliveryStatus !== previous.deliveryStatus) {
    if (dialog.open) dialog.close();
    if ((route.view === 'review' && state.deliveryStatus === 'idle') ||
        (route.view === 'checkout' && state.deliveryStatus !== 'ready')) {
      applyRoute(false);
    } else {
      render();
    }
    if (state.deliveryStatus === 'pending' && route.role === 'emily') {
      announcement.textContent = '王阿姨的一笔付款已暂停。';
    } else {
      const outcome = outcomes[state.deliveryStatus];
      announcement.textContent = route.role === 'emily' ? outcome?.familyStatus ?? '' : outcome?.text ?? outcome?.title ?? '';
    }
  } else if (state.askedKaren !== previous.askedKaren || state.karenNote !== previous.karenNote) {
    render();
    if (route.role === 'karen' && state.askedKaren && !state.karenNote) {
      announcement.textContent = '小雨想了解这笔付款。';
    } else if (route.role === 'emily' && state.karenNote) {
      announcement.textContent = '王阿姨发来了说明。';
    }
  } else if (state.textSize !== previous.textSize ||
    (route.role === 'karen' && (state.walletPaid !== previous.walletPaid || state.messageRead !== previous.messageRead))) {
    render();
  }
});

for (const element of document.querySelectorAll('[data-icon]')) {
  element.innerHTML = icon(element.dataset.icon);
}
applyRoute(false);
