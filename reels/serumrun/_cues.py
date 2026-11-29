def wind(dur): n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 250, 1400) * (.6 + .4 * np.sin(2 * np.pi * .3 * t)) * np.minimum(1, t / .5) * np.minimum(1, (dur - t) / .5) * .6
def bark(): n = int(.18 * SR); t = T(n); f = 600 - 900 * t; return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 12) * .5
def barks(dur, rate=2):
    n = int(dur * SR); out = np.zeros(n)
    for k in range(int(dur * rate)):
        p = int(rng.random() * (n - SR // 4)); b = bark(); out[p:p + len(b)] += b
    return out
def runsnow(dur): n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 1500, 5000) * (.5 + .5 * (np.sin(2 * np.pi * 7 * t) > 0)) * np.minimum(1, t / .3) * np.minimum(1, (dur - t) / .3) * .3
def cough(): n = int(.3 * SR); t = T(n); return bp(rng.standard_normal(n), 300, 2000) * np.exp(-t * 12) * .5
def trainfx(dur): n = int(dur * SR); t = T(n); return lp(rng.standard_normal(n), 500) * (.5 + .5 * (np.sin(2 * np.pi * 2.2 * t) > .6)) * np.minimum(1, t / .3) * np.minimum(1, (dur - t) / .3) * .6
def crack(): n = int(.5 * SR); t = T(n); return (hp(rng.standard_normal(n), 900) * np.exp(-t * 14) * 1.0 + thud(60, .5, .8)[:n] * .5) * .4
def crowd(dur): n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 300, 2500) * np.minimum(1, t / .3) * np.minimum(1, (dur - t) / .4) * .45
def stampfx(): return thud(70, .4, 1.1) + hp(rng.standard_normal(int(.4 * SR)), 1500) * np.exp(-T(int(.4 * SR)) * 30) * .4
place(sfx, wind(5.0), 0, .5); place(sfx, barks(4.5, 2), .2, .4); place(sfx, runsnow(4.5), 0, .5)
place(sfx, wind(5.0), S(1), .4); place(sfx, cough(), wt(1, 'sick'), .6); place(sfx, cough(), wt(1, 'diphtheria'), .5)
place(sfx, sparkle_sfx(), wt(2, 'medicine'), .3)
place(sfx, stampfx(), wt(3, 'not'), .5); place(sfx, trainfx(2.5), wt(3, 'train'), .5)
place(sfx, barks(3.5, 3), S(4), .4)
place(sfx, wind(6.5), S(5), .9); place(sfx, runsnow(6.0), S(5), .4)
place(sfx, bark(), wt(6, 'togo'), .6)
place(sfx, wind(4.0), S(7), .5); place(sfx, crack(), wt(7, 'break'), .9); place(sfx, crack(), wt(7, 'moment'), .7)
place(sfx, runsnow(4.0), S(9), .5); place(sfx, crowd(3.0), wt(9, 'nome'), .5)
place(sfx, crowd(3.0), wt(10, 'saved') - .4, .5)
place(sfx, sparkle_sfx(), wt(11, 'togo'), .5); place(sfx, bark(), wt(11, 'togo') + .3, .5)
