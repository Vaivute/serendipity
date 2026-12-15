"""Rebuild the three recorded miniatures with Python, NumPy and FFmpeg.
All voices are synthesized here. No samples, weather feeds or network calls.
"""
from pathlib import Path
import subprocess
import numpy as np

SR = 44100
DEST = Path(__file__).resolve().parents[1] / "dist" / "audio"
DEST.mkdir(exist_ok=True)
rng = np.random.default_rng(2718)

class Room:
    def __init__(self, seconds):
        self.mix = np.zeros((int(SR * seconds), 2))

    def voice(self, start, key, amplitude, pan, decay, metal=False, soft=False):
        f = 440 * 2 ** ((key - 69) / 12)
        offset = int(SR * start)
        n = min(len(self.mix)-offset, int(SR*decay*5))
        t = np.arange(n) / SR
        x = t * 2 * np.pi * f
        shape = [(1, 1), (2.002, .27), (3.006, .14), (4.016, .042), (5.04, .02)]
        if metal:
            shape = [(1, 1), (2.011, .24), (2.76, .17), (4.08, .11), (5.39, .08)]
        signal = np.zeros(n)
        for k, gain in shape:
            signal += gain*np.sin(x*k)*np.exp(-t*(k**.68)/decay)
        signal += .32*np.sin(x*1.0019)*np.exp(-t/(decay*1.2))
        attack = .46 if soft else .0025 if metal else .006
        signal *= (1-np.exp(-t/attack)) * amplitude
        self.mix[offset:offset+n] += signal[:, None] * np.sqrt([1-pan,pan])

    def write(self, name, title):
        # Stagger early reflections and a diffuse, receding stereo tail.
        wet = self.mix.copy()
        for lag, level in ((.041,.16),(.072,.14),(.123,.128),(.239,.13),(.431,.1),(.656,.08),(.923,.055)):
            n = int(SR*lag)
            wet[n:] += level*wet[:-n,::-1]
        wet[-SR*3:] *= np.linspace(1,0,SR*3)[:, None]**1.5
        peak = np.max(np.abs(wet))
        output = .93*np.tanh(1.48*wet/peak)
        subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(SR),'-ac','2',
                        '-i','pipe:0','-c:a','libmp3lame','-b:a','160k','-metadata','title='+title,
                        str(DEST / (name+'.mp3'))],input=output.astype('<f4').tobytes(),check=True)

def seattle():
    r = Room(41)
    # Each bowl has its own pitch and position. A brief shower travels across them.
    bowls = [50,57,62,64,66,69,73,76,78,81]
    for beat, bass in enumerate([38,35,31,33,38]):
        for i in (0,7,14):
            r.voice(.13+beat*7+i*.035, bass+i, .096, .32+i*.026, 3.2, soft=True)
    for time,i in [(0.24,2),(1.6,5),(2.22,7),(4.5,4),(5.96,1),(31.6,6),(33.7,5),(35.85,2)]:
        r.voice(time,bowls[i],.42,.1+.08*i,1.23,True)
    time=6
    while time<31:
        phase=np.sin((time-6)*np.pi/25)**2
        i=int(rng.integers(0,len(bowls)))
        r.voice(time,bowls[i],rng.uniform(.11,.33)*(1-.28*phase),.08+.09*i,
                rng.uniform(.44,1.08),True)
        time+=.076+rng.exponential(.65-.57*phase)
    r.write('drizzle','Rain Study, Seattle')

def bach():
    # WTC I, BWV 846. The opening four measures resolve back to C.
    r=Room(24)
    chords = [(60,64,67,72,76),(60,62,69,74,77),(59,62,67,74,77),(60,64,67,72,76)]
    time=.28
    for bar, chord in enumerate(chords):
        for pos, i in enumerate([0,1,2,3,4,2,3,4]*2):
            note=chord[i]
            velocity=[.56,.39,.36,.385,.42,.32,.36,.38][pos%8]
            r.voice(time,note,velocity*rng.uniform(.94,1.05),.5+(note-67)*.021,
                    (.92 if i<2 else .46)*(1+.7*(bar==3 and pos>12)))
            time+=.279*(1+.036*np.cos(pos*.86)+.09*(pos==15)+max(0,bar-2)*max(0,pos-9)**2*.012)
    r.write('prelude','J. S. Bach · Prelude in C major, BWV 846 · opening')

def answer():
    r=Room(37)
    # Mirror each pitch around A. Shorten the response lag until voices cross.
    for j, lag in enumerate([2.04,1.65,1.2,.84,.46,.15,0]):
        t=.26+4.53*j
        r.voice(t,[38,41,43,45,41,43,38][j],.18,.44,2.3,soft=True)
        motif=[-5,-2,0,3,5] if j%2==0 else [-5,0,3,7,5]
        for i,step in enumerate(motif):
            time=t+[0,.33,.97,1.33,1.95][i]
            r.voice(time,69+step,.35,.2,.67)
            r.voice(time+lag,69-step,.245,.8,.7,True)
    r.voice(31.22,57,.33,.5,1.72)
    r.write('reply','A Hand Answers')

if __name__=='__main__':
    seattle()
    bach()
    answer()
