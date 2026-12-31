// The Instagram reel of this site. Made with tools/reel/render.mjs
export default {
  url: 'index.html?film', hook: 'I kept every good thing\nthat happened this year', hookTop: 12, bg: '#0b1a2b', split: .66, ready: w => !!w.site,
  music: { root: 60, scale: 'lydian', chords: [0, 1, 4, 0], bpm: 76, lead: 'box', seed: 47, pad: .8 }, siteSound: .6,
  async play(r) {
    const s = r.win.site; s.again();
    r.code('jar.js', `// one firefly draws the jar\nawait firefly.draw(jar.outline);\njar.label.write("good things");`, 2.8); await r.wait(3); r.hideHook(); await r.wait(1);
    r.code('year.js', `// one light for every good thing\nfor (const month of year) {\n  for (const thing of month.good)\n    jar.keep(new Firefly(thing));\n}\njar.lid.close();`, 3.6); await r.wait(5.7); const p = [[.45, .5], [.58, .58], [.42, .62], [.55, .48], [.5, .56]];
    for (let i = 0; i < (r.short ? 3 : 5); i++) { await r.tap(r.W * p[i][0], r.H * p[i][1]); if (i === 1) r.code('read.js', `firefly.onTap = () => {\n  firefly.glow();\n  paper.write(firefly.thing);\n};`, 1.8); await r.wait(r.short ? 2.6 : 2.9); }
    r.code('lid.js', `// you cannot keep light in a jar\nlid.open();`, 1.1); await r.wait(1);
    r.mark('finale'); s.free(); r.full(1.4); await r.wait(r.short ? 6.6 : 8.4);
    await r.note('Noor,', 'I counted them.<br>You were in all but one.', 'Yours, Sam', r.short ? 2.8 : 3.8, 72); await r.fade(.5);
  }
};
