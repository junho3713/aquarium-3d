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


# The shoulder drops into the hollow behind the ear, then the mandible
# turns back under the cheek. More control loops around orbit and chin.
fisher = [
    (-.377, -.059, .012, .014, .009), (-.307, -.052, .055, .069, .059),
    (-.21, -.032, .108, .109, .101), (-.12, -.024, .148, .137, .133),
    (-.032, -.011, .159, .151, .158), (.041, .033, .154, .156, .194),
    (.091, .069, .176, .146, .191), (.129, .093, .207, .146, .184),
    (.17, .122, .193, .145, .174), (.213, .151, .156, .137, .136),
    (.251, .158, .116, .105, .097), (.278, .162, .079, .071, .064),
    (.301, .163, .043, .051, .041), (.312, .163, .021, .035, .022),
    (.325, .161, .004, .008, .004)]
dipper = [
    (-.386, -.004, .009, .013, .008), (-.303, -.002, .082, .086, .074),
    (-.217, -.013, .131, .131, .118), (-.155, -.016, .157, .147, .133),
    (-.067, -.015, .173, .172, .157), (.018, .002, .166, .179, .173),
    (.079, .026, .164, .165, .189), (.123, .052, .192, .153, .199),
    (.177, .094, .191, .148, .188), (.213, .123, .165, .142, .151),
    (.259, .157, .117, .111, .108), (.294, .162, .076, .084, .068),
    (.317, .16, .044, .052, .043), (.334, .155, .022, .032, .017),
    (.342, .154, .005, .008, .004)]


def torso(name, rows, eye):
    def point(row, a):
        x, y, up, width, down = row
        h = sin(a)
        y += h * (up if h > 0 else down)
        orbit = ((x-eye[0])/.044)**2 + ((y-eye[1])/.029)**2
        # Hollow under the eyebrow, full malar plume, forward breast.
        width += .011*exp(-((x-.197)/.071)**2-((y-.129)/.038)**2) - .017*exp(-orbit)
        x -= .044*max(0,h)**3*exp(-((x-.108)/.065)**2)
        x += .031*max(0,-h)**2*exp(-((x-.147)/.076)**2)
        return x, y, width * cos(a)
    obj = object_from_rings(name, [[point(row,j*PI/8) for j in range(16)] for row in rows])
    result = evaluated(obj)
    tree = bvh([result])
    # A small patch of depth samples for fitting the movable eyelids.
    patch = [round(50000*height(tree, eye[0]+.009*(i-7), eye[1]+.009*(j-7)))
             for j in range(15) for i in range(15)]
    return result, tree, patch


def shoulder(name, tree):
    # An oval, cambered mantle cups the ribcage and supports the coverts.
    rows = [(-.329,-.047,.009),(-.267,-.025,.061),(-.196,-.009,.094),
            (-.129,.002,.107),(-.045,.019,.112),(.023,.032,.091),
            (.077,.041,.064),(.109,.045,.026),(.113,.048,.008)]
    rings = []
    for x,y,r in rows:
        base = height(tree,x,y)
        rings.append([(x,y+r*sin(i*PI/4),base-.017+.055*cos(i*PI/4)*min(1,r/.08))
                      for i in range(8)])
    return evaluated(object_from_rings(name + ' mantle', rings))


def feathers(name, body, pad, fisher):
    # Slender primaries, broader secondaries and two staggered rows of
    # coverts. Project each vane onto the mantle and fold the inner edge.
    pts, normals, faces, crease = [], [], [], []
    for row, count in enumerate([9, 7, 6, 4]):
        for j in range(count):
            u = j / (count-1)
            y0 = -.003 + .096*u
            x0 = [.037,.052,.073,.093][row] - .018*u
            xt = [-.399,-.292,-.209,-.119][row] + [.142,.095,.072,.063][row]*u*u
            yt = [-.092,-.071,-.064,-.049][row]+.157*u
            yt += (.004 if fisher else .044)*(1-u)*(1-.25*row)
            xt += .011*cos(j*3.2+row)
            yt += .006*sin(5.68*j+.39*row)
            width = [.019,.024,.027,.029][row]
            rings = []
            for t,r in [(0,.07),(.19,.61),(.45,.91),(.72,1.),(.89,.824),(.973,.449),(1.,.035)]:
                ring = []
                for k in range(6):
                    c = cos(k*PI/3)
                    across = c*width*r
                    x = x0+(xt-x0)*t-.38*across
                    y = y0+(yt-y0)*t-.018*sin(PI*t)+across
                    turn = max(.15, min(1., 1.14+2.3*(x+.15)))
                    z = max(height(body,x,y),height(pad,x,y),(.112-.026*u)*turn)
                    z += .0036*row+.0048*r*sin(k*PI/3)+.089*across-.032*(1-t)**5
                    ring.append((x,y,z))
                    crease.append(c)
                rings.append(ring)
            mesh = evaluated(object_from_rings(f'{name} quill {row}.{j}', rings, 0))
            offset = len(pts)
            faces.extend(tuple(index+offset for index in f) for f in mesh[2])
            pts.extend(mesh[0])
            normals.extend(mesh[1])
    return (pts,normals,faces), crease


for id, profile, eye in [('fisher',fisher,(.217,.191)),('dipper',dipper,(.241,.182))]:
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
