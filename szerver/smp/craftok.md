{% import "/_lib/tx.md" as tx %}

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
</style>

# Egyedi craftok

{{ tx.pills([
  ["brand", "SMP"]
]) }}

<p class="tx-lead">A Topixity-n néhány vanilla recept módosított, és van pár teljesen egyedi craftunk is. Ezen az oldalon összegyűjtjük őket.</p>

## Elytra töredék

Az elytra craftjához szükséges egyedi item. **Phantom membrane** alapú, de speciális jelöléssel rendelkezik — vanilla phantom membrane **nem helyettesíti** a receptben. A töredék **nem stackelhető**, mindegyik külön slotot foglal.

### Megszerzés

A töredéket az **End City hajóján** találod: abban az ItemFrame-ben, ahol vanillában az elytra lenne, **1 töredék** van. Egy elytrához **2 töredék** kell, vagyis két End City hajót kell megtalálnod.

<p align="center"><img src="assets/elytrashard.png" alt="Elytra töredék" width="500"></p>

## Elytra crafting

A Topixity SMP-n az elytra **NEM** End City-ben található meg készen — helyette a játékosok **maguk craftolják** a megszerzett **Elytra töredékekből**.

### Recept

A craft alapja egy 3×2-es formáció a kraftolóasztalon:

<div class="mc-recipe-wrap"><span class="mcui mcui-Crafting_Table">
  <span class="mcui-input">
    <span class="mcui-row"><span class="invslot"><span class="invslot-item invslot-item-image" title="Elytra töredék"><img src="assets/items/elytrashard.png?v=4" alt="Elytra töredék"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Gyémántblokk"><img src="assets/items/diamondblock.png?v=4" alt="Gyémántblokk"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Elytra töredék"><img src="assets/items/elytrashard.png?v=4" alt="Elytra töredék"></span></span></span>
    <span class="mcui-row"><span class="invslot"><span class="invslot-item invslot-item-image" title="Netherite rúd"><img src="assets/items/netheriteingot.png?v=4" alt="Netherite rúd"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Gyémántblokk"><img src="assets/items/diamondblock.png?v=4" alt="Gyémántblokk"></span></span><span class="invslot"><span class="invslot-item invslot-item-image" title="Netherite rúd"><img src="assets/items/netheriteingot.png?v=4" alt="Netherite rúd"></span></span></span>
    <span class="mcui-row"><span class="invslot"></span><span class="invslot"></span><span class="invslot"></span></span>
  </span><span class="mcui-arrow"></span>
  <span class="mcui-output"><span class="invslot invslot-large"><span class="invslot-item invslot-item-image" title="Elytra"><img src="assets/items/elytra.png?v=4" alt="Elytra"></span></span></span>
</span></div>

**Hozzávalók:**
- 2× **Elytra töredék**
- 2× **Gyémántblokk**
- 2× **Netherite rúd**

