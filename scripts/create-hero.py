"""Generate the original, static 3D ribbon illustration used in the hero."""
import math
from pathlib import Path

def add(a, b): return tuple(x+y for x,y in zip(a,b))
def sub(a, b): return tuple(x-y for x,y in zip(a,b))
def mul(a, n): return tuple(x*n for x in a)
def cross(a,b): return (a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0])
def unit(a): return mul(a, 1 / math.sqrt(sum(x*x for x in a)))
def dot(a,b): return sum(x*y for x,y in zip(a,b))
def center(t):
    r = 1.65 + .62*math.cos(3*t)
    return (r*math.cos(2*t), r*math.sin(2*t), .72*math.sin(3*t))
def rotate(p):
    x,y,z=p
    a=.52
    y,z=y*math.cos(a)-z*math.sin(a), y*math.sin(a)+z*math.cos(a)
    a=-.32
    x,z=x*math.cos(a)+z*math.sin(a), -x*math.sin(a)+z*math.cos(a)
    return x,y,z
def point(t, v):
    c=center(t)
    tangent=unit(sub(center(t+.001),center(t-.001)))
    n=unit(cross(tangent,(0,0,1)))
    b=unit(cross(tangent,n))
    twist=2*t+.5
    u=add(mul(n,math.cos(twist)),mul(b,math.sin(twist)))
    w=add(mul(n,-math.sin(twist)),mul(b,math.cos(twist)))
    return rotate(add(c,add(mul(u,.48*math.cos(v)),mul(w,.17*math.sin(v)))))
def project(p):
    x,y,z=p
    k=1/(1-z*.065)
    return (300+x*101*k, 275-y*101*k)

faces=[]
N,M=360,32
for i in range(N):
    for j in range(M):
        t=2*math.pi*i/N
        v=2*math.pi*j/M
        ps=[point(t,v),point(t+2*math.pi/N,v),point(t+2*math.pi/N,v+2*math.pi/M),point(t,v+2*math.pi/M)]
        normal=mul(unit(cross(sub(ps[1],ps[0]),sub(ps[3],ps[0]))),-1)
        light=max(0, dot(normal,unit((-.5,.8,1.1))))
        shine=max(0,dot(normal,unit((-.25,.45,1.8))))**16
        blend=(math.sin(2*t+.7)+1)/2
        base=tuple((1-blend)*a+blend*b for a,b in zip((139,0,0),(255,32,32)))
        color=tuple(min(255,int(c*(.48+.88*light)+highlight*shine)) for c,highlight in zip(base,(100,110,110)))
        coords=' '.join(f'{x:.1f},{y:.1f}' for x,y in map(project,ps))
        faces.append((sum(p[2] for p in ps)/4, f'<polygon points="{coords}" fill="rgb{color}" stroke="rgb{color}" stroke-width=".45"/>'))
faces.sort(key=lambda x:x[0])
svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 550">' + ''.join(s for _,s in faces) + '</svg>'
Path('public/ribbon.svg').write_text(svg, encoding='utf-8')
