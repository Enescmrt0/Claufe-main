def flies(dur): n = int(dur * SR); t = T(n); f = 220 + 30 * np.sin(2 * np.pi * 7 * t); return np.sin(2 * np.pi * np.cumsum(f) / SR) * (.5 + .5 * np.sin(2 * np.pi * 23 * t)) * np.minimum(1, t / .2) * np.minimum(1, (dur - t) / .3) * .12
def water(dur): n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 300, 1800) * (.6 + .4 * np.sin(2 * np.pi * 1.1 * t)) * np.minimum(1, t / .4) * np.minimum(1, (dur - t) / .4) * .45
def bleh(): n = int(.6 * SR); t = T(n); f = 220 - 120 * t; return np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.sin(np.pi * t / .6) * .15
def cough(): n = int(.3 * SR); t = T(n); return bp(rng.standard_normal(n), 300, 2000) * np.exp(-t * 12) * .6
def crowd(dur): n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 300, 2500) * np.minimum(1, t / .3) * np.minimum(1, (dur - t) / .4) * .45
def stampfx(): return thud(70, .4, 1.1) + hp(rng.standard_normal(int(.4 * SR)), 1500) * np.exp(-T(int(.4 * SR)) * 30) * .4
def bigben(): return chime(330, 2.5) * .5 + chime(415, 2.5) * .25
def steps(dur, rate=5):
    n = int(dur * SR); out = np.zeros(n); k = 0.0
    while k < dur - .1:
        p = int(k * SR); s = thud(110, .08, .5); out[p:p + len(s)] += s; k += 1 / rate
    return out
place(sfx, bigben(), .2, .4); place(sfx, flies(4.5), 0, .5)
place(sfx, water(4.0), S(1), .5); place(sfx, water(5.5), S(2), .4)
place(sfx, flies(4.0), S(3), .4)
place(sfx, flies(4.5), S(4), .6); place(sfx, cough(), wt(4, 'smell'), .6); place(sfx, bleh(), wt(4, 'stink'), .6)
place(sfx, bigben(), wt(5, 'houses'), .4)
place(sfx, cough(), wt(6, 'didnt'), .6); place(sfx, cough(), wt(6, 'didnt') + .3, .5)
place(sfx, steps(2.5), wt(7, 'fled'), .6); place(sfx, crowd(2.0), wt(7, 'fled'), .3)
place(sfx, stampfx(), wt(8, 'passed'), .6)
place(sfx, water(3.0), wt(9, 'built'), .5)
place(sfx, chime(660, 2.0), wt(10, 'ended'), .4)
place(sfx, bigben(), S(11) + .2, .4)
