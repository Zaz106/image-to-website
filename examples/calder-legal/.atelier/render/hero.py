import bpy,math,random,sys
from mathutils import Vector,Euler
out,W,H,smp=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]); random.seed(11)
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; sc.render.engine='CYCLES'; sc.cycles.samples=smp; sc.cycles.use_denoising=True
sc.cycles.max_bounces=8; sc.cycles.transparent_max_bounces=24; sc.cycles.caustics_refractive=False; sc.cycles.caustics_reflective=False
sc.render.resolution_x=W; sc.render.resolution_y=H; sc.view_settings.view_transform='Standard'; sc.render.film_transparent=True; sc.render.image_settings.color_mode='RGBA'
def m(c,a,rough=.08,metal=0):
    x=bpy.data.materials.new('m'); x.use_nodes=True; b=x.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(*c,1); b.inputs['Alpha'].default_value=a; b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal; return x
M=[(m((.58,.67,.78),.20),30),(m((.86,.91,.97),.30),20),(m((.19,.29,.46),.42),20),(m((.05,.11,.26),.62),17),(m((.012,.025,.07),.80),10),(m((.40,.42,.44),.42,.2),16),(m((1,1,1),.6,.05),4)]

pool=[x for x,k in M for _ in range(k)]
def mesh(mm):
    me=bpy.data.meshes.new('c'); h=.5; v=[(a*h,b*h,c*h) for a in(-1,1) for b in(-1,1) for c in(-1,1)]
    me.from_pydata(v,[],[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]); me.materials.append(mm); return me
ME=[mesh(x) for x in pool]
D2=[mesh(m((.02,.05,.12),.85)),mesh(m((.10,.16,.28),.8)),mesh(m((.2,.27,.36),.7))]
# scene units: 12 wide (1200 px at the reference), x right, z up; tilt of the shard field
base=Euler((math.radians(18),math.radians(14),math.radians(-22)))
def shard(p,s,tw=.10,me=None):
    o=bpy.data.objects.new('s',random.choice(me or ME)); o.location=p; o.scale=s
    e=base.copy(); e.x+=random.gauss(0,tw); e.y+=random.gauss(0,tw); e.z+=random.gauss(0,tw); o.rotation_euler=e; sc.collection.objects.link(o)
def P(x,y): return Vector(((x-600)/100,0,(393-y)/100))
def cluster(x,y,rx,ry,n,smax):
    c=P(x,y)
    for _ in range(n):
        a=random.uniform(0,math.tau); r=random.random()**.5; r=r*(1+.14*math.sin(3*a+x)+.08*math.sin(7*a))
        p=c+Vector((r*rx/100*math.cos(a),random.gauss(0,.45),r*ry/100*math.sin(a)))
        k=(1.05-r*.5); w=min(smax,.03+random.expovariate(14))*k
        shard(p,(w*random.uniform(.7,2.1),.02+.05*random.random(),w*random.uniform(.4,1.2)))
    for _ in range(int(n*.10)):
        a=random.uniform(0,math.tau); r=random.uniform(1,1.35); w=random.uniform(.03,.1)
        shard(c+Vector((r*rx/100*math.cos(a),random.gauss(0,.5),r*ry/100*math.sin(a))),(w*1.6,.02,w))
cluster(592,385,122,105,900,.34); cluster(652,178,54,58,260,.28); cluster(370,325,58,56,230,.2); cluster(808,455,60,54,290,.34); cluster(530,585,48,62,330,.24)
for x,y in ((660,255),(668,276),(437,372),(445,410),(700,385),(740,392),(516,287),(770,475)): shard(P(x,y),(.36,.04,.18) if x!=770 else (.48,.05,.5),.1,D2[2:]+ME[60:90])
# loose shards, near and far, softened by depth of field
for _ in range(62):
    y=random.uniform(110,740); x=random.uniform(-10,1210); d=random.choice([-6,-4.5,5,7,9]); w=random.uniform(.06,.14)
    sc0=(20+d)/20; p=P(x,y); shard(Vector((p.x*sc0,d,p.z*sc0)),(w,.05,w*random.uniform(.9,1.5)),.5,D2)
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.74,.80,.87,1); w.node_tree.nodes['Background'].inputs[1].default_value=.75
def area(l,s,e):
    a=bpy.data.lights.new('a','AREA'); a.size=s; a.energy=e; o=bpy.data.objects.new('a',a); o.location=l; o.rotation_euler=(-Vector(l)).to_track_quat('-Z','Y').to_euler(); sc.collection.objects.link(o)
area((6,-8,9),4,1500); area((-7,-3,-4),3,250)
cam=bpy.data.cameras.new('c'); co=bpy.data.objects.new('c',cam); sc.collection.objects.link(co); sc.camera=co; co.location=(0,-20,0); co.rotation_euler=(math.pi/2,0,0)
cam.angle=2*math.atan(6/20); cam.dof.use_dof=True; cam.dof.focus_distance=20; cam.dof.aperture_fstop=.2
sc.render.filepath=out; bpy.ops.render.render(write_still=True)
