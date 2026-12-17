import math,random,wave,struct
SR=24000;D=41;random.seed(7)
with wave.open('ambience.wav','wb') as w:
 w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR)
 for base in range(0,D*SR,SR):
  out=[]
  for n in range(base,min(base+SR,D*SR)):
   t=n/SR;fade=min(1,t/2,(D-t)/2)
   drone=.12*math.sin(2*math.pi*42*t)+.07*math.sin(2*math.pi*57.3*t)+.035*math.sin(2*math.pi*83*t)
   pulse=(math.sin(2*math.pi*1.1*t)**8)*(.035 if 10<t<34 else .012)
   rain=(random.random()*2-1)*.012;step=0
   for at in (8.8,14.2,20.5,26.8,33.1):
    dt=t-at
    if 0<=dt<.55:step+=math.sin(2*math.pi*68*dt)*math.exp(-dt*9)*.09
   v=max(-1,min(1,(drone+pulse+rain+step)*fade))
   out.append(struct.pack('<hh',int(v*32767),int((v*.94)*32767)))
  w.writeframes(b''.join(out))
