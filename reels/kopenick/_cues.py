def stampfx(): return thud(70, .4, 1.1) + hp(rng.standard_normal(int(.4 * SR)), 1500) * np.exp(-T(int(.4 * SR)) * 30) * .4
def crowd(dur): n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 300, 2500) * np.minimum(1, t / .3) * np.minimum(1, (dur - t) / .4) * .45
def laugh(dur): n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 500, 2200) * (.5 + .5 * (np.sin(2 * np.pi * 6 * t) > 0)) * np.minimum(1, t / .2) * np.minimum(1, (dur - t) / .3) * .5
def steps(dur, rate=3.5):
    n = int(dur * SR); out = np.zeros(n); k = 0.0
    while k < dur - .1:
        p = int(k * SR); s = thud(90, .1, .6); out[p:p + len(s)] += s; k += 1 / rate
    return out
def trainfx(dur): n = int(dur * SR); t = T(n); return lp(rng.standard_normal(n), 500) * (.5 + .5 * (np.sin(2 * np.pi * 2.2 * t) > .6)) * np.minimum(1, t / .3) * np.minimum(1, (dur - t) / .3) * .6
def whistle(dur=.8): n = int(dur * SR); t = T(n); f = 2600 * (1 + .04 * np.sin(2 * np.pi * 30 * t)); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.minimum(1, t / .03) * np.minimum(1, (dur - t) / .05) * .2
def coinfx(): return chime(2400, .4) * .5
def paper(): n = int(.25 * SR); t = T(n); return bp(rng.standard_normal(n), 1500, 6000) * np.sin(np.pi * t / .25) * .5
place(sfx, steps(3.5), .5, .4)
place(sfx, stampfx(), wt(2, 'no'), .6)
place(sfx, sparkle_sfx(), wt(3, 'captains'), .5)
place(sfx, whistle(), wt(5, 'ordered'), .5); place(sfx, steps(2.0, 4), wt(5, 'follow'), .5)
place(sfx, trainfx(2.5), wt(6, 'train') - .3, .6); place(sfx, steps(2.0, 4), wt(6, 'marched'), .6)
place(sfx, stampfx(), wt(7, 'arrested'), .5)
for k in range(4):
    place(sfx, coinfx(), wt(7, 'cash') + k * .12, .4)
place(sfx, paper(), wt(7, 'receipt'), .5)
place(sfx, boing(140, .6), wt(8, 'passports'), .4)
place(sfx, steps(2.0), wt(9, 'sent'), .4); place(sfx, whoosh(.5), wt(9, 'disappeared'), .5)
place(sfx, whistle(), wt(10, 'caught'), .4); place(sfx, laugh(2.0), wt(10, 'laughing') - .2, .6); place(sfx, laugh(1.6), wt(10, 'kaiser'), .6)
place(sfx, stampfx(), wt(11, 'pardoned'), .5); place(sfx, crowd(2.5), wt(11, 'famous'), .4)
