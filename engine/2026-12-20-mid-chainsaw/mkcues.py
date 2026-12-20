import json,re
T=json.load(open('timing.json')); S=lambda i:T['segs'][i]['start']
def WF(i,s,n=0):
    for w in T['segs'][i]['words']:
        if re.sub(r'[^a-z0-9-]','',w[0].lower()).startswith(s):
            if n==0: return w[1]
            n-=1
    raise SystemExit(f"missing {i} {s}")
c=[[0.05,"pop"],[WF(0,"childbirth"),"boing"],[WF(0,"really"),"ding"],
 [S(1)+.2,"slide_up"],[WF(1,"stuck"),"pop"],[WF(1,"fatal"),"thud"],
 [WF(2,"aitken"),"pop"],[WF(2,"james"),"pop"],[WF(2,"hand-cranked")-.1,"swoosh_up"],[WF(2,"chain"),"tick"],[WF(2,"chain")+.2,"tick"],[WF(2,"chain")+.4,"tick"],
 [WF(3,"widen"),"slide_up"],[WF(3,"cutting"),"scribble"],[WF(3,"anaesthetic"),"boing"],
 [WF(4,"bends"),"pop"],[WF(4,"straight"),"whoosh"],[WF(4,"cant"),"thud"],
 [WF(5,"nineteen"),"tick"],[WF(5,"hey"),"ding"],[WF(5,"trees")+.6,"whoosh"],[WF(5,"trees")+1.5,"thud"],
 [WF(6,"c-sections"),"sparkle"],[WF(6,"thank"),"ding"],
 [WF(7,"forest"),"pop"],[WF(7,"follow")-.1,"pop"]]
json.dump([[round(a,3),b] for a,b in sorted(c)],open('cues.json','w')); print(len(c))
