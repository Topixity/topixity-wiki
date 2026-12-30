#!/usr/bin/env python3
import sys, os
sys.path.insert(0,"/tmp")
from render_craft import render_recipe
A="AIR"
OUT="/tmp/craftbuild/out/craft"
os.makedirs(OUT,exist_ok=True)

# name -> (slots a..i, result_key, count)
R = {
 # --- prekurzorok ---
 "piperonal":   (["DIAMOND","SUGAR",A, "DIAMOND","SUGAR",A, "DIAMOND",A,A], "piperonal",1),
 "safrole":     (["EMERALD","SWEET_BERRIES",A, "EMERALD","SWEET_BERRIES",A, "SWEET_BERRIES",A,A], "safrole",1),
 "isosafrole":  ([A,A,A, A,A,A, "isosafrole_in","isosafrole_in","isosafrole_in"], "isosafrole",1),
 "sodium":      (["SUGAR_CANE",A,"SUGAR_CANE", A,"DANDELION",A, "SUGAR_CANE",A,"SUGAR_CANE"], "sodium",1),
 "hydrogen":    ([A,A,A, A,"WATER_BUCKET",A, A,"TORCH",A], "hydrogen",1),
 "phenyl":      (["SUGAR_CANE",A,"SUGAR_CANE", A,"ROSE_BUSH",A, "SUGAR_CANE",A,"SUGAR_CANE"], "phenyl",1),
 "propanolamine":(["hydrogen","hydrogen","sodium", A,"hydrogen",A, A,A,A], "propanolamine",1),
 "lysergicacid":(["sodium","hydrogen","sodium", "hydrogen","sodium","hydrogen", "sodium","hydrogen","sodium"], "lysergicacid",1),
 # --- segéd-itemek ---
 "papes":       ([A,A,A, A,A,A, "PAPER","PAPER","PAPER"], "papes",1),
 "longpapes":   ([A,A,A, A,A,A, "papes","glue","papes"], "longpapes",1),
 "glue":        ([A,A,A, "GLASS","SLIME_BALL","GLASS", A,"GLASS",A], "glue",1),
 "syringe":     ([A,"GLASS",A, "GLASS",A,"GLASS", A,"GLASS",A], "syringe",1),
 # --- kész drogok ---
 "ecstasy":     (["isosafrole","piperonal","safrole", "piperonal","piperonal","safrole", "isosafrole","isosafrole","safrole"], "ecstasy",1),
 "speed":       (["hydrogen",A,"phenyl", A,"sodium",A, "phenyl",A,"hydrogen"], "speed",1),
 "lsd":         (["propanolamine",A,"lysergicacid", A,"sodium",A, "lysergicacid",A,"propanolamine"], "lsd",1),
 "heroin_liquid":([A,"shroom",A, A,"DRAGON_EGG",A, A,"ZOMBIE_HEAD",A], "heroinliquid",1),
 "heroin":      ([A,A,A, A,A,"syringe", A,"heroinliquid",A], "heroin",1),
 "cigarette":   (["papes","papes","papes", "papes","tobacco","papes", "papes","papes","papes"], "cigarette",1),
 "joint":       (["longpapes","longpapes","longpapes", "longpapes","weed","longpapes", "longpapes","longpapes","longpapes"], "joint",1),
 # --- craftok.md ---
 "elytra":      (["PHANTOM_MEMBRANE","DIAMOND_BLOCK","PHANTOM_MEMBRANE", "NETHERITE_INGOT","DIAMOND_BLOCK","NETHERITE_INGOT", A,A,A], "ELYTRA",1),
}
# isosafrole input is %safrole% (drug flat); alias
import render_craft as RC
_ORIG=RC.item_icon
def resolve(key):
    if key=="isosafrole_in": key="safrole"
    return _ORIG(key)
RC.item_icon=resolve

ok=[]
for name,(slots,res,cnt) in R.items():
    render_recipe(slots,res,cnt,f"{OUT}/{name}.png")
    ok.append(name)
print("rendered",len(ok),"->",OUT)
print(", ".join(ok))
