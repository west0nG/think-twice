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
  bridge: '<path d="M2 18h20M6 5v16M18 5v16M2 12c3 0 4-3 4-4 1.5 3 3.5 4 6 4s4.5-1 6-4c0 1 1 4 4 4M12 12v6"/>',
  card: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18m-14 5h4"/>',
  signal: '<path d="M4 20v-4m5 4v-7m5 7V9m5 11V5"/>',
  wifi: '<path d="M3 9a14 14 0 0 1 18 0M6 12.5a9 9 0 0 1 12 0m-9 3.4a4 4 0 0 1 6 0M12 19h.01"/>',
  battery: '<rect x="1.5" y="6.5" width="19.5" height="11" rx="3"/><path d="M23 10v4"/><rect x="4" y="9" width="13" height="6" rx="1" fill="currentColor" stroke="none"/>'
};

const screen = document.querySelector('#screen');
const device = document.querySelector('.device');
const dialog = document.querySelector('#payment-dialog');
const announcement = document.querySelector('#announcement');
const storageKey = 'think-twice-demo-v2';
const textSizes = { standard: 'Standard', large: 'Large', 'extra-large': 'Extra large' };
const initialState = {
  messageRead: false,
  walletPaid: false,
  tollStatus: 'idle',
  askedKaren: false,
  karenNote: '',
  textSize: 'standard'
};
const protectedCard = { name: 'Think Twice Card', number: '•••• 4821' };
const checkout = { card: protectedCard, merchant: 'Oak Market', amount: '$18.42', confirmation: 'OM-2048' };
const toll = {
  card: protectedCard,
  provider: 'Bayline Tolls',
  bridge: 'Bayline Bridge',
  amount: '$12.75',
  date: 'Nov 14',
  domain: 'bayline-notice.example',
  officialDomain: 'baylinetolls.example',
  phone: '+1 (415) 555-0146',
  time: '4:55 PM'
};
const paymentUrl = `https://${toll.domain}/pay`;
const message = `Bayline Tolls: Your ${toll.date} crossing has an unpaid toll of ${toll.amount}. Pay by 6 PM today to avoid a $25 late fee.`;
const notePrompt = 'What were you trying to pay for?';
const outcomes = {
  pending: {
    title: 'Payment paused',
    text: 'No money was sent. Waiting for Emily.',
    familyStatus: 'Waiting for review',
    icon: 'pause'
  },
  ready: {
    title: 'Ready to try again',
    text: 'Emily approved one retry. No money was sent.',
    familyStatus: 'Approved. Waiting for Karen to pay.',
    icon: 'check'
  },
  paid: { title: 'Payment complete', familyStatus: 'Payment complete', icon: 'check' },
  declined: {
    title: 'Payment declined',
    text: 'Emily declined the request. No money was sent.',
    familyStatus: 'Request declined. No money was sent.',
    icon: 'stop'
  },
  cancelled: {
    title: 'Request canceled',
    text: 'No money was sent.',
    familyStatus: 'Karen canceled the request. No money was sent.',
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

    // In the earlier demo, approval also completed the simulated payment.
    const status = saved.tollStatus === 'approved' ? 'paid' : saved.tollStatus;
    return {
      messageRead: saved.messageRead === true,
      walletPaid: saved.walletPaid === true,
      tollStatus: Object.hasOwn(outcomes, status) ? status : 'idle',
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
  const outcome = outcomes[state.tollStatus];
  return `<section class="launcher">
    <h1 class="sr-only" tabindex="-1">Karen’s phone</h1>
    <div class="launcher-grid">
      <a class="app-link" href="#karen/wallet">
        <span class="app-tile wallet">${icon('wallet')}</span>
        Wallet
      </a>
      <a class="app-link" href="#karen/messages" ${state.messageRead ? '' : 'aria-label="Messages, 1 unread"'}>
        <span class="app-tile messages">${icon('messages')}${state.messageRead ? '' : '<span class="unread" aria-hidden="true">1</span>'}</span>
        Messages
      </a>
      <a class="app-link" href="#karen/settings">
        <span class="app-tile settings">${icon('settings')}</span>
        Settings
      </a>
    </div>
    ${outcome ? `<a class="launcher-status" href="#karen/browser">
      ${mark(outcome.icon, state.tollStatus)}<span>${state.askedKaren && !state.karenNote && state.tollStatus === 'pending' ? 'Emily asked for details' : outcome.title}<small>${toll.amount}</small></span><span class="chevron">${icon('chevron')}</span>
    </a>` : ''}
  </section>`;
}

function inboxScreen() {
  return `${heading('Messages', '#karen', 'Phone home')}
    <section class="inbox">
      <a class="thread-row" href="#karen/thread">
        <span class="contact-icon">${icon('person')}</span>
        <span class="thread-line">
          <span class="thread-meta"><strong>${toll.phone}</strong><time>${toll.time}</time></span>
          <span class="thread-preview">${message}</span>
        </span>
        ${state.messageRead ? '' : '<span class="thread-dot"><span class="sr-only">Unread</span></span>'}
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
  return `${heading(toll.phone, '#karen/messages', 'Back to messages', `<span class="contact-icon">${icon('person')}</span>`)}
    <section class="conversation">
      <time class="timestamp">Today ${toll.time}</time>
      ${bubble(true)}
    </section>`;
}

function receipt(outcome, provider, amount, status = '', controls = '') {
  return `<section class="result" aria-live="polite">
    ${mark(outcome.icon, status)}
    <h1 tabindex="-1">${outcome.title}</h1>
    ${outcome.text ? `<p>${outcome.text}</p>` : ''}
    ${rows([
      ['To', provider],
      ['Amount', amount, 'amount'],
      ...(outcome.confirmation ? [['Confirmation', outcome.confirmation]] : [])
    ])}
    ${controls}
  </section>`;
}

function karenReviewControls(status) {
  if (status === 'ready') {
    return `<a class="action blue" href="#karen/checkout">Return to checkout</a>
      ${button('Cancel request', 'confirm-cancel', 'outline')}`;
  }
  if (status !== 'pending') return '';

  const response = !state.askedKaren ? '' : state.karenNote
    ? `<section class="shared-note"><h2>Note sent to Emily</h2><p data-karen-note></p></section>`
    : `<form class="note-form">
        <h2>Emily asked for details</h2>
        <label for="karen-note">${notePrompt}</label>
        <textarea id="karen-note" name="note" maxlength="240" rows="3" required></textarea>
        <button type="submit" class="action">Send to Emily</button>
      </form>`;

  return `${response}
    ${button('Cancel request', 'confirm-cancel', 'outline')}
    ${button('What Emily can see', 'review-arrangement', 'quiet')}`;
}

function browserScreen() {
  const status = state.tollStatus;
  const outcome = outcomes[status];
  const atCheckout = status === 'idle' || (status === 'ready' && route.view === 'checkout');
  const backHref = status === 'ready' && route.view === 'checkout' ? '#karen/browser' : '#karen/thread';
  const backLabel = backHref === '#karen/browser' ? 'Back to payment status' : 'Back to text message';

  return `<header class="browser-bar" aria-label="Browser">
    ${back(backHref, backLabel)}
    <div class="address">${icon('lock')}<span>${toll.domain}</span></div>
  </header>
  <article class="toll-site">
    <div class="toll-brand">${icon('bridge')} ${toll.provider}</div>
    <div class="checkout">
      ${atCheckout
        ? `<h1 tabindex="-1">Pay toll</h1>
          ${status === 'ready' ? '<p class="approval-note">Approved for one payment. No money was sent.</p>' : ''}
          <div class="card">${rows([
            ['Crossing', toll.bridge],
            ['Trip date', toll.date],
            ['Total due', toll.amount, 'amount']
          ])}</div>
          ${paymentMethod(toll.card)}
          ${button(`Pay ${toll.amount}`, 'pay-toll', 'blue')}`
        : receipt(outcome, toll.provider, toll.amount, status, karenReviewControls(status))}
    </div>
  </article>`;
}

function settingsScreen() {
  return `${heading('Settings', '#karen', 'Phone home')}
    <section class="settings-screen">
      <fieldset class="card text-options">
        <legend>Text size</legend>
        ${Object.entries(textSizes).map(([size, label]) => `<label class="text-option">
          <input type="radio" name="text-size" value="${size}"${size === state.textSize ? ' checked' : ''}>
          <span>${label}</span>
        </label>`).join('')}
      </fieldset>
      ${button('Review arrangement', 'review-arrangement', 'outline')}
    </section>`;
}

function walletScreen() {
  return `${heading('Wallet', '#karen', 'Phone home')}
    <section class="wallet-screen">
      ${state.walletPaid
        ? receipt({
            title: 'Payment complete',
            icon: 'check',
            confirmation: checkout.confirmation
          }, checkout.merchant, checkout.amount)
        : `<div class="wallet-card" aria-label="Saved debit card">
            <div class="wallet-card-top"><span>${checkout.card.name}</span>${icon('contactless')}</div>
            <div class="wallet-card-bottom"><span>${checkout.card.number}</span><strong>VISA</strong></div>
          </div>
          <div class="wallet-charge">
            <p>${checkout.merchant}</p>
            <strong>${checkout.amount}</strong>
          </div>
          ${button(icon('contactless') + 'Tap to pay', 'pay-wallet', 'tap-pay')}`}
    </section>`;
}

function alertsScreen() {
  const status = state.tollStatus;
  const outcome = outcomes[status];
  return `${heading('Alerts')}
    <section class="alerts">
      ${outcome ? `<article class="alert-card ${status}">
        ${mark(status === 'pending' ? 'bell' : outcome.icon, status)}
        <div class="alert-copy">
          <strong>${status === 'pending' ? 'Karen’s payment was paused' : outcome.familyStatus}</strong>
          <p>${toll.amount} · ${toll.provider}</p>
          <a class="action ${status === 'pending' ? '' : 'outline'}" href="#emily/review">${status === 'pending' ? 'Review payment' : 'View payment'}</a>
        </div>
      </article>` : `<div class="empty">${icon('bell')} No alerts</div>`}
    </section>`;
}

function reviewScreen() {
  const status = state.tollStatus;
  const outcome = outcomes[status];
  if (!outcome) return alertsScreen();

  return `${heading('Payment review', '#emily', 'Back to alerts')}
    <article class="review">
      <div class="card">
        <p class="review-status ${status}">${mark(outcome.icon, status)} <strong>${outcome.familyStatus}</strong></p>
        ${rows([
          ['From', 'Karen'],
          ['Claimed payee', toll.provider],
          ['Purpose', `Toll for ${toll.bridge}`],
          ['Amount', toll.amount, 'amount']
        ])}
      </div>
      <section class="card">
        <h2>AI summary</h2>
        <p>Karen tried to pay a toll from a text link with a domain different from the toll agency’s.</p>
      </section>
      <section class="card">
        <h2>Why it was paused</h2>
        <div class="risk-class">${icon('alert')} Possible toll impersonation</div>
        <ul class="risks">
          <li>The link uses <code>${toll.domain}</code>. The agency uses <code>${toll.officialDomain}</code>.</li>
          <li>${toll.phone} is outside Karen’s contacts.</li>
          <li>The text demands payment by 6 PM and threatens a $25 late fee.</li>
        </ul>
        <details class="original"><summary>Related text message</summary>${bubble(false)}</details>
      </section>
      ${state.karenNote ? '<section class="card shared-note"><h2>Note from Karen</h2><p data-karen-note></p></section>' : ''}
      ${status === 'pending' ? `<div class="review-actions">
        ${state.askedKaren ? (
          state.karenNote ? '' : '<p class="waiting-note">Waiting for Karen’s reply.</p>'
        ) : button('Ask Karen', 'ask-karen', 'outline ask-karen')}
        ${button('Decline', 'decline', 'danger')}
        ${button('Allow retry', 'confirm-approval')}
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
  const pending = state.tollStatus === 'pending';
  emilyLink.querySelector('.role-dot').hidden = !pending;
  if (pending) emilyLink.setAttribute('aria-label', 'Emily, payment awaiting review');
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
  if (role === 'emily' && view === 'review' && state.tollStatus === 'idle') {
    history.replaceState(null, '', '#emily');
    view = 'home';
  }
  if (view === 'checkout' && state.tollStatus !== 'ready') {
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
  await changeState(current => from.includes(current.tollStatus) ? { tollStatus: status } : null);
  if (dialog.open) dialog.close();
  render({ focus: true, resetScroll: true });
  announcement.textContent = route.role === 'emily'
    ? outcomes[state.tollStatus]?.familyStatus ?? ''
    : outcomes[state.tollStatus]?.text ?? '';
}

const actions = {
  async reset() {
    await changeState(() => initialState);
    lastRoute.emily = '#emily';
    history.replaceState(null, '', '#karen');
    applyRoute(true);
    announcement.textContent = 'Demo reset.';
  },
  async 'pay-wallet'() {
    await changeState(current => current.walletPaid ? null : { walletPaid: true });
    render({ focus: true });
  },
  async 'pay-toll'() {
    const retry = route.view === 'checkout';
    const changed = await changeState(current => {
      if (current.tollStatus === 'ready' && retry) return { tollStatus: 'paid' };
      if (current.tollStatus !== 'idle') return null;

      const requiresReview = toll.card === protectedCard && toll.domain !== toll.officialDomain;
      return { tollStatus: requiresReview ? 'pending' : 'paid' };
    });
    if (state.tollStatus === 'paid' && route.view === 'checkout') {
      history.replaceState(null, '', '#karen/browser');
      applyRoute(true);
    } else {
      render({ focus: true });
    }
    if (changed && state.tollStatus === 'pending' && route.role === 'karen' && route.view === 'browser') {
      openDialog('Payment paused', 'No money was sent. Emily has been notified.', 'shield', button('OK', 'close-dialog'));
    }
  },
  'close-dialog'() { dialog.close(); },
  'review-arrangement'() {
    openDialog('Review arrangement',
      'Think Twice checks payments made with your Think Twice Card. For a paused payment, Emily sees the payee, amount, purpose, risk details and related text message. She also sees any note you choose to send.',
      'shield', button('Done', 'close-dialog'));
  },
  'confirm-approval'() {
    openDialog('Allow Karen to try again?',
      `Karen can make one payment of ${toll.amount} at checkout. No money will be sent now.`, 'check',
      button('Back', 'close-dialog', 'outline') + button('Allow retry', 'approve'));
  },
  'confirm-cancel'() {
    openDialog('Cancel this request?',
      'This closes Emily’s review. No money will be sent.', 'stop',
      button('Keep request', 'close-dialog', 'outline') + button('Cancel request', 'cancel-request', 'danger'));
  },
  async 'ask-karen'() {
    const changed = await changeState(current => current.tollStatus === 'pending' && !current.askedKaren
      ? { askedKaren: true }
      : null);
    render({ focus: true });
    if (changed) announcement.textContent = 'Question sent to Karen.';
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
    current.tollStatus === 'pending' && current.askedKaren && !current.karenNote ? { karenNote: note } : null);
  render({ focus: true });
  if (changed) announcement.textContent = 'Note sent to Emily.';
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
  if (state.tollStatus !== previous.tollStatus) {
    if (dialog.open) dialog.close();
    if ((route.view === 'review' && state.tollStatus === 'idle') ||
        (route.view === 'checkout' && state.tollStatus !== 'ready')) {
      applyRoute(false);
    } else {
      render();
    }
    if (state.tollStatus === 'pending' && route.role === 'emily') {
      announcement.textContent = 'Karen’s payment was paused.';
    } else {
      const outcome = outcomes[state.tollStatus];
      announcement.textContent = route.role === 'emily' ? outcome?.familyStatus ?? '' : outcome?.text ?? outcome?.title ?? '';
    }
  } else if (state.askedKaren !== previous.askedKaren || state.karenNote !== previous.karenNote) {
    render();
    if (route.role === 'karen' && state.askedKaren && !state.karenNote) {
      announcement.textContent = 'Emily asked for details.';
    } else if (route.role === 'emily' && state.karenNote) {
      announcement.textContent = 'Karen sent a note.';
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
