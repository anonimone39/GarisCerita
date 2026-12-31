#!/usr/bin/env python3
"""rakit adegan tebu: mesin dan tokoh dari ../klip3d, ditambah tebu.anim.js"""
import pathlib
H = pathlib.Path(__file__).parent
scene = (H / '../klip3d/scene.js').read_text(); cerita = (H / '../klip3d/cerita.anim.js').read_text()
def antara(s, a, b):
    i = s.index(a); return s[i:s.index(b, i)]
def sub(s, a, b):
    assert a in s, a
    return s.replace(a, b, 1)
dasar = scene[:scene.index('for (const bx of [-3.4, 0, 3.4])')]
alam = antara(scene, '// rumpun rumput', '// daun pepaya menjari')
alam = sub(alam, '3600, (i, o) =>', '900, (i, o) =>'); alam = sub(alam, 'i < 2400 ?', 'i < 500 ?'); alam = sub(alam, 'const s = .65 + rn() * .75;', 'const s = .45 + rn() * .4;')
alam = alam.replace('220', '80')
i = alam.index('const bebas = '); j = alam.index('const titikBebas')
alam = alam[:i] + "const bebas = (x, z) => !((x > -16.6 && x < -.8 && z > -6.8 && z < .6) || (x > 2.6 && x < 18.4 && z > -6.8 && z < .6) || (Math.abs(x + .3) < .75 && z > .9 && z < 11) || (Math.abs(x) < 4.5 && z > 12 && z < 17) || (Math.abs(x) < 3.6 && z > 28 && z < 33) || (z < -15.6 && z > -22.4));\n" + alam[j:]
latar = antara(scene, 'function rumah(x, z, s = 1) {', '// ---------- kebun diperluas') + 'rumah(-20, -11.5); rumah(22, -11);\n' + antara(scene, 'for (let i = 0; i < 48', '// sensor IoT').replace('z = -16 - rnd() * 6', 'z = -66 - rnd() * 6')
tokoh = antara(scene, '// ---------- tokoh ----------', '// properti')
tokoh = sub(tokoh, "const R = kind === 'raka', g = grp(scene),", "const A = kind === 'anak', R = kind === 'raka' || A; let topiH = null; const g = grp(scene),")
tokoh = sub(tokoh, "const shirtM = R ?", "const shirtM = A ? mat('#f2b632') : R ?")
tokoh = sub(tokoh, "const sleeveM = R ? mat('#c93f36')", "const sleeveM = A ? mat('#f2b632') : R ? mat('#c93f36')")
tokoh = sub(tokoh, "  if (R) {\n    const vestM", "  if (A) {} else if (R) {\n    const vestM")
tokoh = sub(tokoh, "const topi = grp(head, 0, .05, -.03); topi.rotation.x = -.24;", "const topi = grp(head, 0, .05, -.03); topi.rotation.x = -.24; topi.visible = !A;")
tokoh = sub(tokoh, "const topi = grp(head, 0, .29, -.02); topi.rotation.x = -.13;", "const topi = grp(head, 0, .29, -.02); topiH = topi; topi.rotation.x = -.13;")
tokoh = sub(tokoh, "wajah(face.x, kind, fc)", "wajah(face.x, A ? 'raka' : kind, fc)")
tokoh = sub(tokoh, "return { g, pose, arms };", "return { g, pose, arms, head };")
tokoh = sub(tokoh, "const raka = tokoh('raka'), hendra = tokoh('hendra');\nfor (const c of [raka, hendra])", "const raka = tokoh('raka'), hendra = tokoh('hendra'), anak = tokoh('anak'); anak.g.scale.setScalar(.74);\nfor (const c of [raka, hendra, anak])")
umum = cerita[:cerita.index('// ---------- properti cerita')]
langit = antara(cerita, 'const SUASANA = {', '// ---------- hujan')
kamera = antara(cerita, 'const DEG = Math.PI / 180;', 'const UDARA = ')
gerak = antara(cerita, '// ---------- gerak dasar ----------', 'const K = {')
warga = antara(cerita, 'function pembeli(baju)', 'const beli = ')
(H / 'tebu_scene.js').write_text('\n'.join([dasar, alam, latar, tokoh, umum, langit, kamera, gerak, warga, (H / 'tebu.anim.js').read_text()]))
