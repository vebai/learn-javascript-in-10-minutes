const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { spawnSync } = require('node:child_process');
const cases = require('./cases.json');
const root = path.resolve(__dirname, '..');
const sources = new Map();
for (const dir of fs.readdirSync(root, {withFileTypes:true})) {
  if (!dir.isDirectory() || (!dir.name.startsWith('chapter-') && dir.name !== 'quick-start')) continue;
  const md = fs.readFileSync(path.join(root, dir.name, 'additional-excerpts.md'), 'utf8');
  const groups = md.split(/^### (?:Example|Output(?: and example)?) (\d+)\s*$/gmi);
  for (let i=1;i<groups.length;i+=2) {
    const match = groups[i+1].match(/```javascript\n([\s\S]*?)\n```/);
    if (match) sources.set(Number(groups[i]), match[1]);
  }
}
const canonical = value => typeof value === 'object' && value !== null ? JSON.stringify(value, (_,v)=>v===undefined?'__undefined__':v) : String(value);
// VM deadlines are test-harness safeguards, not performance assertions.
// Allow time for cold Intl initialisation on shared CI runners.
const VM_TIMEOUT = 5000;
const expected = line => /^[\[{]/.test(line) ? canonical(vm.runInNewContext(`(${line})`, {}, {timeout:VM_TIMEOUT})) : line;
for(const c of cases) test(`Example ${String(c.id).padStart(3,'0')}${c.error?' — intentional '+c.error:''}`, async () => {
  assert.ok(sources.has(c.id), 'Code excerpt exists');
  const log=[]; const sandbox=vm.createContext({ console:{log:(...args)=>log.push(args.map(canonical).join(' '))},setTimeout,clearTimeout });
  for (const p of c.prerequisites) vm.runInContext(sources.get(p), sandbox, {timeout:VM_TIMEOUT});
  log.length=0;
  let error;
  try { vm.runInContext(sources.get(c.id),sandbox,{timeout:VM_TIMEOUT}); } catch(e) {error=e;}
  if(c.error) assert.equal(error?.name,c.error); else if(error) throw error;
  if(c.wait) await new Promise(resolve=>setTimeout(resolve,c.wait));
  assert.deepEqual(log,c.expected.map(expected));
});
test('Example 303 — intentional unhandled Promise rejection',()=>{
  const result=spawnSync(process.execPath,['--unhandled-rejections=strict','-e',sources.get(303)],{encoding:'utf8',timeout:10000});
  assert.notEqual(result.status,0); assert.match(result.stderr,/Something went wrong/);
});
