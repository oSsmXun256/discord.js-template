const test = require('node:test');
const assert = require('node:assert/strict');
const { EventEmitter } = require('node:events');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// Boot the template's real entry point. The Discord client records handlers
// but never starts a Gateway connection or emits ready (which starts timers).
function boot() {
  let client;
  class Client extends EventEmitter {
    constructor() { super(); client = this; }
    login() { return Promise.resolve(); }
  }
  const filename = path.join(__dirname, '..', 'index.js');
  vm.runInNewContext(fs.readFileSync(filename, 'utf8'), {
    require(id) {
      assert.equal(id, 'discord.js');
      return { Client, GatewayIntentBits: {}, Partials: {} };
    }
  }, { filename });
  return client;
}

for (const [description, overrides, expected] of [
  ['guild member sends exact lowercase ping', {}, ['Pong!']],
  ['mixed case', { content: 'Ping' }, []],
  ['surrounding whitespace', { content: ' ping ' }, []],
  ['DM', { guild: null }, []],
  ['bot', { author: { bot: true } }, []],
  ['webhook', { webhookId: 'example' }, []],
  ['system message', { system: true }, []],
]) {
  test(description, async () => {
    const replies = [];
    const message = { author: { bot: false }, guild: {}, webhookId: null,
      system: false, content: 'ping', ...overrides, reply: async text => { replies.push(text); } };
    const handlers = boot().listeners('messageCreate');
    assert.ok(handlers.length, 'template must register a messageCreate handler');
    for (const handle of handlers) await handle(message);
    assert.deepEqual(replies, expected);
  });
}
