def crunch(): n = int(.18 * SR); t = T(n); return bp(rng.standard_normal(n), 1500, 7000) * np.exp(-t * 25) * .7 + thud(300, .18, .3)[:n] * .3
def crunches(dur, rate=6):
    n = int(dur * SR); out = np.zeros(n); k = 0.0
    while k < dur - .2:
        p = int(k * SR); s = crunch(); out[p:p + len(s)] += s * (.6 + .4 * rng.random()); k += 1 / rate
    return out
def clank(): return chime(420, .4) * .4 + chime(630, .4) * .25
def crowd(dur): n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 300, 2500) * np.minimum(1, t / .3) * np.minimum(1, (dur - t) / .4) * .45
def gulp(): return boing(180, .25) * .6
def bleh(): n = int(.6 * SR); t = T(n); f = 220 - 120 * t; return np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.sin(np.pi * t / .6) * .15
def stampfx(): return thud(70, .4, 1.1) + hp(rng.standard_normal(int(.4 * SR)), 1500) * np.exp(-T(int(.4 * SR)) * 30) * .4
place(sfx, crunches(2.0), .3, .6)
place(sfx, crunches(1.2, 8), wt(1, 'glass'), .5)
place(sfx, crowd(3.0), S(3), .45); place(sfx, sparkle_sfx(), wt(3, 'mangetout'), .4)
for k in range(5):
    place(sfx, clank(), wt(4, 'cut') + k * .2, .3)
place(sfx, gulp(), wt(4, 'swallow'), .5); place(sfx, gulp(), wt(4, 'water'), .5)
place(sfx, thud(60, .5), wt(5, '1'), .7)
place(sfx, crunches(4.5, 5), S(6), .45)
for w in ['18', '15', '7']:
    place(sfx, stampfx(), wt(6, w), .4)
place(sfx, chime(330, 1.2), wt(7, 'coffin'), .4); place(sfx, crunches(1.0), wt(7, 'handles'), .5)
place(sfx, sparkle_sfx(), wt(8, 'cessna'), .5)
place(sfx, crunches(3.0, 4), S(9), .5)
place(sfx, bleh(), wt(10, 'sick'), .6)
place(sfx, crowd(2.0), S(11), .4); place(sfx, crunches(1.2, 6), wt(11, 'ate', 1), .6)
