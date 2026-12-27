import bpy,math,sys,bmesh
from mathutils import Vector
# usage: aos.py out state W H samples
out,state,W,H,smp=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]),int(sys.argv[5])
MODE='card' if state==9 else 'hero'
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene; sc.render.engine='CYCLES'; sc.cycles.device='CPU'; sc.cycles.samples=smp
sc.cycles.use_denoising=True; sc.cycles.transmission_bounces=14; sc.cycles.max_bounces=18; sc.cycles.transparent_max_bounces=12
sc.cycles.caustics_refractive=False; sc.cycles.caustics_reflective=False
sc.render.resolution_x=W; sc.render.resolution_y=H; sc.view_settings.view_transform='Standard'
font=bpy.data.fonts.load(sys.argv[6])
def mat(n,color,rough,trans=1,ior=1.45,em=0):
    m=bpy.data.materials.new(n); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=(*color,1); b.inputs['Roughness'].default_value=rough
    b.inputs['Transmission Weight'].default_value=trans; b.inputs['IOR'].default_value=ior; b.inputs['Emission Color'].default_value=(1,1,1,1); b.inputs['Emission Strength'].default_value=em; return m
glass=mat('slab',(.92,.92,.93),.05,1,1.42); tile=mat('tile',(.86,.86,.87),.3,.7,1.3); lid=mat('lid',(.70,.71,.72),.42,.7,1.35)
frost=mat('frost',(.90,.92,.94),.25,.6,1.3,.10)
rim=mat('rim',(1,1,1),.15,.5,1.3,.27); rimS=mat('rimS',(1,1,1),.1,.6,1.4,.22)
def emi(c,s=1):
    m=bpy.data.materials.new('e'); m.use_nodes=True; n=m.node_tree; n.nodes.clear()
    e=n.nodes.new('ShaderNodeEmission'); e.inputs[0].default_value=(*c,1); e.inputs[1].default_value=s
    o=n.nodes.new('ShaderNodeOutputMaterial'); n.links.new(e.outputs[0],o.inputs[0]); return m
ink=emi((.012,.012,.014)); white=emi((1,1,1),.95)
def box(cx,cy,z,sx,sy,h,r,bev,m,rm=None):
    bm=bmesh.new(); vs=[]
    for (qx,qy,a0) in ((1,1,0),(-1,1,90),(-1,-1,180),(1,-1,270)):
        for k in range(9):
            a=math.radians(a0+k*90/8); vs.append(bm.verts.new((cx+qx*(sx/2-r)+r*math.cos(a),cy+qy*(sy/2-r)+r*math.sin(a),z)))
    f=bm.faces.new(vs); e=bmesh.ops.extrude_face_region(bm,geom=[f]); 
    bmesh.ops.translate(bm,vec=(0,0,h),verts=[v for v in e['geom'] if isinstance(v,bmesh.types.BMVert)])
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces); me=bpy.data.meshes.new('b'); bm.to_mesh(me); bm.free()
    o=bpy.data.objects.new('b',me); sc.collection.objects.link(o); me.materials.append(m)
    if rm: me.materials.append(rm)
    mo=o.modifiers.new('bv','BEVEL'); mo.width=bev; mo.segments=5; mo.material=1 if rm else -1; mo.limit_method='ANGLE'; mo.angle_limit=math.radians(50)
    for p in me.polygons: p.use_smooth=True
    return o
def text(s,x,y,z,size,m=None):
    c=bpy.data.curves.new('t','FONT'); c.body=s; c.font=font; c.size=size; c.align_x='CENTER'; c.align_y='CENTER'; c.space_line=.82
    o=bpy.data.objects.new('t',c); o.location=(x,y,z); o.rotation_euler=(0,0,-math.pi/2); sc.collection.objects.link(o); c.materials.append(m or ink)
P=.196; T=.085; LIFT=1.29
names=["Large Language Models","Agentic Harness","Data & Integrations","Context & Knowledge","Legal Capabilities"]
def z(i): return i*P+(LIFT if (MODE=='hero' and state<6 and i>state) else 0)
def tiles(zz,labels,h=.12):
    L=[["Editor","Portal","Lists"],["Monitors","Agent","Mobile Apps"],["Word\nAdd-in","Outlook\nAdd-in","Tabular\nReview"],["Workflows","Word Edits","Playbooks"]]
    for i in range(4):
        for j in range(3):
            x=1-(i+.5)*.5; y=1-(j+.5)*2/3
            box(x,y,zz,.5-.055,2/3-.055,h,.085,.04,tile,rim)
            if labels: text(L[i][j],x,y,zz+h+.004,.108)
if MODE!='hero':
    q=rim.node_tree.nodes['Principled BSDF'].inputs; q['Base Color'].default_value=(.72,.73,.75,1); q['Emission Strength'].default_value=.06
if MODE!='hero': tile.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(.50,.51,.53,1)
if MODE=='hero':
    for i in range(5):
        box(0,0,z(i),2.06,2.06,T,.1,.016,glass,rimS)
        if i==state: text(names[i],0,0,z(i)+T+.004,.17)
    tiles(z(4)+T+.02 if state not in(4,) else z(5)-.03,True)
    zl=z(6)+.0; box(0,0,zl,2.06,2.06,.06,.14,.02,lid,rimS); text("Security & Governance",0,0,zl+.064,.135)
else:
    for i in range(5): box(0,0,i*.21,2,2,.14,.12,.016,frost,rimS)
    tiles(5*.21,False,.13); text('aOS',0,0,5*.21+.17,.74,white)
bpy.ops.mesh.primitive_plane_add(size=60,location=(0,0,-.14)); fl=bpy.context.object
fm=bpy.data.materials.new('floor'); fm.use_nodes=True; fb=fm.node_tree.nodes['Principled BSDF']; fb.inputs['Base Color'].default_value=(.93,.93,.93,1); fb.inputs['Roughness'].default_value=1; fb.inputs['Specular IOR Level'].default_value=0
fl.data.materials.append(fm)
# world: bright overhead, dark near the horizon, so the slab edges read as dark glass
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; n=w.node_tree; bg=n.nodes['Background']
tc=n.nodes.new('ShaderNodeTexCoord'); sp=n.nodes.new('ShaderNodeSeparateXYZ'); cr=n.nodes.new('ShaderNodeValToRGB')
n.links.new(tc.outputs['Generated'],sp.inputs[0]); n.links.new(sp.outputs['Z'],cr.inputs[0]); n.links.new(cr.outputs[0],bg.inputs[0])
e=cr.color_ramp.elements; e[0].position=.0; e[0].color=(.015,.015,.018,1); e[1].position=.75; e[1].color=(1,1,1,1)
x=e.new(.28); x.color=(.16,.16,.17,1); x=e.new(.40); x.color=(.95,.95,.96,1); bg.inputs[1].default_value=.9
def area(loc,size,en):
    l=bpy.data.lights.new('a','AREA'); l.size=size; l.energy=en; o=bpy.data.objects.new('a',l); o.location=loc; o.rotation_euler=(Vector((0,0,.4))-Vector(loc)).to_track_quat('-Z','Y').to_euler(); sc.collection.objects.link(o)
area((-3,4,6),5,260); area((5,2,5),3,120)
cam=bpy.data.cameras.new('c'); co=bpy.data.objects.new('c',cam); sc.collection.objects.link(co); sc.camera=co; cam.type='ORTHO'
el=math.radians(30.2); d=Vector((-math.cos(el)/2**.5,-math.cos(el)/2**.5,math.sin(el)))
if MODE=='hero': cam.ortho_scale=5.811*max(W,H*1.6)/max(W,H)*1.0; tgt=Vector((0,0,.583+.04))
else: cam.ortho_scale=2.828*336/182*1.0; tgt=Vector((0,0,.72))
co.location=tgt+d*20; co.rotation_euler=(-d).to_track_quat('-Z','Y').to_euler(); cam.clip_end=100
sc.render.filepath=out; bpy.ops.render.render(write_still=True)
