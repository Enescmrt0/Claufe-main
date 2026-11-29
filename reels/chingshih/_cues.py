def gong(): n = int(2.0 * SR); t = T(n); return (np.sin(2 * np.pi * 110 * t) + .6 * np.sin(2 * np.pi * 167 * t) + .3 * np.sin(2 * np.pi * 251 * t)) * np.exp(-t * 1.5) * .4
def cannon(): return thud(40, .8, 1.6) + lp(rng.standard_normal(int(.8 * SR)), 900) * np.exp(-T(int(.8 * SR)) * 6) * .8
def waves(dur): n = int(dur * SR); t = T(n); return lp(rng.standard_normal(n), 600) * (.5 + .5 * np.sin(2 * np.pi * .2 * t) ** 2) * np.minimum(1, t / .5) * np.minimum(1, (dur - t) / .5) * .9
def crowd(dur): n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 300, 2500) * np.minimum(1, t / .3) * np.minimum(1, (dur - t) / .4) * .45
def stampfx(): return thud(70, .4, 1.1) + hp(rng.standard_normal(int(.4 * SR)), 1500) * np.exp(-T(int(.4 * SR)) * 30) * .4
def paper(): n = int(.25 * SR); t = T(n); return bp(rng.standard_normal(n), 1500, 6000) * np.sin(np.pi * t / .25) * .5
def coinfx(): return chime(2400, .4) * .5
def dice(): return thud(800, .06, .5) * .6
place(sfx, gong(), 0, .6); place(sfx, waves(3.0), 0, .3)
place(sfx, waves(4.0), S(2), .3); place(sfx, waves(3.0), S(3), .5); place(sfx, crowd(2.5), S(3), .3)
place(sfx, chime(440, 2.0), wt(4, 'died'), .3); place(sfx, gong(), wt(4, 'instead'), .7)
place(sfx, paper(), wt(5, 'wrote'), .5); place(sfx, stampfx(), wt(5, 'lost'), .5); place(sfx, stampfx(), wt(6, 'executed'), .5)
place(sfx, waves(5.0), S(7), .4); place(sfx, crowd(3.0), wt(7, 'tens'), .4)
for k in range(5):
    place(sfx, cannon(), S(8) + .2 + k * .9, .45)
place(sfx, gong(), wt(9, 'emperor'), .5)
place(sfx, stampfx(), wt(10, 'pardoned'), .5)
for k in range(5):
    place(sfx, coinfx(), wt(10, 'fortune') + k * .12, .35)
for k in range(4):
    place(sfx, dice(), S(11) + .4 + k * .15, .5)
place(sfx, gong(), wt(11, 'undefeated'), .6)
