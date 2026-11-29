def bark(): n = int(.18 * SR); t = T(n); f = 700 - 900 * t; return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 12) * .5
def trainfx(dur): n = int(dur * SR); t = T(n); return lp(rng.standard_normal(n), 500) * (.5 + .5 * (np.sin(2 * np.pi * 2.2 * t) > .6)) * np.minimum(1, t / .3) * np.minimum(1, (dur - t) / .3) * .6
def whistle(dur=1.2): n = int(dur * SR); t = T(n); return (np.sin(2 * np.pi * 440 * t) + .6 * np.sin(2 * np.pi * 554 * t)) * np.minimum(1, t / .1) * np.minimum(1, (dur - t) / .3) * .2
def jingle(dur=.6):
    n = int(dur * SR); out = np.zeros(n)
    for k in range(6):
        p = int(k / 6 * (n - SR // 5)); c = chime(2400 + rng.random() * 1200, .2)[:SR // 6]; out[p:p + len(c)] += c * .3
    return out
def snore(): n = int(1.0 * SR); t = T(n); return lp(rng.standard_normal(n), 300) * np.sin(np.pi * t) * .4
def crash(): n = int(.8 * SR); t = T(n); return (hp(rng.standard_normal(n), 800) * np.exp(-t * 6) * .6 + thud(60, .8, 1.2)[:n] * .6)
def stampfx(): return thud(70, .4, 1.1) + hp(rng.standard_normal(int(.4 * SR)), 1500) * np.exp(-T(int(.4 * SR)) * 30) * .4
def horn(dur=1.4): n = int(dur * SR); t = T(n); return (np.sin(2 * np.pi * 110 * t) + .5 * np.sin(2 * np.pi * 220 * t)) * np.minimum(1, t / .1) * np.minimum(1, (dur - t) / .2) * .35
place(sfx, bark(), wt(0, 'dog'), .5)
place(sfx, snore(), wt(1, 'sleep'), .4)
place(sfx, bark(), wt(2, 'loved'), .4); place(sfx, whistle(), wt(2, 'train'), .5); place(sfx, trainfx(2.5), wt(2, 'jumped') - .3, .5)
place(sfx, trainfx(2.5), S(3), .6); place(sfx, whistle(), wt(3, 'again', 1), .4)
place(sfx, trainfx(3.0), wt(4, 'passing'), .4)
for k in range(4):
    place(sfx, jingle(.4), wt(5, 'added') + k * .5, .5)
place(sfx, jingle(1.0), wt(6, 'heavy'), .6); place(sfx, sparkle_sfx(), wt(6, 'harness'), .5)
place(sfx, crash(), wt(7, 'crashed'), .6); place(sfx, stampfx(), wt(7, 'wrecked'), .5)
place(sfx, sparkle_sfx(), wt(8, 'luck'), .5); place(sfx, bark(), wt(8, 'charm') + .3, .5)
place(sfx, trainfx(2.0), S(9) + .5, .4); place(sfx, horn(), wt(9, 'steamship'), .5)
place(sfx, jingle(2.0), S(10), .5)
place(sfx, chime(660, 2.0), wt(11, 'smithsonians'), .35); place(sfx, bark(), wt(11, 'them'), .4)
