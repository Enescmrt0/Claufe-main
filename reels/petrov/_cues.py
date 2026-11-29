def alarm(dur): n = int(dur * SR); t = T(n); return np.sign(np.sin(2 * np.pi * (650 + 250 * (np.sin(2 * np.pi * 1.5 * t) > 0)) * t)) * .12 * np.minimum(1, t / .05) * np.minimum(1, (dur - t) / .2)
def hum(dur): n = int(dur * SR); t = T(n); return (np.sin(2 * np.pi * 55 * t) * .5 + np.sin(2 * np.pi * 110 * t) * .3) * np.minimum(1, t / .5) * np.minimum(1, (dur - t) / .5) * .3
def beep(): return np.sin(2 * np.pi * 1200 * T(int(.1 * SR))) * .3
def ring(dur): n = int(dur * SR); t = T(n); return np.sin(2 * np.pi * 1300 * t) * (np.sin(2 * np.pi * 20 * t) > 0) * (np.sin(2 * np.pi * .8 * t) > 0) * .15
def tick(): return thud(1500, .03, .4) * .6
def ticks(dur, rate=1.5):
    n = int(dur * SR); out = np.zeros(n); k = 0.0
    while k < dur - .05:
        p = int(k * SR); s = tick(); out[p:p + len(s)] += s; k += 1 / rate
    return out
def whisper(dur): n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 800, 3000) * .15 * np.minimum(1, t / .3) * np.minimum(1, (dur - t) / .3)
def ping(): return chime(1500, .8) * .5
place(sfx, hum(4.5), 0, .5); place(sfx, alarm(1.5), 1.6, .4)
place(sfx, hum(8.0), S(1), .4)
place(sfx, alarm(3.0), wt(3, 'alarms'), .7)
for w in ['one', 'another', 'five']:
    place(sfx, beep(), wt(4, w), .8); place(sfx, beep(), wt(4, w) + .15, .8)
place(sfx, alarm(4.5), S(4), .4)
place(sfx, ring(4.0), S(5), .5); place(sfx, alarm(4.5), S(5), .25)
place(sfx, whisper(2.0), S(6), .5)
place(sfx, ticks(4.0, 1.0), S(7), .4)
for k in range(4):
    place(sfx, ping(), S(8) + k * .9, .25)
place(sfx, ticks(5.5, 1.5), wt(9, 'waited') - .3, .5)
place(sfx, chime(660, 2.0), wt(10, 'nothing'), .35); place(sfx, sparkle_sfx(), wt(10, 'sunlight'), .4)
place(sfx, chime(440, 2.0), wt(11, 'trusted'), .3)
