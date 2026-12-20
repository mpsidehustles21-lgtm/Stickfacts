import json,re
T=json.load(open('timing.json')); S=lambda i:T['segs'][i]['start']
def WF(i,s,n=0):
    for w in T['segs'][i]['words']:
        if re.sub(r'[^a-z0-9-]','',w[0].lower()).startswith(s):
            if n==0: return w[1]
            n-=1
    raise SystemExit(f"missing {i} {s}")
tn=WF(2,"turn")-.15
c=[[0.05,"pop"],[2.1,"boing"],[S(1)+.15,"swoosh_up"],[WF(1,"tubes"),"pop"],[WF(1,"bone"),"pop"],
 [WF(2,"cant"),"boing"],[WF(2,"which")-.6,"pop"]]+[[tn+i*.12,"tick"] for i in range(8)]+[[tn+.9,"ding"],
 [S(3)+.1,"sparkle"],[WF(3,"side-eye")-.1,"slide_up"],[WF(3,"side-eye")+.2,"thud"],[WF(3,"workout"),"boing"]]
json.dump([[round(a,3),b] for a,b in sorted(c)],open('cues.json','w'));print(len(c))
