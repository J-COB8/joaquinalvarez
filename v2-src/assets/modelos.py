# blender -b --python modelos.py -- <berri_pouch.glb> <salida>
import bpy,sys
src,out=sys.argv[sys.argv.index('--')+1:]
def exp(f): bpy.ops.export_scene.gltf(filepath=f,export_format='GLB',export_apply=True,export_image_format='WEBP',export_image_quality=82)
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=src)
for o in list(bpy.data.objects):
    if o.type=='MESH':
        m=o.modifiers.new('d','DECIMATE'); m.ratio=.2
for i in bpy.data.images:
    if i.size[0]>800: i.scale(742,1024)
exp(out+'/berri.glb')
bpy.ops.wm.read_factory_settings(use_empty=True)
font=bpy.data.fonts.load('/System/Library/Fonts/Supplemental/Arial Black.ttf')
x=0
for k,ch in enumerate('ACUÑA'):
    c=bpy.data.curves.new(f'L{k}','FONT'); c.body=ch; c.font=font; c.extrude=.11; c.bevel_depth=.012; c.bevel_resolution=1; c.resolution_u=5
    o=bpy.data.objects.new(f'L{k}',c); bpy.context.collection.objects.link(o); bpy.context.view_layer.update()
    o.location.x=x; x+=o.dimensions.x+.05; o.rotation_euler.x=1.5708
bpy.ops.object.select_all(action='SELECT'); bpy.context.view_layer.objects.active=bpy.data.objects['L0']
bpy.ops.object.convert(target='MESH'); bpy.ops.object.join()
bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
bpy.ops.object.origin_set(type='ORIGIN_GEOMETRY',center='BOUNDS'); o=bpy.context.object; o.location=(0,0,o.dimensions.z/2)
exp(out+'/acuna.glb')
