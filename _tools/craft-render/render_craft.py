#!/usr/bin/env python3
"""Topixity wiki crafting-grid renderer.
- Flat items (vanilla pre-rendered icons + item/generated drug textures) -> fit into slot.
- 3D Blockbench drug models -> orthographic GUI render.
- Compose minecraft.wiki-style 3x3 crafting grid + arrow + result slot.
"""
import json, math, os, sys
from PIL import Image

PACK = "/tmp/drugpack/pack/assets/minecraft"
VAN  = "/tmp/craftbuild/sprites/vanilla"
DRUGTEX = "/tmp/drugpack/pack/assets/minecraft/textures"

# ---------- math ----------
def matmul(A, v):
    return [sum(A[i][j]*v[j] for j in range(3)) for i in range(3)]
def mmul(A, B):
    return [[sum(A[i][k]*B[k][j] for k in range(3)) for j in range(3)] for i in range(3)]
def rotx(a):
    c,s=math.cos(a),math.sin(a); return [[1,0,0],[0,c,-s],[0,s,c]]
def roty(a):
    c,s=math.cos(a),math.sin(a); return [[c,0,s],[0,1,0],[-s,0,c]]
def rotz(a):
    c,s=math.cos(a),math.sin(a); return [[c,-s,0],[s,c,0],[0,0,1]]
def euler_xyz(rx,ry,rz):
    rx,ry,rz=map(math.radians,(rx,ry,rz))
    return mmul(rotz(rz), mmul(roty(ry), rotx(rx)))

# ---------- 3D model render ----------
FACES = {
    # dir: (corners as (x,y,z) in [from..to]), normal
    "north": ([(1,0,0),(0,0,0),(0,1,0),(1,1,0)], (0,0,-1)),   # -Z
    "south": ([(0,0,1),(1,0,1),(1,1,1),(0,1,1)], (0,0,1)),    # +Z
    "west":  ([(0,0,0),(0,0,1),(0,1,1),(0,1,0)], (-1,0,0)),   # -X
    "east":  ([(1,0,1),(1,0,0),(1,1,0),(1,1,1)], (1,0,0)),    # +X
    "up":    ([(0,1,1),(1,1,1),(1,1,0),(0,1,0)], (0,1,0)),    # +Y
    "down":  ([(0,0,0),(1,0,0),(1,0,1),(0,0,1)], (0,-1,0)),   # -Y
}

def load_tex(path):
    return Image.open(path).convert("RGBA")

def find_coeffs(dst, src):
    # perspective coeffs mapping OUTPUT(dst) -> INPUT(src) for Image.transform
    import numpy as np
    A=[]; B=[]
    for (dx,dy),(sx,sy) in zip(dst,src):
        A.append([dx,dy,1,0,0,0,-sx*dx,-sx*dy]); B.append(sx)
        A.append([0,0,0,dx,dy,1,-sy*dx,-sy*dy]); B.append(sy)
    A=np.array(A,dtype=float); B=np.array(B,dtype=float)
    res=np.linalg.solve(A,B)
    return res.tolist()

def render_model(model_name):
    import numpy as np
    mp=f"{PACK}/models/item/drugs/{model_name}.json"
    m=json.load(open(mp))
    texmap={k:v for k,v in m.get("textures",{}).items()}
    def tex_img(ref):
        ref=ref.lstrip("#")
        if ref in texmap: ref=texmap[ref].lstrip("#")
        # ref like item/xxx
        p=f"{PACK}/textures/{ref}.png"
        if not os.path.exists(p):
            return None
        return load_tex(p)
    disp=m.get("display",{}).get("gui",{})
    rot=disp.get("rotation",[0,0,0])
    tr =disp.get("translation",[0,0,0])
    sc =disp.get("scale",[1,1,1])
    R=euler_xyz(*rot)

    K=10  # px per model unit
    CAN=40 # model units canvas
    off=CAN*K/2
    canvas=Image.new("RGBA",(CAN*K,CAN*K),(0,0,0,0))

    def transform_vertex(p):
        c=[p[0]-8,p[1]-8,p[2]-8]
        c=[c[0]*sc[0],c[1]*sc[1],c[2]*sc[2]]
        c=matmul(R,c)
        c=[c[0]+tr[0],c[1]+tr[1],c[2]+tr[2]]
        return c
    L1=(0.30,0.90,0.55); n1=math.sqrt(sum(x*x for x in L1)); L1=[x/n1 for x in L1]
    L2=(-0.35,0.55,-0.45); n2=math.sqrt(sum(x*x for x in L2)); L2=[x/n2 for x in L2]

    faces=[]
    for el in m.get("elements",[]):
        f=el["from"]; t=el["to"]
        erot=el.get("rotation")
        def elpt(corner):
            x=f[0]+(t[0]-f[0])*corner[0]
            y=f[1]+(t[1]-f[1])*corner[1]
            z=f[2]+(t[2]-f[2])*corner[2]
            p=[x,y,z]
            if erot:
                ang=math.radians(erot.get("angle",0)); ax=erot.get("axis","y"); o=erot.get("origin",[8,8,8])
                pp=[p[0]-o[0],p[1]-o[1],p[2]-o[2]]
                Re=rotx(ang) if ax=="x" else roty(ang) if ax=="y" else rotz(ang)
                pp=matmul(Re,pp); p=[pp[0]+o[0],pp[1]+o[1],pp[2]+o[2]]
            return p
        for dname,fd in el.get("faces",{}).items():
            corners,normal=FACES[dname]
            world=[transform_vertex(elpt(c)) for c in corners]
            # normal after element+display rotation: approximate via rotating base normal by R (+erot)
            nn=list(normal)
            if erot:
                ang=math.radians(erot.get("angle",0)); ax=erot.get("axis","y")
                Re=rotx(ang) if ax=="x" else roty(ang) if ax=="y" else rotz(ang)
                nn=matmul(Re,nn)
            nn=matmul(R,nn)
            nl=math.sqrt(sum(x*x for x in nn)) or 1; nn=[x/nl for x in nn]
            tim=tex_img(fd.get("texture","#0"))
            if tim is None:
                continue
            depth=sum(w[2] for w in world)/4.0
            # screen coords
            scr=[(off+w[0]*K, off-w[1]*K) for w in world]
            faces.append((depth,dname,fd,scr,nn,tim))
    faces.sort(key=lambda x:x[0])  # far (small z) first
    for depth,dname,fd,scr,nn,tim in faces:
        uv=fd.get("uv",[0,0,16,16]); trot=fd.get("rotation",0)
        tw,th=tim.size
        u1,v1,u2,v2=uv
        # texture-space pixel rect
        sx1,sy1,sx2,sy2=u1/16*tw, v1/16*th, u2/16*tw, v2/16*th
        flipx = sx1>sx2; flipy=sy1>sy2
        bx1,bx2=sorted((sx1,sx2)); by1,by2=sorted((sy1,sy2))
        if bx2-bx1<0.5 or by2-by1<0.5:
            continue
        face_tex=tim.crop((int(round(bx1)),int(round(by1)),max(int(round(bx2)),int(round(bx1))+1),max(int(round(by2)),int(round(by1))+1)))
        if flipx: face_tex=face_tex.transpose(Image.FLIP_LEFT_RIGHT)
        if flipy: face_tex=face_tex.transpose(Image.FLIP_TOP_BOTTOM)
        if trot: face_tex=face_tex.rotate(-trot,expand=True)
        UP=8
        face_tex=face_tex.resize((max(1,face_tex.width*UP),max(1,face_tex.height*UP)),Image.NEAREST)
        # shading
        br=0.32+0.62*max(0,sum(nn[i]*L1[i] for i in range(3)))+0.22*max(0,sum(nn[i]*L2[i] for i in range(3)))
        br=min(1.15,br)
        if br!=1.0:
            r,g,b,a=face_tex.split()
            r=r.point(lambda v:min(255,int(v*br))); g=g.point(lambda v:min(255,int(v*br))); b=b.point(lambda v:min(255,int(v*br)))
            face_tex=Image.merge("RGBA",(r,g,b,a))
        # warp face_tex rect -> screen quad (order matches corners: bl,br,tr,tl mapping to tex corners)
        # tex corners in face_tex space: (0,0)=TL,(W,0)=TR,(W,H)=BR,(0,H)=BL
        W,H=face_tex.size
        # our corners order per FACES: c0,c1,c2,c3 -> map to tex TL,TR,BR,BL? use uv: (u1,v1)=TL applies to first corner
        src=[(0,0),(W,0),(W,H),(0,H)]
        dst=scr
        try:
            coeffs=find_coeffs(dst,src)
        except Exception:
            continue
        layer=face_tex.transform(canvas.size,Image.PERSPECTIVE,coeffs,Image.NEAREST)
        canvas.alpha_composite(layer)
    # trim
    bbox=canvas.getbbox()
    if bbox: canvas=canvas.crop(bbox)
    return canvas

# ---------- flat items ----------
def load_flat(path):
    im=Image.open(path).convert("RGBA")
    bb=im.getchannel("A").getbbox()
    if bb: im=im.crop(bb)
    return im

# key -> ('flat', path) or ('model', name)
DRUG_FLAT={
 "piperonal":"piperonal","safrole":"safrole","isosafrole":"isosafrole","sodium":"sodium",
 "hydrogen":"hydrogen","phenyl":"phenyl","propanolamine":"propanolamine_acid","lysergicacid":"lysergic_acid",
 "shroom":"shrooms","weed":"weed","tobacco":"tobacco","speed":"speed",
}
DRUG_MODEL={"glue","ecstasy","lsd","heroinliquid","cigarette","joint","syringe","heroin","papes","longpapes"}
MODEL_FILE={"heroinliquid":"heroin_liquid","heroin":"heroin_syringe","longpapes":"long_papes"}

_cache={}
def item_icon(key):
    if key in _cache: return _cache[key].copy()
    k=key
    if k.startswith("%"): k=k.strip("%")
    if k=="AIR" or k is None:
        return None
    if k in DRUG_FLAT:
        img=load_flat(f"{DRUGTEX}/item/{DRUG_FLAT[k]}.png")
    elif k in DRUG_MODEL:
        img=render_model(MODEL_FILE.get(k,k))
    else:
        # vanilla material name lower
        img=load_flat(f"{VAN}/{k.lower()}.png")
    _cache[key]=img
    return img.copy()

# ---------- grid compose ----------
SLOT=76; BORDER=4; GAP=6; ITEMBOX=60; PANEL=(198,198,198,255)
def draw_slot(img, x, y):
    from PIL import ImageDraw
    d=ImageDraw.Draw(img)
    d.rectangle([x,y,x+SLOT-1,y+SLOT-1],fill=(139,139,139,255))
    for i in range(BORDER):
        d.line([(x+i,y+i),(x+SLOT-1-i,y+i)],fill=(55,55,55,255))       # top
        d.line([(x+i,y+i),(x+i,y+SLOT-1-i)],fill=(55,55,55,255))       # left
        d.line([(x+i,y+SLOT-1-i),(x+SLOT-1-i,y+SLOT-1-i)],fill=(255,255,255,255)) # bottom
        d.line([(x+SLOT-1-i,y+i),(x+SLOT-1-i,y+SLOT-1-i)],fill=(255,255,255,255)) # right

def place_item(img, icon, sx, sy):
    if icon is None: return
    w,h=icon.size
    scale=min(ITEMBOX/w, ITEMBOX/h)
    nw,nh=max(1,round(w*scale)),max(1,round(h*scale))
    resample=Image.NEAREST if max(w,h)<=48 else Image.LANCZOS
    ic=icon.resize((nw,nh),resample)
    ox=sx+(SLOT-nw)//2; oy=sy+(SLOT-nh)//2
    img.alpha_composite(ic,(ox,oy))

def render_recipe(slots, result_key, count=1, out="out.png"):
    from PIL import ImageDraw, ImageFont
    grid_w=3*SLOT+2*GAP; grid_h=3*SLOT+2*GAP
    pad=14; arrow_w=76; res_slot=SLOT
    W=pad+grid_w+24+arrow_w+24+res_slot+pad
    H=pad+grid_h+pad
    img=Image.new("RGBA",(W,H),PANEL)
    gx=pad; gy=pad
    for r in range(3):
        for c in range(3):
            x=gx+c*(SLOT+GAP); y=gy+r*(SLOT+GAP)
            draw_slot(img,x,y)
            key=slots[r*3+c]
            if key and key!="AIR":
                place_item(img,item_icon(key),x,y)
    # arrow
    ax=gx+grid_w+24; ay=H//2
    d=ImageDraw.Draw(img)
    acol=(90,90,90,255)
    bar_h=14; bar_len=arrow_w-26
    d.rectangle([ax,ay-bar_h//2,ax+bar_len,ay+bar_h//2],fill=acol)
    d.polygon([(ax+bar_len-2,ay-26),(ax+arrow_w,ay),(ax+bar_len-2,ay+26)],fill=acol)
    # result slot
    rx=ax+arrow_w+24; ry=gy+(grid_h-res_slot)//2
    draw_slot(img,rx,ry)
    place_item(img,item_icon(result_key),rx,ry)
    if count and count>1:
        try: font=ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",30)
        except: font=ImageFont.load_default()
        txt=str(count)
        bb=d.textbbox((0,0),txt,font=font); tw=bb[2]-bb[0]; th=bb[3]-bb[1]
        tx=rx+SLOT-tw-8; ty=ry+SLOT-th-10
        d.text((tx+2,ty+2),txt,font=font,fill=(30,30,30,255))
        d.text((tx,ty),txt,font=font,fill=(255,255,255,255))
    img.save(out)
    return out

if __name__=="__main__":
    # test single model render
    if len(sys.argv)>1 and sys.argv[1]=="model":
        render_model(sys.argv[2]).save(f"/tmp/craftbuild/out/model_{sys.argv[2]}.png")
        print("ok")
