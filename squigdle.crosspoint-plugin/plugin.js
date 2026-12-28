// The settings card on the reader's own web page. It only writes config.json;
// the reader fetches the picture itself as it goes to sleep (device.json).
CrossPoint.registerPlugin(async (container, api) => {
  const path = api.dir + '/config.json';
  container.innerHTML = `
    <h2>Squigdle</h2>
    <div class="setting-row"><span class="setting-name">Reader</span><span class="setting-control">
      <select id="sq-size"><option value="w=480&amp;h=800">X4 / X4 Classic</option><option value="w=528&amp;h=792">X3</option></select>
    </span></div>
    <div class="setting-row"><span class="setting-name">Show</span><span class="setting-control">
      <select id="sq-show"><option value="best">Yesterday's top 3</option><option value="mine">My doodle</option><option value="group">My squad's doodles</option></select>
    </span></div>
    <div class="setting-row" id="sq-key-row"><span class="setting-name">Your code</span><span class="setting-control">
      <input id="sq-key" type="password" autocomplete="off" placeholder="From squigdle.com/displays/codes">
    </span></div>
    <div class="setting-row" id="sq-group-row"><span class="setting-name">Squad link</span><span class="setting-control">
      <input id="sq-group" type="text" placeholder="squigdle.com/g/...">
    </span></div>
    <div class="setting-row"><button class="btn-small btn-add" id="sq-save" type="button">Save</button></div>
    <p id="sq-status" role="status"></p>`;
  const $ = (id) => container.querySelector('#sq-' + id);
  const say = (s) => ($('status').textContent = s);

  function sync() {
    $('key-row').style.display = $('show').value === 'best' ? 'none' : '';
    $('group-row').style.display = $('show').value === 'group' ? '' : 'none';
  }

  try {
    const res = await fetch('/download?path=' + encodeURIComponent(path));
    const saved = res.ok ? await res.json() : {};
    const show = new URLSearchParams(saved.show || '');
    if (saved.size) $('size').value = saved.size;
    $('show').value = show.get('show') || 'best';
    $('key').value = show.get('key') || '';
    $('group').value = show.get('group') || '';
  } catch {
    say("Couldn't read the saved settings.");
  }
  sync();
  $('show').addEventListener('change', sync);

  $('save').addEventListener('click', async () => {
    const show = $('show').value;
    const key = $('key').value.trim();
    // A squad's link or its bare id; the id is all the picture needs.
    const link = $('group').value.trim();
    const group = (link.match(/\/g\/([A-Za-z0-9_-]{1,32})/) || link.match(/^([A-Za-z0-9_-]{1,32})$/) || [])[1];
    // The reader puts these into the address as they are, so check them here.
    if (show !== 'best' && !/^[A-Za-z0-9_-]+$/.test(key)) return say('That needs your code, from squigdle.com/displays/codes.');
    if (show === 'group' && !group) return say("That needs your squad's link: squigdle.com/g/...");
    let query = 'show=' + show;
    if (show !== 'best') query += '&key=' + key;
    if (show === 'group') query += '&group=' + group;
    $('save').disabled = true;
    try {
      await api.writeFile(path, btoa(JSON.stringify({ size: $('size').value, show: query })));
      say('Saved. Put the reader to sleep to see it.');
    } catch (err) {
      say("Couldn't save: " + err.message);
    }
    $('save').disabled = false;
  });
});
