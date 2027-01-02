#!/usr/bin/env python3
"""rakit adegan semangka: mesin & tokoh dari ../klip3d, warga dari ../arka3d, plus semangka.anim.js"""
import pathlib
H = pathlib.Path(__file__).parent
scene = (H / '../klip3d/scene.js').read_text(); arka = (H / '../arka3d/arka.anim.js').read_text()
def antara(s, a, b):
    i = s.index(a); return s[i:s.index(b, i)]
dasar = scene[:scene.index('for (const bx of [-3.4, 0, 3.4])')]
alam = antara(scene, '// rumpun rumput', '// daun pepaya menjari')
alam = alam.replace('3600, (i, o) =>', '1400, (i, o) =>', 1).replace('i < 2400 ?', 'i < 900 ?', 1).replace('const s = .65 + rn() * .75;', 'const s = .45 + rn() * .45;', 1)
i = alam.index('const bebas = '); j = alam.index('const titikBebas')
alam = alam[:i] + "const bebas = (x, z) => !((Math.abs(x) < 7.8 && z > -11.2 && z < 1) || (Math.abs(x) < 3 && z >= 1 && z < 4) || (x > -15.5 && x < -9.5 && z > -3 && z < 3) || (x > 7 && x < 16 && z > -7 && z < 5));\n" + alam[j:]
# buang pagar & papan nama pepaya serta batu pijakan besar
i = alam.index('// pagar pembatas'); j = alam.index('// kupu-kupu'); alam = alam[:i] + alam[j:]
alam = alam.replace('for (let i = 0; i < 9; i++) mesh(cyl(.45, .5, .07, 9)', 'for (let i = 0; i < 0; i++) mesh(cyl(.45, .5, .07, 9)')
tokoh = antara(scene, '// ---------- tokoh ----------', '// properti')
awan = "let seed2 = 3; const clouds = []; for (let i = 0; i < 5; i++) { const g = grp(scene, -30 + i * 14, 17, -45); for (let k = 0; k < 4; k++) { const c = mesh(sph(1.2 + (k % 2) * .5, 14), new THREE.MeshBasicMaterial({ color: '#ffffff', fog: false }), g, k * 1.5, (k % 3) * .3, 0); c.castShadow = false; } clouds.push(g); }\nscene.add(sun.target);"
orang = antara(arka, '// ---------- tokoh ----------', 'const kaos = ')
anim = (H / 'semangka.anim.js').read_text().replace('//__ORANG__', orang)
(H / 'semangka_scene.js').write_text('\n'.join([dasar, alam, tokoh, awan, anim]))
