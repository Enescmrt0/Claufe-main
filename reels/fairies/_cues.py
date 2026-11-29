def shimmer(dur=1.0):
    n = int(dur * SR); out = np.zeros(n)
    for k in range(10):
        p = int(k / 10 * (n - SR // 3)); c = chime(2000 + k * 180, .3)[:SR // 4]; out[p:p + len(c)] += c * .3
    return out
def stream(dur): n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 500, 3000) * (.6 + .4 * np.sin(2 * np.pi * 1.3 * t)) * np.minimum(1, t / .4) * np.minimum(1, (dur - t) / .4) * .3
def birds(dur):
    n = int(dur * SR); out = np.zeros(n)
    for k in range(int(dur * 2)):
        p = int(rng.random() * (n - SR // 2)); c = chime(2200 + rng.random() * 1400, .25)[:SR // 4]; out[p:p + len(c)] += c * .25
    return out
def shutter(): return thud(900, .06, .5) * .6
def paper(): n = int(.25 * SR); t = T(n); return bp(rng.standard_normal(n), 1500, 6000) * np.sin(np.pi * t / .25) * .5
def stampfx(): return thud(70, .4, 1.1) + hp(rng.standard_normal(int(.4 * SR)), 1500) * np.exp(-T(int(.4 * SR)) * 30) * .4
def gasp(): n = int(.4 * SR); t = T(n); return bp(rng.standard_normal(n), 800, 3000) * np.sin(np.pi * t / .4) * .4
place(sfx, shimmer(), .3, .5); place(sfx, stream(10.0), 0, .4); place(sfx, birds(10.0), 0, .3)
place(sfx, shimmer(), wt(2, 'fairies'), .5)
place(sfx, shutter(), wt(3, 'prove') + .2, .7)
place(sfx, shimmer(1.4), wt(4, 'fairies') - .3, .5)
place(sfx, boing(150, .4), wt(5, 'trick'), .3)
place(sfx, gasp(), wt(6, 'doyle'), .5); place(sfx, shimmer(), wt(7, 'convinced'), .5)
place(sfx, paper(), wt(8, 'published'), .5); place(sfx, stampfx(), wt(8, 'proof'), .5)
place(sfx, stampfx(), wt(10, 'confessed'), .5); place(sfx, paper(), wt(10, 'paper'), .5)
place(sfx, shimmer(1.5), wt(11, 'real') - .2, .6)
