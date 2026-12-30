#!/usr/bin/env python3
"""gabungkan inti set + tokoh (scene.js) dengan cerita.anim.js menjadi cerita_scene.js"""
import pathlib
H = pathlib.Path(__file__).parent
core = (H / 'scene.js').read_text().split('// ---------- animasi ----------')[0]
def sub(a, b):
    global core
    assert a in core, a
    core = core.replace(a, b, 1)
sub("function pepaya(x, z, ripe, s = 1) {", "const BUAH = [];\nfunction pepaya(x, z, ripe, s = 1) {")
sub("const f = mesh(sph(.19, 16), ripe ? '#f59a22' : '#7ab642', g,", "const f = mesh(sph(.19, 16), mat(ripe ? '#f59a22' : '#7ab642'), g,")
sub("f.scale.y = 1.45;", "f.scale.y = 1.45; BUAH.push({ f, i, x, z });")
sub("const lf = mesh(sph(.42, 12), '#4f9a38', arm, 1.05, .34, 0, .03);", "const lf = mesh(sph(.42, 12), mat('#4f9a38'), arm, 1.05, .34, 0, .03); DAUN.push({ lf, x });")
sub("const BUAH = [];", "const BUAH = [], DAUN = [];")
sub("function tokoh(kind) {", "function tokoh(kind) {\n  let topiH = null;")
sub("const topi = grp(head, 0, .29, -.02); topi.rotation.x = -.13;", "topiH = grp(head, 0, .29, -.02); const topi = topiH; topi.rotation.x = -.13;")
sub("return { g, pose, arms };", "return { g, pose, arms, head, topi: topiH || new THREE.Group() };")
(H / 'cerita_scene.js').write_text(core + (H / 'cerita.anim.js').read_text())
