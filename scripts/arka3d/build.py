#!/usr/bin/env python3
"""rakit adegan Arka: mesin dasar dari ../klip3d ditambah arka.anim.js"""
import pathlib
H = pathlib.Path(__file__).parent; scene = (H / '../klip3d/scene.js').read_text()
antara = lambda a, b: scene[scene.index(a):scene.index(b, scene.index(a))]
dasar = scene[:scene.index('for (const bx of [-3.4, 0, 3.4])')]
alat = antara('// ---------- tokoh ----------', 'const plaid = ') + antara('function segment(parent', 'function wajah(x, kind, f)')
awan = "let seed2 = 3; const clouds = []; for (let i = 0; i < 4; i++) { const g = grp(scene, -16 + i * 10, 12, -30); for (let k = 0; k < 4; k++) { const c = mesh(sph(1 + (k % 2) * .4, 14), new THREE.MeshBasicMaterial({ color: '#ffffff' }), g, k * 1.3, (k % 3) * .2, 0); c.castShadow = false; } clouds.push(g); }\nscene.add(sun.target);"
(H / 'arka_scene.js').write_text('\n'.join([dasar, alat, awan, (H / 'arka.anim.js').read_text()]))
