def waves(dur): n = int(dur * SR); t = T(n); return lp(rng.standard_normal(n), 600) * (.5 + .5 * np.sin(2 * np.pi * .2 * t) ** 2) * np.minimum(1, t / .5) * np.minimum(1, (dur - t) / .5) * .7
def gulls(dur):
    n = int(dur * SR); out = np.zeros(n)
    for k in range(int(dur * .8)):
        p = int(rng.random() * (n - SR)); m = int(.4 * SR); tt = T(m); f = 1400 - 600 * tt; c = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * tt / .4) * .15; out[p:p + m] += c
    return out
def thunder(): n = int(2.2 * SR); t = T(n); return lp(rng.standard_normal(n), 220) * np.exp(-t * 1.6) * 1.0
def zapfx(): n = int(.6 * SR); t = T(n); return hp(rng.standard_normal(n), 2000) * np.exp(-t * 9) * .7
def tap(): return thud(1200, .05, .5) * .6
def taps(dur, rate=3):
    n = int(dur * SR); out = np.zeros(n); k = 0.0
    while k < dur - .1:
        p = int(k * SR); s = tap(); out[p:p + len(s)] += s; k += 1 / rate
    return out
def coinfx(): return chime(2400, .4) * .5
def stampfx(): return thud(70, .4, 1.1) + hp(rng.standard_normal(int(.4 * SR)), 1500) * np.exp(-T(int(.4 * SR)) * 30) * .4
def crowd(dur): n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 300, 2500) * np.minimum(1, t / .3) * np.minimum(1, (dur - t) / .4) * .4
place(sfx, waves(11.0), 0, .4); place(sfx, gulls(10.0), 0, .4)
place(sfx, zapfx(), wt(2, 'lightning'), .8); place(sfx, thunder(), wt(2, 'lightning'), .8); place(sfx, sparkle_sfx(), wt(2, 'mary'), .4)
place(sfx, taps(2.0, 4), wt(3, 'hunted'), .5); place(sfx, coinfx(), wt(3, 'sold'), .4)
place(sfx, taps(3.0, 4), wt(4, 'dug') - .2, .5); place(sfx, sparkle_sfx(), wt(4, 'skeleton'), .4)
place(sfx, waves(4.5), S(5), .6)
place(sfx, sparkle_sfx(), wt(6, 'plesiosaur'), .4); place(sfx, whoosh(.8), wt(7, 'flying'), .5)
place(sfx, crowd(3.0), S(8), .3)
place(sfx, stampfx(), wt(9, 'not'), .6)
place(sfx, chime(440, 1.6), wt(10, 'left'), .3)
place(sfx, sparkle_sfx(), wt(11, 'important'), .5)
