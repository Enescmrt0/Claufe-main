def tick(): return thud(1500, .03, .4) * .6
def ticks(dur, rate=2):
    n = int(dur * SR); out = np.zeros(n); k = 0.0
    while k < dur - .05:
        p = int(k * SR); s = tick(); out[p:p + len(s)] += s; k += 1 / rate
    return out
def yawn(): n = int(1.2 * SR); t = T(n); f = 260 - 120 * t; return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / 1.2) * .25
def crowd(dur): n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 300, 2500) * np.minimum(1, t / .3) * np.minimum(1, (dur - t) / .4) * .45
def shutter(): return thud(900, .06, .5) * .5
def pinballfx(dur):
    n = int(dur * SR); out = np.zeros(n)
    for k in range(int(dur * 4)):
        p = int(rng.random() * (n - SR // 3)); c = chime(800 + rng.random() * 1600, .2)[:SR // 5]; out[p:p + len(c)] += c * .4
    return out
def snore(): n = int(1.0 * SR); t = T(n); return lp(rng.standard_normal(n), 300) * np.sin(np.pi * t) * .5
def stampfx(): return thud(70, .4, 1.1) + hp(rng.standard_normal(int(.4 * SR)), 1500) * np.exp(-T(int(.4 * SR)) * 30) * .4
place(sfx, ticks(4.6, 4), 0, .3)
place(sfx, sparkle_sfx(), wt(2, 'break'), .4)
place(sfx, ticks(5.0, 2), S(3), .25); place(sfx, yawn(), wt(4, 'struggled'), .5)
place(sfx, boing(400, .5), wt(5, 'seeing'), .3); place(sfx, sparkle_sfx(), wt(5, 'person'), .3)
place(sfx, crowd(2.5), wt(6, 'famous') - .3, .5)
place(sfx, pinballfx(4.2), S(8), .5); place(sfx, sparkle_sfx(), wt(8, 'won'), .5)
for k in range(6):
    place(sfx, shutter(), wt(9, 'press') + k * .35, .5)
place(sfx, snore(), S(10) + .2, .5); place(sfx, snore(), S(10) + 1.3, .5)
place(sfx, stampfx(), wt(11, 'stopped'), .6)
