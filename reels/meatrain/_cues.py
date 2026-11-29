def stampfx(): return thud(70, .4, 1.1) + hp(rng.standard_normal(int(.4 * SR)), 1500) * np.exp(-T(int(.4 * SR)) * 30) * .4
def splat(): n = int(.18 * SR); t = T(n); return bp(rng.standard_normal(n), 300, 2500) * np.exp(-t * 30) * .7 + thud(120, .18, .4)[:n] * .5
def splats(dur, rate=5):
    n = int(dur * SR); out = np.zeros(n); k = 0
    while k < dur * rate:
        p = int(rng.random() * (n - SR // 4)); s = splat(); out[p:p + len(s)] += s * (.5 + rng.random() * .5); k += 1
    return out
def birds(dur):
    n = int(dur * SR); out = np.zeros(n)
    for k in range(int(dur * 2)):
        p = int(rng.random() * (n - SR // 2)); c = chime(2200 + rng.random() * 1400, .25)[:SR // 4]; out[p:p + len(c)] += c * .3
    return out
def chew(): n = int(.6 * SR); t = T(n); return bp(rng.standard_normal(n), 300, 1500) * (np.sin(2 * np.pi * 5 * t) > 0) * .4
def paper(): n = int(.25 * SR); t = T(n); return bp(rng.standard_normal(n), 1500, 6000) * np.sin(np.pi * t / .25) * .5
def bleh(): n = int(.6 * SR); t = T(n); f = 220 - 120 * t; return np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.sin(np.pi * t / .6) * .15
def flap(dur): n = int(dur * SR); t = T(n); return lp(rng.standard_normal(n), 600) * (np.sin(2 * np.pi * 4 * t) > .3) * .4
place(sfx, splats(4.0), .2, .5); place(sfx, birds(4.0), S(1), .35)
place(sfx, boing(300, .4), wt(2, 'suddenly'), .3); place(sfx, splats(2.5), wt(2, 'meat'), .6)
place(sfx, splats(3.5), wt(3, 'landing') - .3, .7)
place(sfx, splats(4.0), S(4), .45); place(sfx, splats(4.0), S(5), .35)
place(sfx, chew(), wt(6, 'taste'), .6); place(sfx, chew(), wt(7, 'mutton') - .2, .4)
place(sfx, paper(), wt(8, 'newspapers'), .5); place(sfx, stampfx(), wt(8, 'shower'), .5)
for k in range(3):
    place(sfx, chime(1320, .4), wt(9, 'lung') + k * 1.0, .3)
place(sfx, flap(4.0), S(10), .5); place(sfx, bleh(), wt(10, 'threw'), .7); place(sfx, splats(1.5), wt(10, 'threw') + .3, .5)
place(sfx, bleh(), wt(11, 'vomit'), .6); place(sfx, whoosh(.5), wt(11, 'fly'), .5)
