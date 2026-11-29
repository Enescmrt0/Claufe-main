def hic(): n = int(.16 * SR); t = T(n); f = 520 - 900 * t; return (np.sin(2 * np.pi * np.cumsum(f) / SR) * .5 + bp(rng.standard_normal(n), 600, 3000) * .3) * np.exp(-t * 22)
def hicseq(dur, rate=.67, j=0.):
    n = int(dur * SR); out = np.zeros(n); k = j
    while k < dur - .2:
        p = int(k * SR); s = hic(); out[p:p + len(s)] += s; k += 1 / rate
    return out
def oink(): n = int(.3 * SR); t = T(n); f = 300 + 80 * np.sin(2 * np.pi * 18 * t); return np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.sin(np.pi * t / .3) * .15
def tick(): return thud(1500, .03, .4) * .6
def gulp(): return boing(180, .25) * .6
def crowd(dur): n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 300, 2500) * np.minimum(1, t / .3) * np.minimum(1, (dur - t) / .4) * .45
def bells(): return chime(880, 1.4) * .4 + chime(1320, 1.4) * .3
def stampfx(): return thud(70, .4, 1.1) + hp(rng.standard_normal(int(.4 * SR)), 1500) * np.exp(-T(int(.4 * SR)) * 30) * .4
place(sfx, hicseq(2.4, .67, .3), 0, .6)
place(sfx, oink(), wt(1, 'farmer'), .4); place(sfx, oink(), wt(2, 'hog'), .5); place(sfx, thud(80, .4), wt(2, 'something'), .3)
place(sfx, hic(), wt(3, 'hiccup'), 1.0)
place(sfx, hicseq(1.4, 1.5), S(4), .7)
place(sfx, hicseq(2.6, 1.5), S(5), .5)
for k in range(10):
    place(sfx, tick(), S(5) + k * .25, .25)
place(sfx, hicseq(5.5, .9), S(6), .4); place(sfx, gulp(), wt(6, 'drinking'), .5); place(sfx, boing(300, .3), wt(6, 'scared') - .1, .4); place(sfx, stampfx(), wt(6, 'nothing'), .5)
place(sfx, hicseq(1.5, .67), S(7), .5); place(sfx, bells(), wt(8, 'married'), .5); place(sfx, crowd(1.6), wt(8, '8'), .4); place(sfx, hicseq(3.4, .67), S(8), .4)
place(sfx, hicseq(4.0, 4.0), S(9), .35)
place(sfx, sparkle_sfx(), wt(10, 'guinness'), .5); place(sfx, hicseq(4.0, .5), S(10), .35)
place(sfx, hicseq(3.3, .67), S(11), .5); place(sfx, chime(660, 2.0), wt(11, 'stopped'), .4)
