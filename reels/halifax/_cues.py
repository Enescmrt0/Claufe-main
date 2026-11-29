def hit(): return thud(45, 1.0, 1.4) + lp(rng.standard_normal(int(1.0 * SR)), 400) * np.exp(-T(int(1.0 * SR)) * 4) * .6
def crowd(dur): n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 300, 2500) * np.minimum(1, t / .3) * np.minimum(1, (dur - t) / .4) * .45
def fire(dur): n = int(dur * SR); t = T(n); return (lp(rng.standard_normal(n), 900) * .6 + hp(rng.standard_normal(n), 3000) * (rng.random(n) > .97) * .8) * np.minimum(1, t / .4) * np.minimum(1, (dur - t) / .4) * .5
def horn(dur=1.4): n = int(dur * SR); t = T(n); return (np.sin(2 * np.pi * 110 * t) + .5 * np.sin(2 * np.pi * 220 * t)) * np.minimum(1, t / .1) * np.minimum(1, (dur - t) / .2) * .35
def clickk(): return thud(1500, .04, .5) * .7
def morse(dur, seq='.... --- .-.. -.. ..- .--. - .... . - .-. .- .. -.'):
    n = int(dur * SR); out = np.zeros(n); k = 0.0
    for ch in seq * 3:
        if k > dur - .2: break
        if ch == ' ': k += .15; continue
        L = .06 if ch == '.' else .18; m = int(L * SR); p = int(k * SR)
        if p + m < n: out[p:p + m] += np.sin(2 * np.pi * 700 * T(m)) * .25
        k += L + .06
    return out
def trainfx(dur): n = int(dur * SR); t = T(n); return lp(rng.standard_normal(n), 500) * (.5 + .5 * (np.sin(2 * np.pi * 2.2 * t) > .6)) * np.minimum(1, t / .3) * np.minimum(1, (dur - t) / .3) * .6
def whistle(dur=1.4): n = int(dur * SR); t = T(n); return (np.sin(2 * np.pi * 440 * t) + .6 * np.sin(2 * np.pi * 554 * t)) * np.minimum(1, t / .1) * np.minimum(1, (dur - t) / .3) * .2
def boom(): n = int(3.5 * SR); t = T(n); return lp(rng.standard_normal(n), 220) * np.exp(-t * 1.0) * 2.2 + np.sin(2 * np.pi * 35 * t) * np.exp(-t * 1.5) * .8
def wind(dur): n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 250, 1200) * np.minimum(1, t / .5) * np.minimum(1, (dur - t) / .5) * .4
def bells(): return chime(880, 1.6) * .4 + chime(1320, 1.6) * .3
place(sfx, morse(3.5), .3, .5); place(sfx, fire(3.0), 0, .3)
place(sfx, horn(), wt(1, 'harbour'), .5); place(sfx, hit(), wt(1, 'collided'), .7)
place(sfx, fire(5.0), S(3), .5); place(sfx, crowd(3.0), S(4), .5)
place(sfx, fire(5.0), S(5), .3)
place(sfx, trainfx(3.0), wt(6, 'passenger') - .3, .6); place(sfx, whistle(), wt(6, 'train'), .5)
place(sfx, morse(3.0), wt(7, 'tapped') - .1, .7); place(sfx, morse(6.2), S(8), .6)
place(sfx, boom(), wt(9, 'exploded') - .1, 1.0)
place(sfx, chime(440, 2.5), wt(10, 'died'), .35); place(sfx, whistle(), wt(10, 'stopped'), .5)
place(sfx, wind(6.0), S(11), .4); place(sfx, bells(), wt(11, 'boston'), .5)
