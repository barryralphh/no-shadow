import json,re,sys,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro(sys.argv[1],sys.argv[2]);SR=24000;rng=np.random.RandomState(7)
V={'nar':('am_michael',.94,1.0,'en-us'),'mum':('af_heart',.9,1.0,'en-us'),'noon':('bm_george',.9,.86,'en-gb'),'rex':('am_puck',1.0,1.12,'en-us')}
clips=[];words=[];scenes=[];t=0.4
for sc,who,text,gap in json.load(open('lines.json')):
    name,speed,pitch,lang=V[who]
    a,sr=k.create(text,voice=name,speed=speed/pitch,lang=lang);assert sr==SR
    nz=np.where(np.abs(a)>.01)[0];a=a[nz[0]:nz[-1]+400]
    a=np.interp(np.arange(0,len(a),pitch),np.arange(len(a)),a).astype(np.float32)
    if not scenes or scenes[-1]['id']!=sc:
        if scenes: scenes[-1]['end']=t
        scenes.append({'id':sc,'start':0 if not scenes else t});t+=.35
    d=len(a)/SR;clips.append((t,a,who));scenes[-1].setdefault('lines',[]).append(round(t,3))
    w=text.split();cost=[len(re.sub(r"\W",'',x))+2+(5 if x[-1] in '.?!' else 2 if x[-1]==',' else 0) for x in w];u=t
    for x,c in zip(w,cost):
        e=d*c/sum(cost);words.append([round(u,3),round(u+e,3),x.strip('.,!'),who]);u+=e
    print(f'{t:7.2f} {who} {d:.2f}s {text}');t+=d+gap
scenes[-1]['end']=t;N=int(t*SR)
json.dump({'duration':t,'scenes':scenes},open('out/timeline.json','w'));json.dump(words,open('out/words.json','w'))
voice=np.zeros(N,np.float32);music=np.zeros(N,np.float32);fx=np.zeros(N,np.float32)
def add(buf,at,a,g=1.0):
    i=int(at*SR)
    if i<N: a=a[:N-i];buf[i:i+len(a)]+=a*g
for at,a,who in clips:
    add(voice,at,a)
    if who=='noon': add(voice,at+.11,a,.35)
def tt(d):return np.arange(int(d*SR))/SR
def note(f,d,decay=2.5):
    x=tt(d);return (np.sin(2*np.pi*f*x)+.35*np.sin(4*np.pi*f*x)+.15*np.sin(6*np.pi*f*x))*np.exp(-x*decay)*np.minimum(1,x*80)
def pad(fs,d):
    x=tt(d);e=np.clip(np.minimum(x/1.2,(d-x)/1.2),0,1)
    return sum(np.sin(2*np.pi*f*x)+.5*np.sin(2*np.pi*f*1.004*x)+.2*np.sin(4*np.pi*f*x) for f in fs)*e/len(fs)
def drum(f=80,d=.5):x=tt(d);return np.sin(2*np.pi*(f*x-40*x*x))*np.exp(-x*9)
def whoosh(d):
    x=tt(d);n=np.convolve(rng.randn(len(x)),np.ones(30)/30,'same');return n*np.sin(np.pi*x/d)**2*3
soft={'world':[262,330,392,494],'bed':[220,262,330,392],'birth':[220,262,311],'laugh':[247,294,370],'years':[262,330,392,523],'truth':[262,330,392,523]}
for s in scenes:
    a,d,i=s['start'],s['end']-s['start'],s['id']
    if i in soft:
        add(music,a,pad([f/2 for f in soft[i][:3]],d),.6)
        for n in range(int(d/.6)): add(music,a+n*.6,note(soft[i][n%len(soft[i])],1.4),.35)
    elif i in ('dark','noon','mock','steal','beg','crawl'):
        add(music,a,pad([55,58.3,82.4],d),1.0)
        for n in range(int(d/1.1)): add(music,a+n*1.1,drum(60),.9);add(music,a+n*1.1+.3,drum(50),.5)
    elif i in ('fight','escape'):
        add(music,a,pad([73,87,110],d),.7)
        for n in range(int(d/.25)): add(music,a+n*.25,drum(110 if n%4==0 else 70,.22),.9 if n%2==0 else .4)
    else:
        add(music,a,pad([98,147,196,247,294],d)*np.linspace(.3,1,int(d*SR)),1.1)
        for n in range(int(d/.9)): add(music,a+n*.9,drum(65),.8)
S={s['id']:s for s in scenes}
def when(i,n=0):return S[i]['lines'][n]
for at in (when('world',1)+1.2,when('dark'),when('noon')-.2,when('fight')+2.5,when('steal')+1.0,when('stand',1)+1.5,when('crawl',2),when('home',1)): add(fx,at,whoosh(1.6),.5)
for at in (when('world',1)+2.3,when('fight',1),when('fight',1)+.7,when('fight',1)+1.4,when('steal',1)+2.0,when('kneel',1)+1.0,when('home')): add(fx,at,drum(55,1.2),1.3)
env=np.convolve(np.abs(voice),np.ones(4800)/4800,'same');duck=1-.55*np.clip(env*25,0,1)
full=np.tanh(voice*1.15+music*.11*duck+fx*.25);full[-SR*2:]*=np.linspace(1,0,SR*2)
sf.write('out/audio.wav',full.astype(np.float32),SR);print('duration',t)
