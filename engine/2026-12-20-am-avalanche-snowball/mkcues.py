import json
T=json.load(open('timing.json')); W=lambda i,j:T['segs'][i]['words'][j][1]; S=lambda i:T['segs'][i]['start']; E=lambda i:T['segs'][i]['end']
c=[[0.05,"pop"],[W(0,14),"pop"],[W(0,15),"boing"],[W(0,17),"pop"],
 [W(1,7),"pop"],[W(1,12),"pop"],[W(1,18),"pop"],
 [W(2,4),"cash"],[W(2,7),"pop"],[W(2,10),"whoosh"],
 [W(3,11),"scribble"]]+[[W(3,9)-.1+i*.3+.6,"tick"] for i in range(5)]+[
 [W(4,5)-.1,"slide_up"],[W(4,8),"boing"],[W(4,8)+.05,"thud"],
 [S(5),"whoosh"],[W(5,10)-.1,"ding"],[W(5,10),"sparkle"],[W(5,17),"cash"],
 [W(6,9),"ding"],[W(6,9),"sparkle"],[W(6,13),"thud"],
 [W(7,1),"pop"],[W(7,7),"pop"],[W(7,9),"ding"],[W(7,10),"pop"],[W(7,13),"ding"],
 [W(8,8),"scribble"],[W(8,8)+.35,"thud"],[W(8,9)-.1,"pop"]]
json.dump([[round(a,3),b] for a,b in sorted(c)],open('cues.json','w'))
print(len(c))
