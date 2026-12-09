import json
LINES = json.load(open('/home/user/GarisCerita/outro/script.json'))
_W = json.load(open('/home/user/GarisCerita/outro/audio/words_new.json'))
T0 = _W[0]['s']; T1 = _W[-1]['e']
END_CARD = T1 + 5.0
SCENES = [dict(s=0, e=12, tr='cut', m='triumph', bg=dict(k='rays', a='#ffe8a0', b='#e0392f'),
  items=[dict(k='logoimg', x=540, y=560, s=1.0, at=.1), dict(k='subbtn', x=540, y=1130, s=1.5, t0=.6), dict(k='sparkle', x=230, y=760, s=60, at=1.0), dict(k='sparkle', x=860, y=700, s=55, at=1.4), dict(k='sparkle', x=800, y=1400, s=50, at=2.0)],
  tags=[['NYALAKAN LONCENG', 540, 1400, '#e0392f', round(_W[-2]['s'] if len(_W) > 2 else 1.4, 2), 44]], kin=[['SUBSCRIBE', 900, 100, .3, '#ffffff', 1, 99]])]
