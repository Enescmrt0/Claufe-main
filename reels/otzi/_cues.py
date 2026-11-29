def wind(dur): n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 250, 1400) * (.6 + .4 * np.sin(2 * np.pi * .3 * t)) * np.minimum(1, t / .5) * np.minimum(1, (dur - t) / .5) * .55
def drip(): return chime(1800 + rng.random() * 600, .2) * .3
def drips(dur, rate=3):
    n = int(dur * SR); out = np.zeros(n)
    for k in range(int(dur * rate)):
        p = int(rng.random() * (n - SR // 4)); d = drip()[:SR // 5]; out[p:p + len(d)] += d
    return out
def steps(dur, rate=2.5):
    n = int(dur * SR); out = np.zeros(n); k = 0.0
    while k < dur - .1:
        p = int(k * SR); s = bp(rng.standard_normal(int(.12 * SR)), 1500, 5000) * .4; out[p:p + len(s)] += s; k += 1 / rate
    return out
def beep(): return np.sin(2 * np.pi * 1200 * T(int(.1 * SR))) * .3
def whiz(): n = int(.35 * SR); t = T(n); return bp(rng.standard_normal(n), 2000, 6000) * np.sin(np.pi * t / .35) * .6
def hit(): return thud(80, .3, .9)
def stampfx(): return thud(70, .4, 1.1) + hp(rng.standard_normal(int(.4 * SR)), 1500) * np.exp(-T(int(.4 * SR)) * 30) * .4
place(sfx, wind(6.0), 0, .5); place(sfx, steps(2.0), .3, .5)
place(sfx, drips(5.0), S(1), .5); place(sfx, wind(4.0), S(2), .3)
place(sfx, boing(300, .4), wt(3, 'looked'), .3)
for w in ['copper', 'bow', 'arrows', 'kit', 'shoes']:
    place(sfx, chime(1320, .3), wt(4, w), .25)
for k in range(5):
    place(sfx, beep(), wt(5, 'tested') + k * .35, .4)
place(sfx, sparkle_sfx(), wt(6, 'named'), .4)
place(sfx, wind(3.5), S(8), .5)
place(sfx, beep(), wt(9, 'xray'), .5); place(sfx, stampfx(), wt(9, 'arrowhead'), .5)
place(sfx, whiz(), wt(10, 'shot') - .2, .8); place(sfx, hit(), wt(10, 'shot') + .2, .8)
place(sfx, wind(4.0), S(11), .3); place(sfx, chime(440, 2.0), wt(11, 'nobody'), .35)
