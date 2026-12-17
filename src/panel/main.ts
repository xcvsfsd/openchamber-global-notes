// 全局笔记：扩展自身存储（instance scope），所有项目/会话共用同一份；
// 本扩展不声明任何 capability，也不提供 service/tool，AI 默认没有读取入口。
import { connectHost } from '@openchamber/sdk';
import { applyHostReady } from '@openchamber/sdk/ui';

interface Note {
  id: string;
  body: string;
  createdAt: number;
  updatedAt: number;
  importance: number; // 3=重要 2=普通（缺省） 1=低
}

const IMP_LABEL: Record<number, string> = { 3: '重要', 2: '普通', 1: '低' };
const normalizeImp = (v: unknown): number =>
  typeof v === 'number' && Number.isFinite(v) ? Math.min(3, Math.max(1, Math.round(v))) : 2;
// 先按重要级降序，同级按添加时间降序（最新添加在前面）
const sortNotes = (arr: Note[]): Note[] =>
  arr.sort((a, b) => (b.importance - a.importance) || (b.createdAt - a.createdAt));

const KEY_PREFIX = 'note:';
const MAX_BYTES = 60_000; // 存储单值上限 64KiB，留出 JSON 外壳余量

const host = connectHost();
const root = document.querySelector<HTMLElement>('#app');
if (!root) throw new Error('Missing #app');

root.innerHTML = `
<style>
*{box-sizing:border-box}
html,body{height:100%}
body{margin:0;font:14px/1.6 var(--oc-font,system-ui,sans-serif);background:var(--oc-bg,#1b1e22);color:var(--oc-fg,inherit)}
button,input,textarea{font:inherit}
button{cursor:pointer}
button:focus-visible,input:focus-visible,textarea:focus-visible{outline:2px solid var(--oc-primary,#3574f0);outline-offset:1px}
#app{display:flex;flex-direction:column;height:100vh;overflow:hidden}
.top{padding:14px 14px 10px;border-bottom:1px solid var(--oc-border,#3a3a3a66)}
.head{display:flex;align-items:center;gap:8px}
.head .title{font-size:15px;font-weight:600;letter-spacing:.01em}
.head .count{font-size:11px;line-height:1;padding:3px 7px;border-radius:999px;background:var(--oc-elevated,#2a2f36);color:var(--oc-muted,#999)}
.head .count:empty{display:none}
.compose{margin-top:10px;border:1px solid var(--oc-border,#3a3a3a);border-radius:12px;background:var(--oc-elevated,transparent);padding:8px}
.compose:focus-within{border-color:var(--oc-primary,#3574f0)}
.compose textarea{width:100%;border:0;background:transparent;color:inherit;resize:vertical;min-height:58px;padding:2px 2px 4px}
.compose textarea:focus,.compose textarea:focus-visible{outline:none}
.compose .row{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:4px}
.compose .imp-group{margin-left:auto}
.imp-group{display:inline-flex;gap:4px}
.imp-opt[data-imp="3"]{--imp-c:#e5534b}
.imp-opt[data-imp="2"]{--imp-c:#3574f0}
.imp-opt[data-imp="1"]{--imp-c:#2da44e}
.imp-opt{border:1px solid color-mix(in srgb,var(--imp-c,#8888) 55%,transparent);border-radius:999px;background:color-mix(in srgb,var(--imp-c,#8888) 12%,transparent);color:var(--imp-c,#999);padding:3px 10px;font-size:12px;line-height:1.5;white-space:nowrap}
.imp-opt:hover{background:color-mix(in srgb,var(--imp-c,#8888) 24%,transparent)}
.imp-opt.on{background:var(--imp-c,#3574f0);border-color:transparent;color:#fff;font-weight:600}
.imp-badge{font-size:10.5px;line-height:1;padding:3px 7px;border-radius:999px;margin-left:6px;white-space:nowrap}
.imp-badge.hi{background:#e5534b;color:#fff;font-weight:600}
.imp-badge.lo{border:1px solid color-mix(in srgb,#2da44e 60%,transparent);background:color-mix(in srgb,#2da44e 12%,transparent);color:#2da44e}
.btn{border:1px solid var(--oc-border,#3a3a3a);border-radius:8px;background:var(--oc-elevated,inherit);color:inherit;padding:4px 12px;font-size:12.5px;white-space:nowrap}
.btn:hover{background:var(--oc-hover,#8882)}
.btn.primary{border-color:transparent;background:var(--oc-primary,#3574f0);color:var(--oc-primary-fg,#fff);font-weight:600}
.btn.primary:hover{opacity:.9;background:var(--oc-primary,#3574f0)}
.btn.ghost{border-color:transparent;background:transparent;color:var(--oc-muted,#999);font-size:12px;padding:2px 7px;border-radius:6px}
.btn.ghost:hover{background:var(--oc-hover,#8882);color:var(--oc-fg,inherit)}
.btn.danger{border-color:transparent;background:transparent;color:var(--oc-red,#e5534b);font-size:12px;padding:2px 7px;border-radius:6px}
.btn.danger:hover{background:var(--oc-hover,#8882)}
.searchwrap{position:relative;margin-top:10px}
.searchwrap input{width:100%;border:1px solid var(--oc-border,#3a3a3a);border-radius:999px;background:transparent;color:inherit;padding:6px 30px 6px 12px;font-size:12.5px}
.searchwrap input::placeholder{color:var(--oc-muted,#999)}
#clear-q{position:absolute;right:4px;top:50%;transform:translateY(-50%);border:0;background:transparent;color:var(--oc-muted,#999);font-size:14px;line-height:1;padding:4px 7px;border-radius:999px;display:none}
#clear-q:hover{background:var(--oc-hover,#8882);color:var(--oc-fg,inherit)}
#err{display:none;margin:10px 14px 0;border-radius:10px;padding:7px 10px;font-size:12.5px;background:var(--oc-red,#e5534b);color:#fff}
.scroll{flex:1;overflow-y:auto;padding:12px 14px 16px}
#list{display:flex;flex-direction:column;gap:8px}
.note{border:1px solid var(--oc-border,#3a3a3a59);border-radius:12px;padding:10px 12px;background:var(--oc-elevated,transparent);transition:border-color .15s}
.note:hover{border-color:var(--oc-border,#3a3a3a)}
.note.confirming{border-color:var(--oc-red,#e5534b)}
.note .body{white-space:pre-wrap;overflow-wrap:anywhere;margin:0;font-size:13.5px;line-height:1.65;user-select:text}
.note .meta{display:flex;align-items:center;gap:2px;margin-top:8px;font-size:11px;color:var(--oc-muted,#999)}
.note .meta .spacer{flex:1}
.note textarea{width:100%;border:1px solid var(--oc-border,#3a3a3a);border-radius:10px;background:var(--oc-bg,transparent);color:inherit;padding:8px;resize:vertical;min-height:76px}
.note .editrow{display:flex;justify-content:flex-end;gap:6px;margin-top:8px}
.empty{border:1px dashed var(--oc-border,#3a3a3a);border-radius:12px;color:var(--oc-muted,#999);font-size:12.5px;padding:22px 12px;text-align:center}
</style>
<div class="top">
  <div class="head"><span class="title">全局笔记</span><span class="count" id="count"></span><span style="flex:1"></span><button class="btn ghost" id="refresh" title="重新读取全局笔记">刷新</button></div>
  <div class="compose">
    <textarea id="draft" placeholder="记点什么…"></textarea>
    <div class="row"><span id="imp-new-group"></span><button class="btn primary" id="add">记一条</button></div>
  </div>
  <div class="searchwrap">
    <input type="search" id="search" placeholder="搜索笔记…" />
    <button id="clear-q" title="清空搜索" aria-label="清空搜索">×</button>
  </div>
</div>
<div id="err"></div>
<div class="scroll"><div id="list"></div></div>`;

const $ = <T extends HTMLElement>(id: string): T => document.querySelector(`#${id}`) as T;
const draftEl = $<HTMLTextAreaElement>('draft');

const searchEl = $<HTMLInputElement>('search');
const clearQEl = $<HTMLButtonElement>('clear-q');
const listEl = $('list');
const errEl = $('err');
const countEl = $('count');

let notes: Note[] = [];
let editingId: string | null = null;
let confirmDeleteId: string | null = null;
// 数据签名：轮询读到的数据若与上次渲染相同就不重绘 DOM——
// 否则首次点击（窗口聚焦→reload→重绘）会把正在点击的按钮换掉、吞掉那次 click。
let lastSignature: string | null = null;
let loadSeq = 0; // 本地增删改后递增，让在途的 load 结果作废、不得覆盖本地新状态
let loading = false;

function commitRender(): void {
  lastSignature = JSON.stringify(notes);
  render();
}

const showError = (msg: string): void => {
  errEl.textContent = msg;
  errEl.style.display = msg ? 'block' : 'none';
};

const byteLength = (s: string): number => new TextEncoder().encode(s).length;
const keyOf = (id: string): string => KEY_PREFIX + id;
const newId = (): string =>
  Date.now().toString(36) + Math.random().toString(36).slice(2, 10);

const isNote = (v: unknown): v is Note => {
  if (typeof v !== 'object' || v === null) return false;
  const n = v as Record<string, unknown>;
  return typeof n.id === 'string' && typeof n.body === 'string' && typeof n.createdAt === 'number';
};

const relTime = (ts: number): string => {
  const diff = Date.now() - ts;
  if (diff < 60_000) return '刚刚';
  if (diff < 3_600_000) return `${Math.floor(diff / 60_000)} 分钟前`;
  if (diff < 86_400_000) return `${Math.floor(diff / 3_600_000)} 小时前`;
  if (diff < 30 * 86_400_000) return `${Math.floor(diff / 86_400_000)} 天前`;
  const d = new Date(ts);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

const el = (tag: string, cls?: string, text?: string): HTMLElement => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
};

// 平铺三档重要级选择：点哪档哪档高亮。
function impGroup(initial: number): { root: HTMLElement; get: () => number; set: (v: number) => void } {
  let val = normalizeImp(initial);
  const root = el('div', 'imp-group');
  const btns: HTMLButtonElement[] = [];
  const paint = (): void => btns.forEach((b) => b.classList.toggle('on', Number(b.dataset.imp) === val));
  for (const v of [3, 2, 1]) {
    const b = el('button', 'imp-opt', IMP_LABEL[v]) as HTMLButtonElement;
    b.type = 'button';
    b.dataset.imp = String(v);
    b.onclick = () => { val = v; paint(); };
    btns.push(b);
    root.append(b);
  }
  paint();
  return { root, get: () => val, set: (v) => { val = normalizeImp(v); paint(); } };
}

const impNew = impGroup(2);
$('imp-new-group').replaceWith(impNew.root);

function render(): void {
  const q = searchEl.value.trim().toLowerCase();
  clearQEl.style.display = q ? 'block' : 'none';
  const visible = q ? notes.filter((n) => n.body.toLowerCase().includes(q)) : notes;
  countEl.textContent = notes.length > 0 ? `${notes.length} 条` : '';
  listEl.replaceChildren();
  if (visible.length === 0) {
    listEl.append(el('div', 'empty', q ? '没有匹配的笔记。' : '还没有笔记，在上面写一条试试。'));
    return;
  }
  for (const note of visible) listEl.append(noteRow(note));
}

function noteRow(note: Note): HTMLElement {
  const row = el('div', 'note');
  if (editingId === note.id) {
    const area = el('textarea') as HTMLTextAreaElement;
    area.value = note.body;
    area.rows = 4;
    const editrow = el('div', 'editrow');
    const imp = impGroup(note.importance);
    const save = el('button', 'btn primary', '保存') as HTMLButtonElement;
    const cancel = el('button', 'btn ghost', '取消') as HTMLButtonElement;
    save.onclick = () => { void saveEdit(note, area.value, imp.get()); };
    cancel.onclick = () => { editingId = null; render(); };
    editrow.append(imp.root, cancel, save);
    row.append(area, editrow);
    area.focus();
    return row;
  }
  if (confirmDeleteId === note.id) row.className = 'note confirming';
  row.append(el('p', 'body', note.body));
  const meta = el('div', 'meta');
  const when = el('span', undefined, relTime(note.updatedAt));
  when.title = new Date(note.updatedAt).toLocaleString('zh-CN', { hour12: false });
  meta.append(when);
  if (note.importance !== 2) {
    const badge = el('span', `imp-badge ${note.importance === 3 ? 'hi' : 'lo'}`, IMP_LABEL[note.importance] ?? '');
    meta.append(badge);
  }
  meta.append(el('span', 'spacer'));
  const copy = el('button', 'btn ghost', '复制') as HTMLButtonElement;
  copy.onclick = () => { void copyNote(note, copy); };
  const edit = el('button', 'btn ghost', '编辑') as HTMLButtonElement;
  edit.onclick = () => { editingId = note.id; confirmDeleteId = null; render(); };
  meta.append(copy, edit);
  if (confirmDeleteId === note.id) {
    const yes = el('button', 'btn danger', '确认删除') as HTMLButtonElement;
    const no = el('button', 'btn ghost', '取消') as HTMLButtonElement;
    yes.onclick = () => { void removeNote(note.id); };
    no.onclick = () => { confirmDeleteId = null; render(); };
    meta.append(yes, no);
  } else {
    const del = el('button', 'btn danger', '删除') as HTMLButtonElement;
    del.onclick = () => { confirmDeleteId = note.id; render(); };
    meta.append(del);
  }
  row.append(meta);
  return row;
}

async function copyNote(note: Note, btn: HTMLButtonElement): Promise<void> {
  try {
    await host.writeClipboard(note.body);
  } catch {
    try { await navigator.clipboard.writeText(note.body); } catch { showError('复制失败，请长按/选中手动复制。'); return; }
  }
  const old = btn.textContent;
  btn.textContent = '已复制';
  setTimeout(() => { btn.textContent = old; }, 1500);
}

async function saveEdit(note: Note, body: string, importance: number): Promise<void> {
  const text = body.trim();
  if (!text) { showError('内容不能为空。'); return; }
  if (byteLength(text) > MAX_BYTES) { showError('这条太长了（约 60KB 上限），请拆成几条。'); return; }
  const updated: Note = { ...note, body: text, importance: normalizeImp(importance), updatedAt: Date.now() };
  loadSeq++;
  try {
    await host.storage.set(keyOf(updated.id), updated as never);
  } catch (e) {
    showError('保存失败：' + String((e as Error)?.message ?? e));
    return;
  }
  showError('');
  editingId = null;
  notes = notes.map((n) => (n.id === updated.id ? updated : n));
  sortNotes(notes);
  commitRender();
}

async function removeNote(id: string): Promise<void> {
  loadSeq++;
  try {
    await host.storage.delete(keyOf(id));
  } catch (e) {
    showError('删除失败：' + String((e as Error)?.message ?? e));
    return;
  }
  confirmDeleteId = null;
  notes = notes.filter((n) => n.id !== id);
  commitRender();
}

async function addNote(): Promise<void> {
  const text = draftEl.value.trim();
  if (!text) return;
  if (byteLength(text) > MAX_BYTES) { showError('这条太长了（约 60KB 上限），请拆成几条。'); return; }
  const note: Note = { id: newId(), body: text, createdAt: Date.now(), updatedAt: Date.now(), importance: impNew.get() };
  loadSeq++;
  try {
    await host.storage.set(keyOf(note.id), note as never);
  } catch (e) {
    showError('保存失败：' + String((e as Error)?.message ?? e));
    return;
  }
  showError('');
  notes.unshift(note);
  sortNotes(notes);
  draftEl.value = '';
  impNew.set(2);
  searchEl.value = '';
  commitRender();
  draftEl.focus();
}

async function load(): Promise<void> {
  if (loading) return;
  loading = true;
  const mySeq = loadSeq;
  try {
    const keys = await host.storage.keys();
    const mine = keys.filter((k) => k.startsWith(KEY_PREFIX));
    const loaded = await Promise.all(mine.map((k) => host.storage.get(k)));
    if (mySeq !== loadSeq) return; // 期间本地已增删改，丢弃这次旧结果
    const raw: unknown[] = loaded;
    const fetched = sortNotes(
      raw.filter((v): v is Note => isNote(v))
        .map((n) => ({ ...n, importance: normalizeImp((n as Note & { importance?: unknown }).importance) })),
    );
    const sig = JSON.stringify(fetched);
    if (sig === lastSignature) return; // 无变化：不重绘，避免吞掉正在点击的按钮
    notes = fetched;
    lastSignature = sig;
    render();
  } catch (e) {
    showError('读取失败：' + String((e as Error)?.message ?? e));
  } finally {
    loading = false;
  }
}

// 按字符切分，保证每片 UTF-8 ≤ MAX_BYTES（超长选区拆成多条，不截断丢失；
// 时间戳递减保证列表里阅读顺序与原文一致）。
function chunks(text: string): string[] {
  const out: string[] = [];
  let cur = '';
  let bytes = 0;
  for (const ch of text) {
    const b = new TextEncoder().encode(ch).length;
    if (bytes + b > MAX_BYTES && cur) {
      out.push(cur);
      cur = '';
      bytes = 0;
    }
    cur += ch;
    bytes += b;
  }
  if (cur) out.push(cur);
  return out;
}

// 入口二：选区动作以 open 模式打开本面板并投递 item，面板当场保存 + 刷新，无需轮询存储。
let lastSelectionKey = '';
async function saveSelection(textRaw: string, dedupeKey: string): Promise<void> {
  if (dedupeKey === lastSelectionKey) return; // 同一帧内重复投递不重复存
  lastSelectionKey = dedupeKey;
  const text = textRaw.trim();
  if (!text) return;
  loadSeq++;
  const base = Date.now();
  const fresh: Note[] = chunks(text).map((body, i) => ({
    id: newId(),
    body,
    createdAt: base - i,
    updatedAt: base - i,
    importance: 2,
  }));
  try {
    for (const note of fresh) await host.storage.set(keyOf(note.id), note as never);
  } catch (e) {
    showError('保存失败：' + String((e as Error)?.message ?? e));
    return;
  }
  showError('');
  notes = sortNotes([...fresh, ...notes]);
  searchEl.value = '';
  commitRender();
  await host.toast({
    kind: 'success',
    message: fresh.length > 1 ? `已加入全局笔记（共 ${fresh.length} 条）` : '已加入全局笔记',
    dismiss: true,
  });
}

host.onItem((item) => {
  if (!item || item.kind !== 'selection' || item.action !== 'add-global-note') return;
  void saveSelection(item.text, `${item.sessionId}:${item.messageId}:${item.text}`);
});

const reload = (): void => { if (editingId === null) void load(); };
$('add').addEventListener('click', () => { void addNote(); });
$('refresh').addEventListener('click', () => { void load(); });
window.addEventListener('focus', reload);
document.addEventListener('visibilitychange', () => { if (!document.hidden) reload(); });
draftEl.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); void addNote(); }
});
searchEl.addEventListener('input', () => render());
clearQEl.addEventListener('click', () => { searchEl.value = ''; render(); searchEl.focus(); });

host.onReady((ctx) => { applyHostReady(ctx, document.documentElement); reload(); });
void load();
