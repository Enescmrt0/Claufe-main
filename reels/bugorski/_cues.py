def hum(dur): n = int(dur * SR); t = T(n); return (np.sin(2 * np.pi * 60 * t) * .5 + np.sin(2 * np.pi * 120 * t) * .3) * np.minimum(1, t / .5) * np.minimum(1, (dur - t) / .5) * .35
def zapfx(dur=1.0): n = int(dur * SR); t = T(n); return (hp(rng.standard_normal(n), 3000) * .4 + np.sin(2 * np.pi * (2000 + 800 * t) * t) * .3) * np.minimum(1, t / .05) * np.minimum(1, (dur - t) / .2)
def alarm(dur): n = int(dur * SR); t = T(n); return np.sign(np.sin(2 * np.pi * (700 + 300 * (np.sin(2 * np.pi * 2 * t) > 0)) * t)) * .12 * np.minimum(1, (dur - t) / .2)
def boomflash(): n = int(1.5 * SR); t = T(n); return (hp(rng.standard_normal(n), 1500) * np.exp(-t * 4) * .6 + np.sin(2 * np.pi * 50 * t) * np.exp(-t * 2) * .6)
def beep(): return np.sin(2 * np.pi * 1000 * T(int(.12 * SR))) * .3
def stampfx(): return thud(70, .4, 1.1) + hp(rng.standard_normal(int(.4 * SR)), 1500) * np.exp(-T(int(.4 * SR)) * 30) * .4
place(sfx, hum(5.5), 0, .5); place(sfx, zapfx(1.2), wt(0, 'head') - .2, .5)
place(sfx, hum(5.0), S(1), .3)
place(sfx, hum(3.5), S(2), .4); place(sfx, thud(200, .2, .6), wt(2, 'broken'), .4)
place(sfx, alarm(3.0), wt(3, 'safety'), .5)
place(sfx, zapfx(2.5), wt(4, 'went') - .3, .7)
place(sfx, boomflash(), wt(5, 'flash') - .05, .9); place(sfx, chime(1760, .6), wt(5, 'no'), .3)
place(sfx, boing(120, .9), wt(6, 'swelled'), .5)
for k in range(4):
    place(sfx, beep(), S(8) + 1.0 + k * .5, .4)
place(sfx, chime(440, 2.0), wt(8, 'doctors'), .3)
place(sfx, sparkle_sfx(), wt(9, 'not'), .5)
place(sfx, stampfx(), wt(11, 'phd') - .3, .5); place(sfx, sparkle_sfx(), wt(11, 'phd'), .4)
