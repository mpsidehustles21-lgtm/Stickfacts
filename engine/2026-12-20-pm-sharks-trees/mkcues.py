import json,re
T=json.load(open('timing.json')); S=lambda i:T['segs'][i]['start']
def WF(i,s,n=0):
    for w in T['segs'][i]['words']:
        if re.sub(r'[^a-z0-9-]','',w[0].lower()).startswith(s):
            if n==0: return w[1]
            n-=1
    raise SystemExit(f"missing {i} {s}")

c=[[0.05,"pop"],[WF(0,"older"),"boing"],[WF(0,"trees"),"pop"],[WF(0,"trees",1),"ding"],
 [S(1)+.1,"slide_up"],[WF(1,"scales"),"sparkle"],[WF(1,"four"),"pop"],
 [WF(2,"trees"),"pop"],[WF(2,"three"),"ding"],
 [S(3),"whoosh"],[WF(3,"sixty"),"pop"],[WF(3,"forests"),"thud"],
 [WF(4,"dinosaurs")-.2,"slide_up"],[WF(4,"two"),"pop"],[WF(4,"dinosaurs")+.6,"pop"],
 [WF(5,"grass"),"pop"],[WF(5,"baby"),"boing"],[WF(5,"seventy"),"ding"],
 [WF(6,"several"),"pop"],[S(6)+.3,"whoosh"],[WF(6,"wiped")-.1,"thud"],[WF(6,"wiped")+.4,"sparkle"],
 [WF(7,"bones")-.1,"scribble"],[WF(7,"cartilage"),"pop"],
 [WF(8,"sharks")-.1,"ding"],[WF(8,"follow")-.1,"pop"]]
json.dump([[round(a,3),b] for a,b in sorted(c)],open('cues.json','w')); print(len(c))
