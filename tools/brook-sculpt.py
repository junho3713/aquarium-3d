"""Generate the animated brook models' subdivision surfaces with Blender 4.4.
Run: blender -b -t 4 --factory-startup -P tools/brook-sculpt.py
The app supplies bones, eyes, bills, feet and colour in the animal's local
space. Our longitudinal, vertical and lateral axes are x, y and z.
"""
import base64
import json
import math
import struct
from pathlib import Path

import bpy
from mathutils import Vector
from mathutils.bvhtree import BVHTree

PI = math.pi
sin, cos, exp = math.sin, math.cos, math.exp
export = {}
scene = bpy.context.scene
for obj in list(scene.objects):
    bpy.data.objects.remove(obj, do_unlink=True)


def object_from_rings(name, rings, subdivision=1):
    sides = len(rings[0])
    verts = [v for row in rings for v in row]
    faces = []
    for i in range(len(rings) - 1):
        for j in range(sides):
            a = i * sides + j
            b = i * sides + (j + 1) % sides
            faces.append((a, a + sides, b + sides, b))
    faces.append(tuple(range(sides)))
    faces.append(tuple(reversed(range(len(verts) - sides, len(verts)))))
    data = bpy.data.meshes.new(name)
    data.from_pydata(verts, [], faces)
    data.update()
    obj = bpy.data.objects.new(name, data)
    scene.collection.objects.link(obj)
    if subdivision:
        modifier = obj.modifiers.new("Soft contours", 'SUBSURF')
        modifier.render_levels = modifier.levels = subdivision
    for polygon in data.polygons:
        polygon.use_smooth = True
    return obj


def evaluated(obj):
    graph = bpy.context.evaluated_depsgraph_get()
    mesh = obj.evaluated_get(graph).data
    points = [p.co.copy() for p in mesh.vertices]
    normals = [p.normal.copy() for p in mesh.vertices]
    triangles = [tuple(f.vertices) for f in mesh.loop_triangles]
    return points, normals, triangles


def bvh(models):
    verts, faces = [], []
    for points, _, triangles in models:
        start = len(verts)
        faces.extend([tuple(i + start for i in f) for f in triangles])
        verts.extend(points)
    return BVHTree.FromPolygons(verts, faces, all_triangles=True)


def height(tree, x, y):
    p = tree.ray_cast((x, y, .65), (0, 0, -1), .65)[0]
    return p.z if p else 0.


def visibility(tree, p, normal):
    # Short cosine-weighted rays darken folds without making a lighting
    # direction permanent. The sun and the night preset still move freely.
    x = normal.orthogonal().normalized()
    y = normal.cross(x)
    total = 0.
    for i in range(32):
        radius = math.sqrt((i + .5) / 32.)
        v = normal * math.sqrt(1 - radius ** 2) + radius * (x * cos(i * 2.4) + y * sin(i * 2.4))
        distance = tree.ray_cast(p + .0011 * normal, v, .087)[3]
        if distance is not None:
            total += 1 - distance / .087
    return 1 - .76 * total / 32


def pack(mesh, tree, half=True, crease=None):
    # Keep the native indexed topology. The other side is reflected at
    # runtime. Quantisation is finer than a pixel in the closest portrait.
    pts, normals, tris = mesh
    if half:
        tris = [f for f in tris if sum(pts[i].z for i in f) > 1e-6]
    keep = sorted({i for f in tris for i in f})
    remap = {old: new for new, old in enumerate(keep)}
    out = bytearray(struct.pack('<H', len(keep)))
    for i in keep:
        p = pts[i]
        occlusion = visibility(tree, p, normals[i])
        v = crease[i] if crease else 0
        out.extend(struct.pack('<hhhBb', *(round(c * 50000) for c in p), round(255 * occlusion), round(127*v)))
    for f in tris:
        out.extend(struct.pack('<HHH', *(remap[i] for i in f)))
    return base64.b64encode(out).decode('ascii')


# Sections ascend from the vent to the crown. The front and rear radii
# are independent so the throat can tuck under the projecting cheek.
# y, centre x, nape, breast, half breadth
fisher = [
    (-.227,-.086,.009,.016,.026),(-.203,-.065,.073,.082,.066),
    (-.164,-.061,.104,.139,.101),(-.108,-.044,.139,.164,.125),
    (-.044,-.029,.173,.198,.142),(.061,-.007,.197,.208,.155),
    (.127,.006,.207,.201,.156),(.176,.005,.184,.19,.142),
    (.217,.004,.154,.157,.127),(.243,.013,.139,.126,.119),
    (.259,.033,.151,.108,.126),(.281,.056,.167,.144,.139),
    (.302,.076,.177,.18,.143),(.332,.082,.166,.177,.14),
    (.355,.082,.16,.153,.139),(.387,.083,.143,.137,.13),
    (.414,.08,.127,.105,.11),(.438,.071,.101,.075,.069),
    (.446,.055,.063,.04,.032),(.445,.042,.012,.012,.008)]
dipper = [
    (-.211,.007,.015,.021,.026),(-.204,-.002,.079,.083,.084),
    (-.167,.003,.162,.182,.139),(-.119,.013,.253,.249,.162),
    (-.052,.023,.308,.305,.18),(.014,.028,.337,.345,.187),
    (.092,.027,.323,.353,.18),(.144,.037,.289,.329,.161),
    (.187,.079,.161,.267,.129),(.211,.151,.088,.192,.113),
    (.235,.223,.108,.159,.119),(.25,.258,.108,.145,.115),
    (.267,.282,.108,.131,.113),(.287,.279,.102,.118,.108),
    (.317,.277,.086,.094,.081),(.34,.278,.057,.059,.051),
    (.35,.28,.013,.013,.01)]


def torso(name, rows, eye):
    def point(row, a):
        y, x, rear, front, width = row
        h = -sin(a)
        x += h * (front if h > 0 else rear)
        orbit = ((x-eye[0])/.035)**2 + ((y-eye[1])/.023)**2
        width += .007*exp(-((x-eye[0]+.02)/.054)**2-((y-eye[1]+.038)/.037)**2)
        width -= .012*exp(-orbit)
        return x, y, width * cos(a)
    obj = object_from_rings(name, [[point(row,j*PI/8) for j in range(16)] for row in rows])
    result = evaluated(obj)
    tree = bvh([result])
    patch = [round(50000*height(tree, eye[0]+.009*(i-7), eye[1]+.009*(j-7)))
             for j in range(15) for i in range(15)]
    return result, tree, patch


# Wing coordinates run from the tips of the primaries up the folded
# wrist, and transversely towards the spine. The fisher folds almost
# vertically, the dipper much closer to the horizontal.
def on_wing(fisher, x, y):
    if fisher:
        return .039+.475*x-.88*y, .172+.88*x+.475*y
    return .127+x, .069+.146*x+y


def shoulder(name, tree):
    rows = [(-.436,-.018,.009),(-.345,-.003,.047),(-.259,.007,.078),
            (-.166,.007,.104),(-.085,.012,.107),(-.013,.012,.083),
            (.054,.009,.062),(.078,.005,.026),(.086,.005,.007)]
    rings = []
    for t,w,r in rows:
        ring = []
        for i in range(8):
            x,y = on_wing(name=='fisher', t, w+r*sin(i*PI/4))
            base = height(tree,x,y)
            ring.append((x,y,max(.047,base)-.021+.05*cos(i*PI/4)*min(1,r/.08)))
        rings.append(ring)
    return evaluated(object_from_rings(name + ' mantle', rings))


def feathers(name, body, pad, fisher):
    # Seat each feather in the flesh at its base. Rounded tips overlap
    # in fans; the long outermost vanes run just beyond the folded wing.
    pts, normals, faces, crease = [], [], [], []
    for row, count in enumerate([8, 6, 5, 4]):
        for j in range(count):
            u = j / (count-1)
            y0 = -.042+.105*u
            x0 = [-.129,-.053,.014,.05][row]-.016*u
            xt = [-.47,-.332,-.232,-.127][row]+[.152,.083,.052,.049][row]*u*u
            yt = [-.039,-.068,-.076,-.073][row]+[.127,.173,.181,.163][row]*u
            xt += .009*cos(j*2.31+row)
            yt += .006*sin(4.31*j+.39*row)
            width = [.017,.024,.031,.035][row]
            rings = []
            for t,r in [(0,.055),(.35,.88),(.68,1.),(.9,.867),(.975,.455),(1.,.024)]:
                ring = []
                for k in range(6):
                    c = cos(k*PI/3)
                    across = c*width*r
                    axial = x0+(xt-x0)*t-.19*across
                    lateral = y0+(yt-y0)*t+(.008-.006*row)*sin(PI*t)+across
                    x,y = on_wing(fisher, axial, lateral)
                    base = max(height(body,x,y),height(pad,x,y))
                    edge = (.09-.024*u)*max(.32,1+2.*(axial+.22))
                    z = max(base+.0035,edge)+.0024*row+.0038*r*sin(k*PI/3)
                    z += .088*across-.031*(1-t)**4
                    ring.append((x,y,z))
                    crease.append(c)
                rings.append(ring)
            mesh = evaluated(object_from_rings(f'{name} quill {row}.{j}', rings, 0))
            offset = len(pts)
            faces.extend(tuple(index+offset for index in f) for f in mesh[2])
            pts.extend(mesh[0])
            normals.extend(mesh[1])
    return (pts,normals,faces), crease


for id, profile, eye in [('fisher',fisher,(.162,.342)),('dipper',dipper,(.316,.275))]:
    body, tree, patch = torso(id, profile, eye)
    pad = shoulder(id, tree)
    vanes, uv = feathers(id, tree, bvh([pad]), id=='fisher')
    all_parts = bvh([body,pad,vanes])
    export[id] = dict(shell=pack(body,all_parts),shoulder=pack(pad,all_parts,False),
                      quills=pack(vanes,all_parts,False,uv),eye=patch)

# A continuous brow, cheek, muzzle and vocal sac. The raised eye sockets
# blend into the back at the temples. The mouth line follows the side
# of the exact surface rather than floating on a separate lower jaw.
amphibian = [
    (-.392,.133,.015,.018,.017),(-.339,.149,.104,.126,.076),
    (-.218,.176,.147,.18,.129),(-.04,.198,.174,.201,.169),
    (.085,.219,.14,.214,.173),(.146,.236,.128,.224,.161),
    (.188,.24,.119,.232,.154),(.23,.238,.124,.237,.145),
    (.279,.242,.113,.231,.132),(.325,.243,.097,.208,.108),
    (.38,.249,.076,.173,.082),(.422,.244,.049,.116,.053),
    (.442,.238,.021,.077,.036),(.459,.233,.004,.007,.007)]


def frog_point(row, a):
    x,y,up,width,down = row
    h, w = sin(a), abs(cos(a))
    brow = exp(-((x-.226)/.104)**2)
    y += h*(up if h>=0 else down)
    if h>0:
        y += .157*brow*exp(-((w-.717)/.317)**2)
        width += .078*brow*exp(-((w-.650)/.221)**2)
    if h<0:
        width += .017*exp(-((x-.165)/.168)**2)*h*h
    return x,y,cos(a)*width


frog = evaluated(object_from_rings("Tree frog", [
    [frog_point(row,j*PI/9) for j in range(18)] for row in amphibian]))
frog_bvh = bvh([frog])
lip = []
for j in range(15):
    t = j/14
    x, y = .45-.386*t, .232+.011*sin(3.6*t)-.028*t*t
    lip.append([round(x,5),round(y,5),round(height(frog_bvh,x,y),5)])
export['frog'] = dict(shell=pack(frog,frog_bvh,False),lip=lip)

output = Path(__file__).resolve().parents[1] / 'src' / 'brook-forms.js'
with output.open('w', encoding='utf8', newline='\n') as js:
    js.write('// Blender mesh data. Regenerate with tools/brook-sculpt.py.\n')
    for key, value in export.items():
        js.write('export const '+key+'='+json.dumps(value, separators=(',',':'))+'\n')
print("Saved brook forms", output.stat().st_size, "bytes")
