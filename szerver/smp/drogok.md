{% import "/_lib/tx.md" as tx %}

# Drogok (Drugs rendszer)

{{ tx.pills([
  ["brand", "SMP"],
  ["aqua",  "Craft-rendszer"]
]) }}

<style>
.mc-recipe-wrap{text-align:center;margin:24px 0;}
.mcui{display:inline-block;position:relative;background-color:#C6C6C6;border:3px solid;border-color:#DBDBDB #5B5B5B #5B5B5B #DBDBDB;padding:9px;text-align:left;white-space:nowrap;vertical-align:bottom;line-height:1;}
.mcui,.mcui *{box-sizing:content-box;}
.mcui-input,.mcui-arrow,.mcui-output{display:inline-block;vertical-align:top;}
.mcui-row{display:block;}
.mcui-arrow{background:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAbCAQAAAC3zkURAAAARklEQVR42mMgBnT/7/6PS46JgR6g+z8EDqQLEHAgXYCAA+kCTFcwUcF08uFAGoCAAxsGA5sORnJeGFZl4jF2MEV5vTDQAAAKkhkRG3YgPAAAAABJRU5ErkJggg==) no-repeat center;background-size:contain;image-rendering:pixelated;width:48px;height:40px;margin:60px 10px 0;}
.mcui-output{margin-top:42px;}
.invslot{position:relative;display:inline-block;background:#8B8B8B;border:3px solid;border-color:#373737 #FFF #FFF #373737;width:48px;height:48px;vertical-align:bottom;}
.invslot::before,.invslot::after{content:"";position:absolute;background-color:#8B8B8B;height:3px;width:3px;pointer-events:none;}
.invslot::before{bottom:-3px;left:-3px;}
.invslot::after{top:-3px;right:-3px;}
.invslot-large{padding:10px;}
.invslot-item{position:relative;display:block;margin:-3px;padding:3px;width:48px;height:48px;}
.invslot-item[title]{cursor:help;}
.invslot-item img{image-rendering:pixelated;width:48px!important;height:48px!important;max-width:none!important;display:block;margin:0!important;box-shadow:none!important;border:0!important;border-radius:0!important;background:none!important;vertical-align:top;}
.mc-plants{display:flex;justify-content:center;gap:28px;flex-wrap:wrap;margin:22px 0;}
.mc-plant{display:inline-flex;flex-direction:column;align-items:center;gap:7px;font-size:14px;}
.mc-plant-row{display:inline-flex;align-items:center;gap:8px;}
.mc-plant-arrow{color:#7a7a7a;font-weight:bold;font-size:22px;}
.mc-plant-lbl{font-weight:600;}
</style>

<p class="tx-lead">A Topixity SMP-n egy teljes <strong>drog-rendszer</strong> működik: hétköznapi itemekből <strong>prekurzorokat</strong> (köztes vegyszereket) kell készíteni, azokból pedig lépésről lépésre a <strong>kész drogokat</strong>, amelyek időleges <strong>potion-hatásokat</strong> adnak.</p>

Vannak **termeszthető** növények (fű, dohány, kokain) is.

{{ tx.note("info", "Figyelem",
   "Ez egy játékon belüli, fiktív mechanika — a plugin funkciói. A crafthoz mindenkinek van joga.") }}

## Hogyan működik?

1. **Prekurzorok:** gyémántból, smaragdból, cukornádból stb. elkészíted a köztes vegyszereket.
2. **Kész drog:** a prekurzorokból összerakod a végterméket (ecstasy, speed, LSD, heroin, cigi, joint…).
3. **Használat:** a kész drogra jobb-klikk → időleges hatások. A **joint** és a **cigaretta** meggyújtásához **Zippo** kell nálad.
4. **Termesztés:** fű/dohány/kokain magot ültetsz, majd learatod.

{{ tx.note("figyelem", "Túladagolás",
   "Minden használatnál van esély, hogy belehalsz: a legtöbb drognál <strong>10%</strong>, a heroinnál <strong>25%</strong>.") }}

A craftolóasztalon a receptek **3×3-as** elrendezésűek. Az alábbi rácsok a pontos slot-elrendezést mutatják (üres mező = nincs oda alapanyag), a nyíl után az eredmény.

## 1. Prekurzorok (köztes vegyszerek)

### Piperonal
<div class="mc-recipe-wrap"><span class="mcui mcui-Crafting_Table">
  <span class="mcui-input">
    <span class="mcui-row"><span class="invslot"><span class="invslot-item invslot-item-image" title="Gyemant"><img src="assets/items/diamond.png?v=4" alt="Gyemant"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Cukor"><img src="assets/items/sugar.png?v=4" alt="Cukor"></span></span><span class="invslot"></span></span>
    <span class="mcui-row"><span class="invslot"><span class="invslot-item invslot-item-image" title="Gyemant"><img src="assets/items/diamond.png?v=4" alt="Gyemant"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Cukor"><img src="assets/items/sugar.png?v=4" alt="Cukor"></span></span><span class="invslot"></span></span>
    <span class="mcui-row"><span class="invslot"><span class="invslot-item invslot-item-image" title="Gyemant"><img src="assets/items/diamond.png?v=4" alt="Gyemant"></span></span><span class="invslot"></span><span class="invslot"></span></span>
  </span><span class="mcui-arrow"></span>
  <span class="mcui-output"><span class="invslot invslot-large"><span class="invslot-item invslot-item-image" title="Piperonal"><img src="assets/items/piperonal.png?v=4" alt="Piperonal"></span></span></span>
</span></div>

### Safrole
<div class="mc-recipe-wrap"><span class="mcui mcui-Crafting_Table">
  <span class="mcui-input">
    <span class="mcui-row"><span class="invslot"><span class="invslot-item invslot-item-image" title="Smaragd"><img src="assets/items/emerald.png?v=4" alt="Smaragd"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Edes bogyo"><img src="assets/items/sweetberries.png?v=4" alt="Edes bogyo"></span></span><span class="invslot"></span></span>
    <span class="mcui-row"><span class="invslot"><span class="invslot-item invslot-item-image" title="Smaragd"><img src="assets/items/emerald.png?v=4" alt="Smaragd"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Edes bogyo"><img src="assets/items/sweetberries.png?v=4" alt="Edes bogyo"></span></span><span class="invslot"></span></span>
    <span class="mcui-row"><span class="invslot"><span class="invslot-item invslot-item-image" title="Edes bogyo"><img src="assets/items/sweetberries.png?v=4" alt="Edes bogyo"></span></span><span class="invslot"></span><span class="invslot"></span></span>
  </span><span class="mcui-arrow"></span>
  <span class="mcui-output"><span class="invslot invslot-large"><span class="invslot-item invslot-item-image" title="Szafrol"><img src="assets/items/safrole.png?v=4" alt="Szafrol"></span></span></span>
</span></div>

### Isosafrole
<div class="mc-recipe-wrap"><span class="mcui mcui-Crafting_Table">
  <span class="mcui-input">
    <span class="mcui-row"><span class="invslot"></span><span class="invslot"></span><span class="invslot"></span></span>
    <span class="mcui-row"><span class="invslot"></span><span class="invslot"></span><span class="invslot"></span></span>
    <span class="mcui-row"><span class="invslot"><span class="invslot-item invslot-item-image" title="Szafrol"><img src="assets/items/safrole.png?v=4" alt="Szafrol"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Szafrol"><img src="assets/items/safrole.png?v=4" alt="Szafrol"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Szafrol"><img src="assets/items/safrole.png?v=4" alt="Szafrol"></span></span></span>
  </span><span class="mcui-arrow"></span>
  <span class="mcui-output"><span class="invslot invslot-large"><span class="invslot-item invslot-item-image" title="Izoszafrol"><img src="assets/items/isosafrole.png?v=4" alt="Izoszafrol"></span></span></span>
</span></div>

### Nátrium (sodium)
<div class="mc-recipe-wrap"><span class="mcui mcui-Crafting_Table">
  <span class="mcui-input">
    <span class="mcui-row"><span class="invslot"><span class="invslot-item invslot-item-image" title="Cukornad"><img src="assets/items/sugarcane.png?v=4" alt="Cukornad"></span></span><span class="invslot"></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Cukornad"><img src="assets/items/sugarcane.png?v=4" alt="Cukornad"></span></span></span>
    <span class="mcui-row"><span class="invslot"></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Pitypang"><img src="assets/items/dandelion.png?v=4" alt="Pitypang"></span></span><span class="invslot"></span></span>
    <span class="mcui-row"><span class="invslot"><span class="invslot-item invslot-item-image" title="Cukornad"><img src="assets/items/sugarcane.png?v=4" alt="Cukornad"></span></span><span class="invslot"></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Cukornad"><img src="assets/items/sugarcane.png?v=4" alt="Cukornad"></span></span></span>
  </span><span class="mcui-arrow"></span>
  <span class="mcui-output"><span class="invslot invslot-large"><span class="invslot-item invslot-item-image" title="Natrium"><img src="assets/items/sodium.png?v=4" alt="Natrium"></span></span></span>
</span></div>

### Hidrogén (hydrogen)
<div class="mc-recipe-wrap"><span class="mcui mcui-Crafting_Table">
  <span class="mcui-input">
    <span class="mcui-row"><span class="invslot"></span><span class="invslot"></span><span class="invslot"></span></span>
    <span class="mcui-row"><span class="invslot"></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Vizesvodor"><img src="assets/items/waterbucket.png?v=4" alt="Vizesvodor"></span></span><span class="invslot"></span></span>
    <span class="mcui-row"><span class="invslot"></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Faklya"><img src="assets/items/torch.png?v=4" alt="Faklya"></span></span><span class="invslot"></span></span>
  </span><span class="mcui-arrow"></span>
  <span class="mcui-output"><span class="invslot invslot-large"><span class="invslot-item invslot-item-image" title="Hidrogen"><img src="assets/items/hydrogen.png?v=4" alt="Hidrogen"></span></span></span>
</span></div>

### Phenyl
<div class="mc-recipe-wrap"><span class="mcui mcui-Crafting_Table">
  <span class="mcui-input">
    <span class="mcui-row"><span class="invslot"><span class="invslot-item invslot-item-image" title="Cukornad"><img src="assets/items/sugarcane.png?v=4" alt="Cukornad"></span></span><span class="invslot"></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Cukornad"><img src="assets/items/sugarcane.png?v=4" alt="Cukornad"></span></span></span>
    <span class="mcui-row"><span class="invslot"></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Rozsabokor"><img src="assets/items/rosebush.png?v=4" alt="Rozsabokor"></span></span><span class="invslot"></span></span>
    <span class="mcui-row"><span class="invslot"><span class="invslot-item invslot-item-image" title="Cukornad"><img src="assets/items/sugarcane.png?v=4" alt="Cukornad"></span></span><span class="invslot"></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Cukornad"><img src="assets/items/sugarcane.png?v=4" alt="Cukornad"></span></span></span>
  </span><span class="mcui-arrow"></span>
  <span class="mcui-output"><span class="invslot invslot-large"><span class="invslot-item invslot-item-image" title="Fenil"><img src="assets/items/phenyl.png?v=4" alt="Fenil"></span></span></span>
</span></div>

### Propanolamin
<div class="mc-recipe-wrap"><span class="mcui mcui-Crafting_Table">
  <span class="mcui-input">
    <span class="mcui-row"><span class="invslot"><span class="invslot-item invslot-item-image" title="Hidrogen"><img src="assets/items/hydrogen.png?v=4" alt="Hidrogen"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Hidrogen"><img src="assets/items/hydrogen.png?v=4" alt="Hidrogen"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Natrium"><img src="assets/items/sodium.png?v=4" alt="Natrium"></span></span></span>
    <span class="mcui-row"><span class="invslot"></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Hidrogen"><img src="assets/items/hydrogen.png?v=4" alt="Hidrogen"></span></span><span class="invslot"></span></span>
    <span class="mcui-row"><span class="invslot"></span><span class="invslot"></span><span class="invslot"></span></span>
  </span><span class="mcui-arrow"></span>
  <span class="mcui-output"><span class="invslot invslot-large"><span class="invslot-item invslot-item-image" title="Propanolamin"><img src="assets/items/propanolamine.png?v=4" alt="Propanolamin"></span></span></span>
</span></div>

### Lizergsav (lysergicacid)
<div class="mc-recipe-wrap"><span class="mcui mcui-Crafting_Table">
  <span class="mcui-input">
    <span class="mcui-row"><span class="invslot"><span class="invslot-item invslot-item-image" title="Natrium"><img src="assets/items/sodium.png?v=4" alt="Natrium"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Hidrogen"><img src="assets/items/hydrogen.png?v=4" alt="Hidrogen"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Natrium"><img src="assets/items/sodium.png?v=4" alt="Natrium"></span></span></span>
    <span class="mcui-row"><span class="invslot"><span class="invslot-item invslot-item-image" title="Hidrogen"><img src="assets/items/hydrogen.png?v=4" alt="Hidrogen"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Natrium"><img src="assets/items/sodium.png?v=4" alt="Natrium"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Hidrogen"><img src="assets/items/hydrogen.png?v=4" alt="Hidrogen"></span></span></span>
    <span class="mcui-row"><span class="invslot"><span class="invslot-item invslot-item-image" title="Natrium"><img src="assets/items/sodium.png?v=4" alt="Natrium"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Hidrogen"><img src="assets/items/hydrogen.png?v=4" alt="Hidrogen"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Natrium"><img src="assets/items/sodium.png?v=4" alt="Natrium"></span></span></span>
  </span><span class="mcui-arrow"></span>
  <span class="mcui-output"><span class="invslot invslot-large"><span class="invslot-item invslot-item-image" title="Lizergsav"><img src="assets/items/lysergicacid.png?v=4" alt="Lizergsav"></span></span></span>
</span></div>

## Segéd-itemek

### Papír (papes)
<div class="mc-recipe-wrap"><span class="mcui mcui-Crafting_Table">
  <span class="mcui-input">
    <span class="mcui-row"><span class="invslot"></span><span class="invslot"></span><span class="invslot"></span></span>
    <span class="mcui-row"><span class="invslot"></span><span class="invslot"></span><span class="invslot"></span></span>
    <span class="mcui-row"><span class="invslot"><span class="invslot-item invslot-item-image" title="Papir"><img src="assets/items/paper.png?v=4" alt="Papir"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Papir"><img src="assets/items/paper.png?v=4" alt="Papir"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Papir"><img src="assets/items/paper.png?v=4" alt="Papir"></span></span></span>
  </span><span class="mcui-arrow"></span>
  <span class="mcui-output"><span class="invslot invslot-large"><span class="invslot-item invslot-item-image" title="Papir"><img src="assets/items/papes.png?v=4" alt="Papir"></span></span></span>
</span></div>

### Hosszú papír (longpape)
<div class="mc-recipe-wrap"><span class="mcui mcui-Crafting_Table">
  <span class="mcui-input">
    <span class="mcui-row"><span class="invslot"></span><span class="invslot"></span><span class="invslot"></span></span>
    <span class="mcui-row"><span class="invslot"></span><span class="invslot"></span><span class="invslot"></span></span>
    <span class="mcui-row"><span class="invslot"><span class="invslot-item invslot-item-image" title="Papir"><img src="assets/items/papes.png?v=4" alt="Papir"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Ragaszto"><img src="assets/items/glue.png?v=4" alt="Ragaszto"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Papir"><img src="assets/items/papes.png?v=4" alt="Papir"></span></span></span>
  </span><span class="mcui-arrow"></span>
  <span class="mcui-output"><span class="invslot invslot-large"><span class="invslot-item invslot-item-image" title="Hosszu papir"><img src="assets/items/longpapes.png?v=4" alt="Hosszu papir"></span></span></span>
</span></div>

### Ragasztó (glue)
<div class="mc-recipe-wrap"><span class="mcui mcui-Crafting_Table">
  <span class="mcui-input">
    <span class="mcui-row"><span class="invslot"></span><span class="invslot"></span><span class="invslot"></span></span>
    <span class="mcui-row"><span class="invslot"><span class="invslot-item invslot-item-image" title="Uveg"><img src="assets/items/glass.png?v=4" alt="Uveg"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Nyalkagolyo"><img src="assets/items/slimeball.png?v=4" alt="Nyalkagolyo"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Uveg"><img src="assets/items/glass.png?v=4" alt="Uveg"></span></span></span>
    <span class="mcui-row"><span class="invslot"></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Uveg"><img src="assets/items/glass.png?v=4" alt="Uveg"></span></span><span class="invslot"></span></span>
  </span><span class="mcui-arrow"></span>
  <span class="mcui-output"><span class="invslot invslot-large"><span class="invslot-item invslot-item-image" title="Ragaszto"><img src="assets/items/glue.png?v=4" alt="Ragaszto"></span></span></span>
</span></div>

### Zippo (öngyújtó)

A joint és a cigaretta meggyújtásához kell.

<div class="mc-recipe-wrap"><span class="mcui mcui-Crafting_Table">
  <span class="mcui-input">
    <span class="mcui-row"><span class="invslot"><span class="invslot-item invslot-item-image" title="Vasblokk"><img src="assets/items/ironblock.png?v=4" alt="Vasblokk"></span></span><span class="invslot"></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Vasblokk"><img src="assets/items/ironblock.png?v=4" alt="Vasblokk"></span></span></span>
    <span class="mcui-row"><span class="invslot"><span class="invslot-item invslot-item-image" title="Vasblokk"><img src="assets/items/ironblock.png?v=4" alt="Vasblokk"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Kovako"><img src="assets/items/flint.png?v=4" alt="Kovako"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Vasblokk"><img src="assets/items/ironblock.png?v=4" alt="Vasblokk"></span></span></span>
    <span class="mcui-row"><span class="invslot"><span class="invslot-item invslot-item-image" title="Vasblokk"><img src="assets/items/ironblock.png?v=4" alt="Vasblokk"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Vasblokk"><img src="assets/items/ironblock.png?v=4" alt="Vasblokk"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Vasblokk"><img src="assets/items/ironblock.png?v=4" alt="Vasblokk"></span></span></span>
  </span><span class="mcui-arrow"></span>
  <span class="mcui-output"><span class="invslot invslot-large"><span class="invslot-item invslot-item-image" title="Zippo"><img src="assets/items/zippo.png?v=4" alt="Zippo"></span></span></span>
</span></div>

### Drogteszt

Ezzel kiderül, használt-e valaki drogot. Egy drog **10 percig** mutatható ki.

<div class="mc-recipe-wrap"><span class="mcui mcui-Crafting_Table">
  <span class="mcui-input">
    <span class="mcui-row"><span class="invslot"><span class="invslot-item invslot-item-image" title="Feher terrakotta"><img src="assets/items/whiteterracotta.png?v=4" alt="Feher terrakotta"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Feher terrakotta"><img src="assets/items/whiteterracotta.png?v=4" alt="Feher terrakotta"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Feher terrakotta"><img src="assets/items/whiteterracotta.png?v=4" alt="Feher terrakotta"></span></span></span>
    <span class="mcui-row"><span class="invslot"><span class="invslot-item invslot-item-image" title="Feher terrakotta"><img src="assets/items/whiteterracotta.png?v=4" alt="Feher terrakotta"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Uveg"><img src="assets/items/glass.png?v=4" alt="Uveg"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Feher terrakotta"><img src="assets/items/whiteterracotta.png?v=4" alt="Feher terrakotta"></span></span></span>
    <span class="mcui-row"><span class="invslot"><span class="invslot-item invslot-item-image" title="Feher terrakotta"><img src="assets/items/whiteterracotta.png?v=4" alt="Feher terrakotta"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Feher terrakotta"><img src="assets/items/whiteterracotta.png?v=4" alt="Feher terrakotta"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Feher terrakotta"><img src="assets/items/whiteterracotta.png?v=4" alt="Feher terrakotta"></span></span></span>
  </span><span class="mcui-arrow"></span>
  <span class="mcui-output"><span class="invslot invslot-large"><span class="invslot-item invslot-item-image" title="Drogteszt"><img src="assets/items/drugtest.png?v=4" alt="Drogteszt"></span></span></span>
</span></div>

### Fecskendő (syringe)
<div class="mc-recipe-wrap"><span class="mcui mcui-Crafting_Table">
  <span class="mcui-input">
    <span class="mcui-row"><span class="invslot"></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Uveg"><img src="assets/items/glass.png?v=4" alt="Uveg"></span></span><span class="invslot"></span></span>
    <span class="mcui-row"><span class="invslot"><span class="invslot-item invslot-item-image" title="Uveg"><img src="assets/items/glass.png?v=4" alt="Uveg"></span></span><span class="invslot"></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Uveg"><img src="assets/items/glass.png?v=4" alt="Uveg"></span></span></span>
    <span class="mcui-row"><span class="invslot"></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Uveg"><img src="assets/items/glass.png?v=4" alt="Uveg"></span></span><span class="invslot"></span></span>
  </span><span class="mcui-arrow"></span>
  <span class="mcui-output"><span class="invslot invslot-large"><span class="invslot-item invslot-item-image" title="Fecskendo"><img src="assets/items/syringe.png?v=4" alt="Fecskendo"></span></span></span>
</span></div>

## 2. Kész drogok

### Ecstasy (XTC)
<div class="mc-recipe-wrap"><span class="mcui mcui-Crafting_Table">
  <span class="mcui-input">
    <span class="mcui-row"><span class="invslot"><span class="invslot-item invslot-item-image" title="Izoszafrol"><img src="assets/items/isosafrole.png?v=4" alt="Izoszafrol"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Piperonal"><img src="assets/items/piperonal.png?v=4" alt="Piperonal"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Szafrol"><img src="assets/items/safrole.png?v=4" alt="Szafrol"></span></span></span>
    <span class="mcui-row"><span class="invslot"><span class="invslot-item invslot-item-image" title="Piperonal"><img src="assets/items/piperonal.png?v=4" alt="Piperonal"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Piperonal"><img src="assets/items/piperonal.png?v=4" alt="Piperonal"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Szafrol"><img src="assets/items/safrole.png?v=4" alt="Szafrol"></span></span></span>
    <span class="mcui-row"><span class="invslot"><span class="invslot-item invslot-item-image" title="Izoszafrol"><img src="assets/items/isosafrole.png?v=4" alt="Izoszafrol"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Izoszafrol"><img src="assets/items/isosafrole.png?v=4" alt="Izoszafrol"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Szafrol"><img src="assets/items/safrole.png?v=4" alt="Szafrol"></span></span></span>
  </span><span class="mcui-arrow"></span>
  <span class="mcui-output"><span class="invslot invslot-large"><span class="invslot-item invslot-item-image" title="Ecstasy"><img src="assets/items/ecstasy.png?v=4" alt="Ecstasy"></span></span></span>
</span></div>

### Speed
<div class="mc-recipe-wrap"><span class="mcui mcui-Crafting_Table">
  <span class="mcui-input">
    <span class="mcui-row"><span class="invslot"><span class="invslot-item invslot-item-image" title="Hidrogen"><img src="assets/items/hydrogen.png?v=4" alt="Hidrogen"></span></span><span class="invslot"></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Fenil"><img src="assets/items/phenyl.png?v=4" alt="Fenil"></span></span></span>
    <span class="mcui-row"><span class="invslot"></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Natrium"><img src="assets/items/sodium.png?v=4" alt="Natrium"></span></span><span class="invslot"></span></span>
    <span class="mcui-row"><span class="invslot"><span class="invslot-item invslot-item-image" title="Fenil"><img src="assets/items/phenyl.png?v=4" alt="Fenil"></span></span><span class="invslot"></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Hidrogen"><img src="assets/items/hydrogen.png?v=4" alt="Hidrogen"></span></span></span>
  </span><span class="mcui-arrow"></span>
  <span class="mcui-output"><span class="invslot invslot-large"><span class="invslot-item invslot-item-image" title="Speed"><img src="assets/items/speed.png?v=4" alt="Speed"></span></span></span>
</span></div>

### LSD
<div class="mc-recipe-wrap"><span class="mcui mcui-Crafting_Table">
  <span class="mcui-input">
    <span class="mcui-row"><span class="invslot"><span class="invslot-item invslot-item-image"><img src="assets/items/propanolamine.png?v=4" alt="Propanolamin"></span></span><span class="invslot"></span><span class="invslot"><span class="invslot-item invslot-item-image"><img src="assets/items/lysergicacid.png?v=4" alt="Lizergsav"></span></span></span>
    <span class="mcui-row"><span class="invslot"></span><span class="invslot"><span class="invslot-item invslot-item-image"><img src="assets/items/sodium.png?v=4" alt="Natrium"></span></span><span class="invslot"></span></span>
    <span class="mcui-row"><span class="invslot"><span class="invslot-item invslot-item-image"><img src="assets/items/lysergicacid.png?v=4" alt="Lizergsav"></span></span><span class="invslot"></span><span class="invslot"><span class="invslot-item invslot-item-image"><img src="assets/items/propanolamine.png?v=4" alt="Propanolamin"></span></span></span>
  </span><span class="mcui-arrow"></span>
  <span class="mcui-output"><span class="invslot invslot-large"><span class="invslot-item invslot-item-image"><img src="assets/items/lsd.png?v=4" alt="LSD"></span></span></span>
</span></div>

### Heroin (2 lépés)
Először **heroin-folyadék**:
<div class="mc-recipe-wrap"><span class="mcui mcui-Crafting_Table">
  <span class="mcui-input">
    <span class="mcui-row"><span class="invslot"></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Gomba"><img src="assets/items/shroom.png?v=4" alt="Gomba"></span></span><span class="invslot"></span></span>
    <span class="mcui-row"><span class="invslot"></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Sarkanytojas"><img src="assets/items/dragonegg.png?v=4" alt="Sarkanytojas"></span></span><span class="invslot"></span></span>
    <span class="mcui-row"><span class="invslot"></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Zombifej"><img src="assets/items/zombiehead.png?v=4" alt="Zombifej"></span></span><span class="invslot"></span></span>
  </span><span class="mcui-arrow"></span>
  <span class="mcui-output"><span class="invslot invslot-large"><span class="invslot-item invslot-item-image" title="Heroin-folyadek"><img src="assets/items/heroinliquid.png?v=4" alt="Heroin-folyadek"></span></span></span>
</span></div>

Majd a **heroin**:
<div class="mc-recipe-wrap"><span class="mcui mcui-Crafting_Table">
  <span class="mcui-input">
    <span class="mcui-row"><span class="invslot"></span><span class="invslot"></span><span class="invslot"></span></span>
    <span class="mcui-row"><span class="invslot"></span><span class="invslot"></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Fecskendo"><img src="assets/items/syringe.png?v=4" alt="Fecskendo"></span></span></span>
    <span class="mcui-row"><span class="invslot"></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Heroin-folyadek"><img src="assets/items/heroinliquid.png?v=4" alt="Heroin-folyadek"></span></span><span class="invslot"></span></span>
  </span><span class="mcui-arrow"></span>
  <span class="mcui-output"><span class="invslot invslot-large"><span class="invslot-item invslot-item-image" title="Heroin"><img src="assets/items/heroin.png?v=4" alt="Heroin"></span></span></span>
</span></div>

### Cigaretta
<div class="mc-recipe-wrap"><span class="mcui mcui-Crafting_Table">
  <span class="mcui-input">
    <span class="mcui-row"><span class="invslot"><span class="invslot-item invslot-item-image" title="Papir"><img src="assets/items/papes.png?v=4" alt="Papir"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Papir"><img src="assets/items/papes.png?v=4" alt="Papir"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Papir"><img src="assets/items/papes.png?v=4" alt="Papir"></span></span></span>
    <span class="mcui-row"><span class="invslot"><span class="invslot-item invslot-item-image" title="Papir"><img src="assets/items/papes.png?v=4" alt="Papir"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Dohany"><img src="assets/items/tobacco.png?v=4" alt="Dohany"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Papir"><img src="assets/items/papes.png?v=4" alt="Papir"></span></span></span>
    <span class="mcui-row"><span class="invslot"><span class="invslot-item invslot-item-image" title="Papir"><img src="assets/items/papes.png?v=4" alt="Papir"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Papir"><img src="assets/items/papes.png?v=4" alt="Papir"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Papir"><img src="assets/items/papes.png?v=4" alt="Papir"></span></span></span>
  </span><span class="mcui-arrow"></span>
  <span class="mcui-output"><span class="invslot invslot-large"><span class="invslot-item invslot-item-image" title="Cigaretta"><img src="assets/items/cigarette.png?v=4" alt="Cigaretta"></span></span></span>
</span></div>

### Joint
<div class="mc-recipe-wrap"><span class="mcui mcui-Crafting_Table">
  <span class="mcui-input">
    <span class="mcui-row"><span class="invslot"><span class="invslot-item invslot-item-image" title="Hosszu papir"><img src="assets/items/longpapes.png?v=4" alt="Hosszu papir"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Hosszu papir"><img src="assets/items/longpapes.png?v=4" alt="Hosszu papir"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Hosszu papir"><img src="assets/items/longpapes.png?v=4" alt="Hosszu papir"></span></span></span>
    <span class="mcui-row"><span class="invslot"><span class="invslot-item invslot-item-image" title="Hosszu papir"><img src="assets/items/longpapes.png?v=4" alt="Hosszu papir"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Fu"><img src="assets/items/weed.png?v=4" alt="Fu"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Hosszu papir"><img src="assets/items/longpapes.png?v=4" alt="Hosszu papir"></span></span></span>
    <span class="mcui-row"><span class="invslot"><span class="invslot-item invslot-item-image" title="Hosszu papir"><img src="assets/items/longpapes.png?v=4" alt="Hosszu papir"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Hosszu papir"><img src="assets/items/longpapes.png?v=4" alt="Hosszu papir"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Hosszu papir"><img src="assets/items/longpapes.png?v=4" alt="Hosszu papir"></span></span></span>
  </span><span class="mcui-arrow"></span>
  <span class="mcui-output"><span class="invslot invslot-large"><span class="invslot-item invslot-item-image" title="Joint"><img src="assets/items/joint.png?v=4" alt="Joint"></span></span></span>
</span></div>

{{ tx.note("info", "Meth",
   "A metánfetamin (meth) receptje a plugin-configban jelenleg üres — külön mechanikából érhető el, craftolóasztalról nem.") }}

## 3. Termesztett drogok

Három növény termeszthető magból (a magot dropból szerzed):

{{ tx.table(["Növény", "Mag", "Betakarítás"], [
  ["**Fű (weed)**",        "weed seed",    "ülteted → megnő → learatod (fű)"],
  ["**Dohány (tobacco)**", "tobacco seed", "ülteted → megnő → learatod (dohány)"],
  ["**Kokain (cocaine)**", "cocaine seed", "ülteted → megnő → learatod (kokain)"]
]) }}


## 4. Hatások

A drogra jobb-klikkelve időleges potion-hatásokat kapsz:

{{ tx.table(["Drog", "Időtartam", "Hatások", "Túladagolás esélye"], [
  ["**Cigaretta / Dohány**", "30 mp",  "Lassulás, Éhség, Sebződés-ellenállás", "10%"],
  ["**Joint**",              "30 mp",  "Lassulás, Éhség, Sebződés-ellenállás", "10%"],
  ["**Kokain**",             "20 mp",  "Gyorsaság, Regeneráció, Sebződés-ellenállás", "10%"],
  ["**Gomba (shroom)**",     "30 mp",  "Émelygés, Elnyelés (Absorption), Gyorsaság", "10%"],
  ["**LSD**",                "30 mp",  "Élet-növelés, Elnyelés, Gyorsaság", "10%"],
  ["**Ecstasy (XTC)**",      "60 mp",  "Gyorsaság, Erő (Strength), Élet-növelés", "10%"],
  ["**Speed**",              "60 mp",  "Gyorsaság, Erő, Élet-növelés", "10%"],
  ["**Heroin**",             "180 mp", "Gyorsaság, Erő, Élet-növelés", "**25%**"]
]) }}

## 5. Eladás

A drog-pluginnak **nincs feketepiaca** a szerveren: a drogokat nem lehet a pluginon keresztül venni vagy eladni. Ha kereskedni akarsz, használd a [Trade](trade.md) rendszert.

## Parancsok

{{ tx.cmdtable([
  ["/drugs", "A drog-plugin fő parancsa."]
]) }}
