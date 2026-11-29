def wind(dur): n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 250, 1400) * (.6 + .4 * np.sin(2 * np.pi * .3 * t)) * np.minimum(1, t / .5) * np.minimum(1, (dur - t) / .5) * .6
def hiss(dur): n = int(dur * SR); t = T(n); return hp(rng.standard_normal(n), 3000) * .3 * np.minimum(1, t / .2) * np.minimum(1, (dur - t) / .3)
def popfx(): n = int(.12 * SR); t = T(n); return hp(rng.standard_normal(n), 1200) * np.exp(-t * 60) * .9
def jet(dur): n = int(dur * SR); t = T(n); return (lp(rng.standard_normal(n), 900) * .6 + np.sin(2 * np.pi * 180 * t) * .1) * np.sin(np.pi * t / dur) * .7
def snapfx(): return thud(200, .2, .9) + hp(rng.standard_normal(int(.2 * SR)), 2000) * np.exp(-T(int(.2 * SR)) * 25) * .5
def zzt(dur=1.0): n = int(dur * SR); t = T(n); return np.sign(np.sin(2 * np.pi * 120 * t)) * (rng.random(n) > .5) * .25 * np.minimum(1, (dur - t) / .2)
def siren(dur): n = int(dur * SR); t = T(n); f = 700 + 250 * np.sin(2 * np.pi * .8 * t); return np.sin(2 * np.pi * np.cumsum(f) / SR) * .12 * np.minimum(1, t / .3) * np.minimum(1, (dur - t) / .3)
def radiofx(dur): n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 800, 3000) * .25 * (np.sin(2 * np.pi * 3 * t) > -.3)
def stampfx(): return thud(70, .4, 1.1) + hp(rng.standard_normal(int(.4 * SR)), 1500) * np.exp(-T(int(.4 * SR)) * 30) * .4
place(sfx, wind(4.5), 0, .5); place(sfx, jet(3.0), .5, .4)
place(sfx, jet(2.5), S(1) + .3, .35); place(sfx, boing(160, .5), wt(1, 'eyesight'), .3)
place(sfx, hiss(2.5), wt(2, '45'), .5)
for i, w in enumerate(['sandwiches', 'radio', 'camera', 'pellet']):
    place(sfx, chime(1200 + i * 200, .4), wt(4, w), .3)
place(sfx, popfx(), wt(5, 'pop'), .6)
place(sfx, snapfx(), wt(6, 'snapped'), .9); place(sfx, whoosh(1.0), wt(6, 'shot'), .8)
place(sfx, wind(4.5), S(7), .7)
place(sfx, jet(3.5), S(8), .7); place(sfx, radiofx(2.0), wt(8, 'airline'), .6)
for k in range(6):
    place(sfx, popfx(), wt(9, 'shot') + k * .18, .8)
place(sfx, zzt(1.2), wt(10, 'caught'), .7); place(sfx, thud(50, .6), wt(10, 'knocked'), .7)
place(sfx, siren(2.5), S(11), .6); place(sfx, stampfx(), wt(11, 'fined'), .5)
