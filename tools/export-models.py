# Blender batch exporter: converts the game's real FBX equipment models to GLB
# for the website's 3D viewer.
#
# Run (Windows/Git Bash):
#   "C:/Program Files/Blender Foundation/Blender 5.3/blender.exe" \
#     --background --factory-startup --python tools/export-models.py
#
# Output: public/models/<name>.glb
import bpy
import mathutils
import os
import sys

UNITY = "C:/Users/akats/ZombieGame/Assets"
OUT_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "public", "models")

P = os.path.join
WP = P(UNITY, "Models/Weapons")
AE = P(UNITY, "AE_Battle Royale_Props")

# Each job: fbx files + per-material texture config.
# tex fields: base (albedo), normal, flip (DX normal Y-flip),
#             ms (Unity MetallicSmoothness: metal=R, smooth=A),
#             mr (glTF-style: rough=G, metal=B),
#             alpha (force transparent glass material), metal/rough constants.
JOBS = [
    {
        "name": "servicepistol",
        "fbx": [P(WP, "Pistol/service_pistol_1k.fbx")],
        "tex": {
            "service_pistol": {
                "base": P(WP, "Pistol/Textures/service_pistol_diff_1k.jpg"),
                "normal": P(WP, "Pistol/Textures/service_pistol_nor_dx_1k.png"),
                "flip": True,
                "metal": 0.7,
                "rough": 0.45,
            },
        },
    },
    {
        "name": "boltactionrifle",
        "fbx": [P(WP, "Rifle/bolt_action_rifle_7_62_1k.fbx")],
        "tex": {
            "bolt_action_rifle_7_62": {
                "base": P(WP, "Rifle/Textures/bolt_action_rifle_7_62_diff_1k.jpg"),
                "metal": 0.6,
                "rough": 0.5,
            },
            "bolt_action_rifle_7_62_accesories": {
                "base": P(WP, "Rifle/Textures/bolt_action_rifle_7_62_accesories_diff_1k.png"),
                "normal": P(WP, "Rifle/Textures/bolt_action_rifle_7_62_accesories_nor_gl_1k.png"),
                "metal": 0.6,
                "rough": 0.45,
            },
            "bolt_action_rifle_7_62_accesories_glass": {"alpha": True},
        },
    },
    {
        "name": "doublebarrel",
        "fbx": [P(UNITY, "Double-barrel gun/Base mesh/base mesh.fbx")],
        "tex": {
            "Mat_double_barreled_gun": {
                "base": P(UNITY, "Double-barrel gun/Texture/T_double_barreled_gun_Albedo.tga"),
                "normal": P(UNITY, "Double-barrel gun/Texture/T_double_barreled_gun_Normal_OpenGL.tga"),
                "mr": P(UNITY, "Double-barrel gun/Texture/T_double_barreled_gun_Metallic+roughnes.tga"),
            },
        },
    },
    {
        "name": "hk416",
        "fbx": [P(UNITY, "Gece Studio/Rifle HK416 - Free/Model/Rifle_HK416.fbx")],
        "tex": {
            "*": {
                "base": P(UNITY, "Gece Studio/Rifle HK416 - Free/Textures/T_Rifle-HK416_BaseColor.png"),
                "normal": P(UNITY, "Gece Studio/Rifle HK416 - Free/Textures/T_Rifle-HK416_NormalMap.png"),
                "ms": P(UNITY, "Gece Studio/Rifle HK416 - Free/Textures/T_Rifle-HK416_MetallicSmoothness.png"),
            },
        },
    },
    {
        "name": "hk416_titanium",
        "fbx": [P(UNITY, "Gece Studio/Rifle HK416 - Free/Model/Rifle_HK416.fbx")],
        "tex": {
            "*": {
                "base": P(UNITY, "Gece Studio/Rifle HK416 - Free/Textures/T_Rifle-HK416_Titanium_BaseColor.png"),
                "normal": P(UNITY, "Gece Studio/Rifle HK416 - Free/Textures/T_Rifle-HK416_NormalMap.png"),
                "ms": P(UNITY, "Gece Studio/Rifle HK416 - Free/Textures/T_Rifle-HK416_MetallicSmoothness.png"),
            },
        },
    },
    {
        "name": "scar",
        "fbx": [P(UNITY, "Scar/Base mesh/Base mesh.fbx")],
        "tex": {
            "Mat_Scar_body": {
                "base": P(UNITY, "Scar/Texture/T_Scar_Body_Albedo.tga"),
                "normal": P(UNITY, "Scar/Texture/T_Scar_Body_Normal.tga"),
                "mr": P(UNITY, "Scar/Texture/T_Scar_Body_Metallic+Rougness.tga"),
            },
            "Mat_Scar_AdditionalParts_body": {
                "base": P(UNITY, "Scar/Texture/T_Scar_AdditionalParts_Albedo.tga"),
                "normal": P(UNITY, "Scar/Texture/T_Scar_AdditionalParts_Normal.tga"),
                "mr": P(UNITY, "Scar/Texture/T_Scar_AdditionalParts_Metallic+Rougness.tga"),
            },
            "Mat_Scar_AdditionalParts_Glass": {"alpha": True},
        },
    },
    {
        "name": "grenade",
        "fbx": [P(UNITY, "RealisticGrenadesPack/M67/Grenade_M67.fbx")],
        "tex": {
            "Grenade5": {
                "base": P(UNITY, "RealisticGrenadesPack/M67/Textures/M67_AlbedoTransparency_2048.png"),
                "normal": P(UNITY, "RealisticGrenadesPack/M67/Textures/M67_Normal_2048.png"),
                "ms": P(UNITY, "RealisticGrenadesPack/M67/Textures/M67_MetallicSmoothness_2048.png"),
            },
        },
    },
    {
        "name": "armorvest",
        "fbx": [P(AE, "Models/AE_Vest_Body.fbx")],
        "tex": {
            "AE_Vest_Body": {
                "base": P(AE, "Textures/AE_Vest_Body/AE_Vest_Body_A.tga"),
                "normal": P(AE, "Textures/AE_Vest_Body/AE_Vest_Body_N.tga"),
                "ms": P(AE, "Textures/AE_Vest_Body/AE_Vest_Body_MS.tga"),
            },
        },
    },
    {
        "name": "helmet",
        "fbx": [P(AE, "Models/AE_Special_Forces_Helmet.fbx")],
        "tex": {
            "AE_Special_Forces_Helmet": {
                "base": P(AE, "Textures/AE_Special_Forces_Helmet/AE_Special_Forces_Helmet_A.tga"),
                "normal": P(AE, "Textures/AE_Special_Forces_Helmet/AE_Special_Forces_Helmet_N.tga"),
                "ms": P(AE, "Textures/AE_Special_Forces_Helmet/AE_Special_Forces_Helmet_MS.tga"),
            },
        },
    },
    {
        "name": "firstaid",
        "fbx": [P(AE, "Models/AE_Medical_Box.fbx")],
        "tex": {
            "AE_Medical_Box": {
                "base": P(AE, "Textures/AE_Medical_Box/AE_Medical_Box_A.tga"),
                "normal": P(AE, "Textures/AE_Medical_Box/AE_Medical_Box_N.tga"),
                "ms": P(AE, "Textures/AE_Medical_Box/AE_Medical_Box_MS.tga"),
            },
        },
    },
    {
        "name": "energydrink",
        "fbx": [
            P(UNITY, "EvSeStudio/3D_Art/Environment/Cans_Vol_01/Aluminum_Can_01/Meshes/SM_Aluminum_Can_01_Closed.fbx"),
            P(UNITY, "EvSeStudio/3D_Art/Environment/Cans_Vol_01/Aluminum_Can_01/Meshes/SM_Aluminum_Can_01_Tab.fbx"),
        ],
        "tex": {
            "M_Aluminum_Can_01": {
                "base": P(UNITY, "EvSeStudio/3D_Art/Environment/Cans_Vol_01/Aluminum_Can_01/Textures/T_Aluminum_Can_01_BaseMap.png"),
                "normal": P(UNITY, "EvSeStudio/3D_Art/Environment/Cans_Vol_01/Aluminum_Can_01/Textures/T_Aluminum_Can_01_Normal.png"),
                "ms": P(UNITY, "EvSeStudio/3D_Art/Environment/Cans_Vol_01/Aluminum_Can_01/Textures/T_Aluminum_Can_01_MetallicSmoothness.png"),
            },
        },
    },
]


def find_bsdf(nt):
    for n in nt.nodes:
        if n.type == "BSDF_PRINCIPLED":
            return n
    return None


def load_tex(nt, path, non_color=False):
    img = bpy.data.images.load(path, check_existing=True)
    if non_color:
        img.colorspace_settings.name = "Non-Color"
    node = nt.nodes.new("ShaderNodeTexImage")
    node.image = img
    return node


def apply_textures(material, cfg):
    material.use_nodes = True
    nt = material.node_tree
    bsdf = find_bsdf(nt)
    if bsdf is None:
        return

    # Strip any image nodes already linked by the FBX importer — they can
    # reference files that don't exist and export broken texture refs.
    for node in list(nt.nodes):
        if node.type == "TEX_IMAGE":
            nt.nodes.remove(node)

    if cfg.get("alpha"):
        bsdf.inputs["Base Color"].default_value = (0.02, 0.03, 0.04, 1.0)
        bsdf.inputs["Metallic"].default_value = 0.1
        bsdf.inputs["Roughness"].default_value = 0.1
        bsdf.inputs["Alpha"].default_value = 0.3
        material.surface_render_method = "DITHERED"
        return

    if cfg.get("base"):
        tex = load_tex(nt, cfg["base"])
        nt.links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])

    if cfg.get("ms") and os.path.exists(cfg["ms"]):
        # Unity MetallicSmoothness: metallic=R, smoothness=A (roughness = 1 - A)
        tex = load_tex(nt, cfg["ms"], non_color=True)
        sep = nt.nodes.new("ShaderNodeSeparateColor")
        nt.links.new(tex.outputs["Color"], sep.inputs["Color"])
        nt.links.new(sep.outputs["Red"], bsdf.inputs["Metallic"])
        inv = nt.nodes.new("ShaderNodeInvert")
        nt.links.new(tex.outputs["Alpha"], inv.inputs["Color"])
        nt.links.new(inv.outputs["Color"], bsdf.inputs["Roughness"])
    elif cfg.get("mr") and os.path.exists(cfg["mr"]):
        # glTF-style metallicRoughness: roughness=G, metallic=B
        tex = load_tex(nt, cfg["mr"], non_color=True)
        sep = nt.nodes.new("ShaderNodeSeparateColor")
        nt.links.new(tex.outputs["Color"], sep.inputs["Color"])
        nt.links.new(sep.outputs["Green"], bsdf.inputs["Roughness"])
        nt.links.new(sep.outputs["Blue"], bsdf.inputs["Metallic"])
    else:
        bsdf.inputs["Metallic"].default_value = cfg.get("metal", 0.35)
        bsdf.inputs["Roughness"].default_value = cfg.get("rough", 0.55)

    if cfg.get("normal") and os.path.exists(cfg["normal"]):
        tex = load_tex(nt, cfg["normal"], non_color=True)
        if cfg.get("flip"):
            # DirectX normal map: flip green channel
            sep = nt.nodes.new("ShaderNodeSeparateColor")
            comb = nt.nodes.new("ShaderNodeCombineColor")
            inv = nt.nodes.new("ShaderNodeInvert")
            nt.links.new(tex.outputs["Color"], sep.inputs["Color"])
            nt.links.new(sep.outputs["Green"], inv.inputs["Color"])
            nt.links.new(sep.outputs["Red"], comb.inputs["Red"])
            nt.links.new(inv.outputs["Color"], comb.inputs["Green"])
            nt.links.new(sep.outputs["Blue"], comb.inputs["Blue"])
            nm = nt.nodes.new("ShaderNodeNormalMap")
            nt.links.new(comb.outputs["Color"], nm.inputs["Color"])
        else:
            nm = nt.nodes.new("ShaderNodeNormalMap")
            nt.links.new(tex.outputs["Color"], nm.inputs["Color"])
        nt.links.new(nm.outputs["Normal"], bsdf.inputs["Normal"])


def import_fbx(path):
    try:
        bpy.ops.wm.fbx_import(filepath=path)
    except AttributeError:
        bpy.ops.import_scene.fbx(filepath=path)


def process_job(job):
    bpy.ops.wm.read_factory_settings(use_empty=True)

    for fbx in job["fbx"]:
        import_fbx(fbx)

    # Drop LOD1+ duplicates when LODs exist
    for obj in list(bpy.data.objects):
        name = obj.name.upper()
        if any(f"_LOD{i}" in name for i in range(1, 6)):
            bpy.data.objects.remove(obj, do_unlink=True)

    meshes = [o for o in bpy.data.objects if o.type == "MESH"]
    if not meshes:
        print(f"!! {job['name']}: no meshes after import")
        return

    # Textures: match material name, fall back to "*" wildcard
    seen = set()
    for obj in meshes:
        for slot in obj.material_slots:
            mat = slot.material
            if mat is None or mat.name in seen:
                continue
            seen.add(mat.name)
            cfg = job["tex"].get(mat.name) or job["tex"].get("*")
            if cfg:
                apply_textures(mat, cfg)

    # Wildcard for material-less meshes (e.g. HK416 imports with no slots)
    if "*" in job["tex"]:
        for obj in meshes:
            if not obj.material_slots:
                m = bpy.data.materials.new(obj.name + "_mat")
                obj.data.materials.append(m)
                apply_textures(m, job["tex"]["*"])

    # Normalize: uniform scale so the biggest dimension = 1.0, centered on origin
    bpy.context.view_layer.update()
    mins = mathutils.Vector((1e9,) * 3)
    maxs = mathutils.Vector((-1e9,) * 3)
    for obj in meshes:
        for corner in obj.bound_box:
            w = obj.matrix_world @ mathutils.Vector(corner)
            mins = mathutils.Vector(map(min, mins, w))
            maxs = mathutils.Vector(map(max, maxs, w))
    size = maxs - mins
    longest = max(size.x, size.y, size.z) or 1.0
    scale = 1.0 / longest
    center = (mins + maxs) / 2

    for obj in bpy.data.objects:
        if obj.parent is None:
            obj.matrix_world = (
                mathutils.Matrix.Translation(-center)
                @ mathutils.Matrix.Diagonal((scale,) * 3 + (1.0,))
                @ obj.matrix_world
            )
    bpy.context.view_layer.update()

    # Downscale packed textures to keep the GLB web-friendly
    for img in bpy.data.images:
        w, h = img.size
        if max(w, h) > 1024:
            s = 1024 / max(w, h)
            img.scale(max(1, round(w * s)), max(1, round(h * s)))

    out = os.path.join(OUT_DIR, job["name"] + ".glb")
    bpy.ops.export_scene.gltf(
        filepath=out,
        export_format="GLB",
        export_apply=True,
        export_animations=False,
        export_skins=False,
        export_image_format="WEBP",
        export_draco_mesh_compression_enable=True,
        export_draco_mesh_compression_level=6,
    )
    print(f"OK {job['name']} -> {out} ({os.path.getsize(out)} bytes)")


os.makedirs(OUT_DIR, exist_ok=True)
for job in JOBS:
    try:
        process_job(job)
    except Exception as e:
        print(f"FAIL {job['name']}: {e}")

print("EXPORT_DONE")
