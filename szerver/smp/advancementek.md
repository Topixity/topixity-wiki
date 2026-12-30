<style>
.markdown-section img.adv-i,.adv-i{display:inline-block;width:32px !important;height:32px !important;min-width:32px;max-width:none !important;vertical-align:middle;margin:0;padding:0;border:0 !important;border-radius:0 !important;box-shadow:none !important;background:none !important;object-fit:contain;}
.adv-en{display:none;}
body.lang-en .adv-hu{display:none;}
body.lang-en .adv-en{display:inline;}
body:has(#lang-toggle:checked) .adv-hu{display:none;}
body:has(#lang-toggle:checked) .adv-en{display:inline;}
.lang-switch{display:flex;align-items:center;gap:.6em;margin:1.2em 0;font-weight:600;user-select:none;flex-wrap:wrap;}
.lang-switch .lang-lbl{opacity:.65;transition:opacity .2s;}
.lang-switch .lang-lbl.on{opacity:1;}
.switch{position:relative;display:inline-block;width:48px;height:26px;flex:none;}
.switch input{opacity:0;width:0;height:0;position:absolute;}
.switch .slider{position:absolute;inset:0;cursor:pointer;background:rgba(127,127,127,.45);border-radius:26px;transition:.2s;}
.switch .slider:before{content:"";position:absolute;height:20px;width:20px;left:3px;top:3px;background:#fff;border-radius:50%;transition:.2s;box-shadow:0 1px 3px rgba(0,0,0,.3);}
.switch input:checked + .slider{background:#3b82f6;}
.switch input:checked + .slider:before{transform:translateX(22px);}
</style>

# Advancementek (fejlődési kihívások)

Ezen az oldalon megtalálod a szerveren elérhető <strong>összes advancementet</strong> (fejlődési kihívást) — a vanilla Minecraft kihívásokat, valamint a két telepített datapack (<strong>Incendium</strong> és <strong>Dungeons & Taverns</strong>) által hozzáadott kihívásokat <strong>külön listázva</strong>.

<div class="lang-switch"><span class="lang-lbl lang-lbl-hu on">🇭🇺 Magyar</span><label class="switch"><input type="checkbox" id="lang-toggle"><span class="slider"></span></label><span class="lang-lbl lang-lbl-en">English 🇬🇧</span></div>

## Keret-típusok

Az advancementeknek három nehézségi kerete van — ez a keret a kép mögött látható:

<table>
<thead><tr><th>Keret</th><th>Típus</th><th>Jelentés</th></tr></thead>
<tbody>
<tr><td><img src="assets/advancements/frame_task.png" width="26"></td><td><strong>Feladat</strong></td><td>Hétköznapi cél (négyzetes keret).</td></tr>
<tr><td><img src="assets/advancements/frame_goal.png" width="26"></td><td><strong>Cél</strong></td><td>Nagyobb mérföldkő (lekerekített keret).</td></tr>
<tr><td><img src="assets/advancements/frame_challenge.png" width="26"></td><td><strong>Kihívás</strong></td><td>Nehéz kihívás, általában extra XP jutalommal (csipkézett keret).</td></tr>
</tbody>
</table>

## Vanilla advancementek

A Minecraft alap kihívásai, 5 lapra osztva (összesen <strong>126</strong> db).

<details>
<summary><img class="adv-i" src="assets/advancements/framed2/task__grass_block.png?v=4" alt=""> <strong>Minecraft  <small>(16 db)</small></strong></summary>


<p><em>A túlélés alapjai — az első lépések a világban.</em></p>

<table>
<thead><tr><th></th><th>Név / Name</th><th>Leírás / Description</th></tr></thead>
<tbody>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__grass_block.png?v=4" alt="grass_block"></td><td><strong><span class="adv-hu">Minecraft</span><span class="adv-en">Minecraft</span></strong></td><td><span class="adv-hu">A játék leglényege</span><span class="adv-en">The heart and story of the game</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__stone_pickaxe.png?v=4" alt="stone_pickaxe"></td><td><span class="adv-hu">A fejlődés útján</span><span class="adv-en">Getting an Upgrade</span></td><td><span class="adv-hu">Készíts egy erősebb csákányt</span><span class="adv-en">Construct a better Pickaxe</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__diamond_chestplate.png?v=4" alt="diamond_chestplate"></td><td><span class="adv-hu">Boríts be gyémántokkal</span><span class="adv-en">Cover Me with Diamonds</span></td><td><span class="adv-hu">A gyémántpáncélzat életet menthet</span><span class="adv-en">Diamond armor saves lives</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__enchanted_book.png?v=4" alt="enchanted_book"></td><td><span class="adv-hu">Elbűvölő egyéniség</span><span class="adv-en">Enchanter</span></td><td><span class="adv-hu">Bűvölj meg egy tárgyat egy varázslóasztalon</span><span class="adv-en">Enchant an item at an Enchanting Table</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__ender_eye.png?v=4" alt="ender_eye"></td><td><span class="adv-hu">Enderszemed mit lát?</span><span class="adv-en">Eye Spy</span></td><td><span class="adv-hu">Kövess egy Ender szemét</span><span class="adv-en">Follow an Eye of Ender</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__diamond.png?v=4" alt="diamond"></td><td><span class="adv-hu">Gyémántok!</span><span class="adv-en">Diamonds!</span></td><td><span class="adv-hu">Szerezz gyémántokat</span><span class="adv-en">Acquire diamonds</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__obsidian.png?v=4" alt="obsidian"></td><td><span class="adv-hu">Hidegzuhany</span><span class="adv-en">Ice Bucket Challenge</span></td><td><span class="adv-hu">Szerezz egy obszidiánblokkot</span><span class="adv-en">Obtain a block of Obsidian</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__wooden_pickaxe.png?v=4" alt="wooden_pickaxe"></td><td><span class="adv-hu">Kőkorszaki</span><span class="adv-en">Stone Age</span></td><td><span class="adv-hu">Bányássz követ az új csákányoddal</span><span class="adv-en">Mine Stone with your new Pickaxe</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__iron_pickaxe.png?v=4" alt="iron_pickaxe"></td><td><span class="adv-hu">Munkáscsákány vascsákány</span><span class="adv-en">Isn't It Iron Pick</span></td><td><span class="adv-hu">Fejleszd tovább a csákányod</span><span class="adv-en">Upgrade your Pickaxe</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__flint_and_steel.png?v=4" alt="flint_and_steel"></td><td><span class="adv-hu">Mélyebbre kell mennünk</span><span class="adv-en">We Need to Go Deeper</span></td><td><span class="adv-hu">Építs meg egy Nether-portált, gyújtsd be, és kelj át rajta</span><span class="adv-en">Build, light and enter a Nether Portal</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__shield.png?v=4" alt="shield"></td><td><span class="adv-hu">Sajnáljuk, nem nyert</span><span class="adv-en">Not Today, Thank You</span></td><td><span class="adv-hu">Háríts el egy lövedéket egy pajzzsal</span><span class="adv-en">Deflect a projectile with a Shield</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__lava_bucket.png?v=4" alt="lava_bucket"></td><td><span class="adv-hu">Vigyázz, forró</span><span class="adv-en">Hot Stuff</span></td><td><span class="adv-hu">Tölts meg egy vödröt lávával</span><span class="adv-en">Fill a Bucket with lava</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__end_stone.png?v=4" alt="end_stone"></td><td><span class="adv-hu">Vége?</span><span class="adv-en">The End?</span></td><td><span class="adv-hu">Lépj be az End-portálba</span><span class="adv-en">Enter the End Portal</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/goal__golden_apple.png?v=4" alt="golden_apple"></td><td><span class="adv-hu">Zombiorvos</span><span class="adv-en">Zombie Doctor</span></td><td><span class="adv-hu">Gyengíts le és gyógyíts meg egy élőhalott falusit</span><span class="adv-en">Weaken and then cure a Zombie Villager</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__iron_chestplate.png?v=4" alt="iron_chestplate"></td><td><span class="adv-hu">Öltözz be</span><span class="adv-en">Suit Up</span></td><td><span class="adv-hu">Vértezd fel magad egy vaspáncéllal</span><span class="adv-en">Protect yourself with a piece of iron armor</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__iron_ingot.png?v=4" alt="iron_ingot"></td><td><span class="adv-hu">Üsd, amíg meleg</span><span class="adv-en">Acquire Hardware</span></td><td><span class="adv-hu">Önts egy vasrudat</span><span class="adv-en">Smelt an Iron Ingot</span></td></tr>
</tbody>
</table>


</details>

<details>
<summary><img class="adv-i" src="assets/advancements/framed2/task__red_nether_bricks.png?v=4" alt=""> <strong>Nether  <small>(24 db)</small></strong></summary>


<p><em>A Nether dimenzió felfedezése és meghódítása.</em></p>

<table>
<thead><tr><th></th><th>Név / Name</th><th>Leírás / Description</th></tr></thead>
<tbody>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__red_nether_bricks.png?v=4" alt="red_nether_bricks"></td><td><strong><span class="adv-hu">Nether</span><span class="adv-en">Nether</span></strong></td><td><span class="adv-hu">Hagyd otthon a pulóvert</span><span class="adv-en">Bring summer clothes</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__wither_skeleton_skull.png?v=4" alt="wither_skeleton_skull"></td><td><span class="adv-hu">'Haj, szegény Yorick...'</span><span class="adv-en">Spooky Scary Skeleton</span></td><td><span class="adv-hu">Szerezd meg egy Withercsontváz koponyáját</span><span class="adv-en">Obtain a Wither Skeleton's skull</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__chest.png?v=4" alt="chest"></td><td><span class="adv-hu">Add az aranyod, aranyod</span><span class="adv-en">War Pigs</span></td><td><span class="adv-hu">Rámolj ki egy ládát egy bástyaromban</span><span class="adv-en">Loot a Chest in a Bastion Remnant</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__warped_fungus_on_a_stick.png?v=4" alt="warped_fungus_on_a_stick"></td><td><span class="adv-hu">Akárcsak otthon</span><span class="adv-en">Feels Like Home</span></td><td><span class="adv-hu">Tegyél meg egy jóóó hosszú utat álomfutóval egy felvilági lávatavon</span><span class="adv-en">Take a Strider for a loooong ride on a lava lake in the Overworld</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__netherite_chestplate.png?v=4" alt="netherite_chestplate"></td><td><span class="adv-hu">Boríts be törmelékkel</span><span class="adv-en">Cover Me in Debris</span></td><td><span class="adv-hu">Szerezz be egy teljes netheritpáncélzatot</span><span class="adv-en">Get a full suit of Netherite armor</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__nether_bricks.png?v=4" alt="nether_bricks"></td><td><span class="adv-hu">Csak legyen hozzá erőd</span><span class="adv-en">A Terrible Fortress</span></td><td><span class="adv-hu">Ostromolj meg egy nether-erődöt</span><span class="adv-en">Break your way into a Nether Fortress</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__warped_fungus_on_a_stick.png?v=4" alt="warped_fungus_on_a_stick"></td><td><span class="adv-hu">Egy igazi sétahajó</span><span class="adv-en">This Boat Has Legs</span></td><td><span class="adv-hu">Lovagolj meg egy álomfutót, és vezesd egy torz gombával horgászboton</span><span class="adv-en">Ride a Strider with a Warped Fungus on a Stick</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__crying_obsidian.png?v=4" alt="crying_obsidian"></td><td><span class="adv-hu">Ez olyan megható</span><span class="adv-en">Who is Cutting Onions?</span></td><td><span class="adv-hu">Szerezz könnyező obszidiánt</span><span class="adv-en">Obtain Crying Obsidian</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__beacon.png?v=4" alt="beacon"></td><td><span class="adv-hu">Fény az éjszakában</span><span class="adv-en">Bring Home the Beacon</span></td><td><span class="adv-hu">Készíts el és üzemelj be egy jelzőfényt</span><span class="adv-en">Construct and place a Beacon</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__lodestone.png?v=4" alt="lodestone"></td><td><span class="adv-hu">Ha elmész, visszavár</span><span class="adv-en">Country Lode, Take Me Home</span></td><td><span class="adv-hu">Mágnesezz fel egy iránytűt egy iránykövön</span><span class="adv-en">Use a Compass on a Lodestone</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__potion.png?v=4" alt="potion"></td><td><span class="adv-hu">Helyi kifőzde</span><span class="adv-en">Local Brewery</span></td><td><span class="adv-hu">Főzz bájitalt</span><span class="adv-en">Brew a Potion</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__map.png?v=4" alt="map"></td><td><span class="adv-hu">Hipertérugrás</span><span class="adv-en">Subspace Bubble</span></td><td><span class="adv-hu">Utazz 7 km felvilági távolságot a Netherben</span><span class="adv-en">Use the Nether to travel 7 km in the Overworld</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__bucket.png?v=4" alt="bucket"></td><td><span class="adv-hu">Hogy jutottunk idáig?</span><span class="adv-en">How Did We Get Here?</span></td><td><span class="adv-hu">Érezd az összes létező hatást egyszerre</span><span class="adv-en">Have every effect applied at the same time</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__ghast_tear.png?v=4" alt="ghast_tear"></td><td><span class="adv-hu">Kétes szövetség</span><span class="adv-en">Uneasy Alliance</span></td><td><span class="adv-hu">Ments ki egy Ghastot a Netherből, hozd át épségben a Felvilágba... majd öld meg</span><span class="adv-en">Rescue a Ghast from the Nether, bring it safely home to the Overworld... and then kill it</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__milk_bucket.png?v=4" alt="milk_bucket"></td><td><span class="adv-hu">Mindenízű koktél</span><span class="adv-en">A Furious Cocktail</span></td><td><span class="adv-hu">Legyél az összes bájital hatása alatt egyszerre</span><span class="adv-en">Have every potion effect applied at the same time</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__ancient_debris.png?v=4" alt="ancient_debris"></td><td><span class="adv-hu">Mit rejt a mély?</span><span class="adv-en">Hidden in the Depths</span></td><td><span class="adv-hu">Szerezz némi ősi törmeléket</span><span class="adv-en">Obtain Ancient Debris</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__nether_star.png?v=4" alt="nether_star"></td><td><span class="adv-hu">Nem éppen hóember</span><span class="adv-en">Withering Heights</span></td><td><span class="adv-hu">Idézd meg a Withert</span><span class="adv-en">Summon the Wither</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__respawn_anchor.png?v=4" alt="respawn_anchor"></td><td><span class="adv-hu">Nem éppen kilenc élet</span><span class="adv-en">Not Quite "Nine" Lives</span></td><td><span class="adv-hu">Tölts fel maximálisan egy újraéledés-kapcsot</span><span class="adv-en">Charge a Respawn Anchor to the maximum</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__gold_ingot.png?v=4" alt="gold_ingot"></td><td><span class="adv-hu">Nézd, csillog!</span><span class="adv-en">Oh Shiny</span></td><td><span class="adv-hu">Tereld el a Piglinek figyelmét arannyal</span><span class="adv-en">Distract Piglins with gold</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__netherite_boots.png?v=4" alt="netherite_boots"></td><td><span class="adv-hu">Pokoljárás</span><span class="adv-en">Hot Tourist Destinations</span></td><td><span class="adv-hu">Fedezd fel a Nether minden biomját</span><span class="adv-en">Explore all Nether biomes</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__polished_blackstone_bricks.png?v=4" alt="polished_blackstone_bricks"></td><td><span class="adv-hu">Régi szép idők</span><span class="adv-en">Those Were the Days</span></td><td><span class="adv-hu">Fedezz fel egy bástyaromot</span><span class="adv-en">Enter a Bastion Remnant</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__blaze_rod.png?v=4" alt="blaze_rod"></td><td><span class="adv-hu">Tüzet szüntess</span><span class="adv-en">Into Fire</span></td><td><span class="adv-hu">Szabadíts meg egy Őrlángot a lángrúdjától</span><span class="adv-en">Relieve a Blaze of its rod</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/goal__beacon.png?v=4" alt="beacon"></td><td><span class="adv-hu">Világnak világa</span><span class="adv-en">Beaconator</span></td><td><span class="adv-hu">Készíts egy maximális erejű jelzőfényt</span><span class="adv-en">Bring a Beacon to full power</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__fire_charge.png?v=4" alt="fire_charge"></td><td><span class="adv-hu">Vissza a feladónak</span><span class="adv-en">Return to Sender</span></td><td><span class="adv-hu">Pusztíts el egy Ghastot egy tűzgolyóval</span><span class="adv-en">Destroy a Ghast with a fireball</span></td></tr>
</tbody>
</table>


</details>

<details>
<summary><img class="adv-i" src="assets/advancements/framed2/task__end_stone.png?v=4" alt=""> <strong>The End  <small>(9 db)</small></strong></summary>


<p><em>Az Ender-sárkány és a véghatár kalandjai.</em></p>

<table>
<thead><tr><th></th><th>Név / Name</th><th>Leírás / Description</th></tr></thead>
<tbody>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__end_stone.png?v=4" alt="end_stone"></td><td><strong><span class="adv-hu">Az End</span><span class="adv-en">The End</span></strong></td><td><span class="adv-hu">Nem más, mint egy új kaland kezdete</span><span class="adv-en">Or the beginning?</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/goal__dragon_egg.png?v=4" alt="dragon_egg"></td><td><span class="adv-hu">Az új nemzedék</span><span class="adv-en">The Next Generation</span></td><td><span class="adv-hu">Fogd kézbe a sárkánytojást</span><span class="adv-en">Hold the Dragon Egg</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/goal__end_crystal.png?v=4" alt="end_crystal"></td><td><span class="adv-hu">Kezdheted elölről</span><span class="adv-en">The End... Again...</span></td><td><span class="adv-hu">Idézd meg újra az Endersárkányt</span><span class="adv-en">Respawn the Ender Dragon</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__shulker_shell.png?v=4" alt="shulker_shell"></td><td><span class="adv-hu">Remek a kilátás idefentről</span><span class="adv-en">Great View From Up Here</span></td><td><span class="adv-hu">Lebegj egy shulkertámadástól 50 métert felfelé</span><span class="adv-en">Levitate up 50 blocks from the attacks of a Shulker</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/goal__dragon_breath.png?v=4" alt="dragon_breath"></td><td><span class="adv-hu">Rád férne egy rágó</span><span class="adv-en">You Need a Mint</span></td><td><span class="adv-hu">Palackozd be az Endersárkány lehelletét</span><span class="adv-en">Collect Dragon's Breath in a Glass Bottle</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__ender_pearl.png?v=4" alt="ender_pearl"></td><td><span class="adv-hu">Szabadság</span><span class="adv-en">Remote Getaway</span></td><td><span class="adv-hu">Juss ki a szigetről</span><span class="adv-en">Escape the island</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__dragon_head.png?v=4" alt="dragon_head"></td><td><span class="adv-hu">Szabadítsd meg az Endet</span><span class="adv-en">Free the End</span></td><td><span class="adv-hu">Sok szerencsét</span><span class="adv-en">Good luck</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/goal__elytra.png?v=4" alt="elytra"></td><td><span class="adv-hu">Szárnyakat ad</span><span class="adv-en">Sky's the Limit</span></td><td><span class="adv-hu">Találj egy kitinszárnyat</span><span class="adv-en">Find Elytra</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__purpur_block.png?v=4" alt="purpur_block"></td><td><span class="adv-hu">Világvégi város</span><span class="adv-en">The City at the End of the Game</span></td><td><span class="adv-hu">Lépj csak be, mi bajod lehet?</span><span class="adv-en">Go on in, what could happen?</span></td></tr>
</tbody>
</table>


</details>

<details>
<summary><img class="adv-i" src="assets/advancements/framed2/task__map.png?v=4" alt=""> <strong>Kaland  <small>(47 db)</small></strong></summary>


<p><em>Harc, felfedezés és a világ szörnyei.</em></p>

<table>
<thead><tr><th></th><th>Név / Name</th><th>Leírás / Description</th></tr></thead>
<tbody>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__map.png?v=4" alt="map"></td><td><strong><span class="adv-hu">Kaland</span><span class="adv-en">Adventure</span></strong></td><td><span class="adv-hu">Kalandozás, felfedezés és harc</span><span class="adv-en">Adventure, exploration and combat</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__white_banner.png?v=4" alt="white_banner"></td><td><span class="adv-hu">A falu hőse</span><span class="adv-en">Hero of the Village</span></td><td><span class="adv-hu">Védj meg egy megrohamozott falut</span><span class="adv-en">Successfully defend a village from a raid</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__bow.png?v=4" alt="bow"></td><td><span class="adv-hu">A játékosok nyilaitól...</span><span class="adv-en">Take Aim</span></td><td><span class="adv-hu">Találj el valamit nyíllal</span><span class="adv-en">Shoot something with an Arrow</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__jukebox.png?v=4" alt="jukebox"></td><td><span class="adv-hu">A muzsika hangja</span><span class="adv-en">Sound of Music</span></td><td><span class="adv-hu">Keltsd életre a rétet egy zenegép segítségével</span><span class="adv-en">Make the Meadows come alive with the sound of music from a Jukebox</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__crossbow.png?v=4" alt="crossbow"></td><td><span class="adv-hu">A vén Böske</span><span class="adv-en">Ol' Betsy</span></td><td><span class="adv-hu">Lőj egy számszeríjjal</span><span class="adv-en">Shoot a Crossbow</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__red_bed.png?v=4" alt="red_bed"></td><td><span class="adv-hu">Aludj el szépen</span><span class="adv-en">Sweet Dreams</span></td><td><span class="adv-hu">Aludj egy ágyban, hogy megváltozzon az újraéledési helyed</span><span class="adv-en">Sleep in a Bed to change your respawn point</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__crafter.png?v=4" alt="crafter"></td><td><span class="adv-hu">Barkácsoló-barkácsoló barkácsoló</span><span class="adv-en">Crafters Crafting Crafters</span></td><td><span class="adv-hu">Légy szemtanúja, ahogy egy barkácsoló legyárt egy barkácsolót</span><span class="adv-en">Be near a Crafter when it crafts a Crafter</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__water_bucket.png?v=4" alt="water_bucket"></td><td><span class="adv-hu">Barlangok és szirtek</span><span class="adv-en">Caves & Cliffs</span></td><td><span class="adv-hu">Zuhanj szabadesésben a világ tetejétől (az építéshatártól) a világ aljáig, és éld túl</span><span class="adv-en">Free fall from the top of the world (build limit) to the bottom of the world and survive</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__sculk_sensor.png?v=4" alt="sculk_sensor"></td><td><span class="adv-hu">Csak csendben, csak halkan...</span><span class="adv-en">Sneak 100</span></td><td><span class="adv-hu">Lopakodj el egy sculkérzékelő vagy Strázsa mellett, hogy ne vegyen észre</span><span class="adv-en">Sneak near a Sculk Sensor or Warden to prevent it from detecting you</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__silence_armor_trim_smithing_template.png?v=4" alt="silence_armor_trim_smithing_template"></td><td><span class="adv-hu">Divatdiktátor</span><span class="adv-en">Smithing with Style</span></td><td><span class="adv-hu">Használj fel mindezekből a kovácssablonokból legalább egyet-egyet: Városi, Disznóorros, Bordás, Strázsa, Csöndes, Bosszancs, Hullámos, Vándor</span><span class="adv-en">Apply these smithing templates at least once: Spire, Snout, Rib, Ward, Silence, Vex, Tide, Wayfinder</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__trident.png?v=4" alt="trident"></td><td><span class="adv-hu">Egy dobásod van</span><span class="adv-en">A Throwaway Joke</span></td><td><span class="adv-hu">Találj el valamit egy szigonnyal.<br>Megjegyzés: Eldobni az egyetlen fegyvered nem jó ötlet.</span><span class="adv-en">Throw a Trident at something.<br>Note: Throwing away your only weapon is not a good idea.</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__spyglass.png?v=4" alt="spyglass"></td><td><span class="adv-hu">Egy léggömb?</span><span class="adv-en">Is It a Balloon?</span></td><td><span class="adv-hu">Nézz rá egy ghastra távcsövön keresztül</span><span class="adv-en">Look at a Ghast through a Spyglass</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__spyglass.png?v=4" alt="spyglass"></td><td><span class="adv-hu">Egy repülő?</span><span class="adv-en">Is It a Plane?</span></td><td><span class="adv-hu">Nézz rá az Endersárkányra távcsövön keresztül</span><span class="adv-en">Look at the Ender Dragon through a Spyglass</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__sculk_catalyst.png?v=4" alt="sculk_catalyst"></td><td><span class="adv-hu">Ez terjed</span><span class="adv-en">It Spreads</span></td><td><span class="adv-hu">Ölj meg egy mobot egy sculkgerjesztő közelében</span><span class="adv-en">Kill a mob near a Sculk Catalyst</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/goal__totem_of_undying.png?v=4" alt="totem_of_undying"></td><td><span class="adv-hu">Feltámadás</span><span class="adv-en">Postmortal</span></td><td><span class="adv-hu">Menekülj meg a haláltól egy Életmentés totemével</span><span class="adv-en">Use a Totem of Undying to cheat death</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__decorated_pot.png?v=4" alt="decorated_pot"></td><td><span class="adv-hu">Gondos helyreállítás</span><span class="adv-en">Careful Restoration</span></td><td><span class="adv-hu">Készíts egy díszített cserépedényt 4 cseréptöredékből</span><span class="adv-en">Make a Decorated Pot out of 4 Pottery Sherds</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__lodestone.png?v=4" alt="lodestone"></td><td><span class="adv-hu">Ha elmész, visszavár</span><span class="adv-en">Country Lode, Take Me Home</span></td><td><span class="adv-hu">Mágnesezz fel egy iránytűt egy iránykövön</span><span class="adv-en">Use a Compass on a Lodestone</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__armadillo_scute.png?v=4" alt="armadillo_scute"></td><td><span class="adv-hu">Hát nem pikkelyesen aranyos?</span><span class="adv-en">Isn't It Scute?</span></td><td><span class="adv-hu">Söpörj le néhány szarulemezt egy taturól egy ecset segítségével</span><span class="adv-en">Get Armadillo Scutes from an Armadillo using a Brush</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__diamond_boots.png?v=4" alt="diamond_boots"></td><td><span class="adv-hu">Kalandozásra fel!</span><span class="adv-en">Adventuring Time</span></td><td><span class="adv-hu">Fedezz fel minden biomot</span><span class="adv-en">Discover every biome</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__dune_armor_trim_smithing_template.png?v=4" alt="dune_armor_trim_smithing_template"></td><td><span class="adv-hu">Kovácsolj új külsőt</span><span class="adv-en">Crafting a New Look</span></td><td><span class="adv-hu">Díszíts ki egy páncélt egy kovácsasztalon</span><span class="adv-en">Craft trimmed armor at a Smithing Table</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__trial_key.png?v=4" alt="trial_key"></td><td><span class="adv-hu">Kulcskérdés</span><span class="adv-en">Under Lock and Key</span></td><td><span class="adv-hu">Nyiss ki egy széfet egy küzdőtéri kulccsal</span><span class="adv-en">Unlock a Vault with a Trial Key</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__crossbow.png?v=4" alt="crossbow"></td><td><span class="adv-hu">Két legyet egy csapásra</span><span class="adv-en">Two Birds, One Arrow</span></td><td><span class="adv-hu">Lőj le két Fantomot egy átdöfő nyíllal</span><span class="adv-en">Kill two Phantoms with a piercing Arrow</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__leather_boots.png?v=4" alt="leather_boots"></td><td><span class="adv-hu">Könnyű, mint a nyúl</span><span class="adv-en">Light as a Rabbit</span></td><td><span class="adv-hu">Sétálj porhavon... anélkül, hogy belesüppednél</span><span class="adv-en">Walk on Powder Snow... without sinking in it</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__chiseled_tuff.png?v=4" alt="chiseled_tuff"></td><td><span class="adv-hu">Küzdj és bízva bízzál</span><span class="adv-en">Minecraft: Trial(s) Edition</span></td><td><span class="adv-hu">Merészkedj be egy Küzdőtérre</span><span class="adv-en">Step foot in a Trial Chamber</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__mace.png?v=4" alt="mace"></td><td><span class="adv-hu">Lesújtó túlkapás</span><span class="adv-en">Over-Overkill</span></td><td><span class="adv-hu">Okozz ötven szívnyi sebzést egyetlen buzogányütéssel</span><span class="adv-en">Deal 50 hearts of damage in a single hit using the Mace</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__arrow.png?v=4" alt="arrow"></td><td><span class="adv-hu">Lövészpárbaj</span><span class="adv-en">Sniper Duel</span></td><td><span class="adv-hu">Ölj meg egy csontvázat legalább 50 méterről</span><span class="adv-en">Kill a Skeleton from at least 50 meters away</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__copper_bulb.png?v=4" alt="copper_bulb"></td><td><span class="adv-hu">Lőn világosság</span><span class="adv-en">Lighten Up</span></td><td><span class="adv-hu">Kapargass meg egy rézizzót a fejszéddel, hogy fényesebb legyen</span><span class="adv-en">Scrape a Copper Bulb with an Axe to make it brighter</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__brush.png?v=4" alt="brush"></td><td><span class="adv-hu">Maradványok tisztelete</span><span class="adv-en">Respecting the Remnants</span></td><td><span class="adv-hu">Söprögess el egy gyanús blokkot, és szerezz belőle egy cseréptöredéket</span><span class="adv-en">Brush a Suspicious block to obtain a Pottery Sherd</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__trident.png?v=4" alt="trident"></td><td><span class="adv-hu">Megrázó élmény</span><span class="adv-en">Very Very Frightening</span></td><td><span class="adv-hu">Sújts villámmal egy falusit</span><span class="adv-en">Strike a Villager with lightning</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__spyglass.png?v=4" alt="spyglass"></td><td><span class="adv-hu">Mi ez, egy madár?</span><span class="adv-en">Is It a Bird?</span></td><td><span class="adv-hu">Nézz rá egy papagájra távcsövön keresztül</span><span class="adv-en">Look at a Parrot through a Spyglass</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__emerald.png?v=4" alt="emerald"></td><td><span class="adv-hu">Micsoda üzlet!</span><span class="adv-en">What a Deal!</span></td><td><span class="adv-hu">Köss üzletet egy falusival</span><span class="adv-en">Successfully trade with a Villager</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__wind_charge.png?v=4" alt="wind_charge"></td><td><span class="adv-hu">Minek a tűzijáték?</span><span class="adv-en">Who Needs Rockets?</span></td><td><span class="adv-hu">Röpítsd magad 8 blokk magasra egy széllökettel</span><span class="adv-en">Use a Wind Charge to launch yourself upward 8 blocks</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__crossbow.png?v=4" alt="crossbow"></td><td><span class="adv-hu">Nicsak, ki fosztogat?</span><span class="adv-en">Who's the Pillager Now?</span></td><td><span class="adv-hu">Etess meg egy rablót a saját főztjével</span><span class="adv-en">Give a Pillager a taste of their own medicine</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__chiseled_bookshelf.png?v=4" alt="chiseled_bookshelf"></td><td><span class="adv-hu">Olvasásból jeles</span><span class="adv-en">The Power of Books</span></td><td><span class="adv-hu">Olvasd le egy faragott könyvespolc jelerősségét egy komparátor segítségével</span><span class="adv-en">Read the power signal of a Chiseled Bookshelf using a Comparator</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__honey_block.png?v=4" alt="honey_block"></td><td><span class="adv-hu">Ragadós helyzet</span><span class="adv-en">Sticky Situation</span></td><td><span class="adv-hu">Ugorj egy mézblokkba, hogy felfogja az esésedet</span><span class="adv-en">Jump into a Honey Block to break your fall</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/goal__iron_spear.png?v=4" alt="iron_spear"></td><td><span class="adv-hu">Saslik vadasan</span><span class="adv-en">Mob Kabob</span></td><td><span class="adv-hu">Nyársalj fel öt mobot egyetlen Rohamozó lándzsatámadással</span><span class="adv-en">Hit five mobs in the same Charge attack using the Spear</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__wind_charge.png?v=4" alt="wind_charge"></td><td><span class="adv-hu">Szembeszél</span><span class="adv-en">Blowback</span></td><td><span class="adv-hu">Pusztíts el egy Őrszelet egy Őrszéltől származó széllöket eltérítésével</span><span class="adv-en">Kill a Breeze with a deflected Breeze-shot Wind Charge</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__diamond_sword.png?v=4" alt="diamond_sword"></td><td><span class="adv-hu">Szerezd meg mind!</span><span class="adv-en">Monsters Hunted</span></td><td><span class="adv-hu">Vadássz le egyet minden ellenséges szörnyből</span><span class="adv-en">Kill one of every hostile monster</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__crossbow.png?v=4" alt="crossbow"></td><td><span class="adv-hu">Számszerű fölény</span><span class="adv-en">Arbalistic</span></td><td><span class="adv-hu">Teríts le ötféle mobot egyetlen számszeríj-lövéssel</span><span class="adv-en">Kill five unique mobs with one crossbow shot</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/goal__ominous_trial_key.png?v=4" alt="ominous_trial_key"></td><td><span class="adv-hu">Széfek széfje</span><span class="adv-en">Revaulting</span></td><td><span class="adv-hu">Nyiss ki egy vészjósló széfet egy vészjósló kulccsal</span><span class="adv-en">Unlock an Ominous Vault with an Ominous Trial Key</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__creaking_heart.png?v=4" alt="creaking_heart"></td><td><span class="adv-hu">Szívátültető</span><span class="adv-en">Heart Transplanter</span></td><td><span class="adv-hu">Helyezz el egy Csikorgószívet helyesen két Sápadttölgy-rönk közé</span><span class="adv-en">Place a Creaking Heart with the correct alignment between two Pale Oak Log blocks</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__iron_sword.png?v=4" alt="iron_sword"></td><td><span class="adv-hu">Szörnyvadász</span><span class="adv-en">Monster Hunter</span></td><td><span class="adv-hu">Ölj meg egy ellenséges lényt</span><span class="adv-en">Kill any hostile monster</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__target.png?v=4" alt="target"></td><td><span class="adv-hu">Telitalálat</span><span class="adv-en">Bullseye</span></td><td><span class="adv-hu">Találd el nyíllal egy céltábla közepét legalább 30 méterről</span><span class="adv-en">Hit the bullseye of a Target block from at least 30 meters away</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__lightning_rod.png?v=4" alt="lightning_rod"></td><td><span class="adv-hu">Túlfeszültség-védelem</span><span class="adv-en">Surge Protector</span></td><td><span class="adv-hu">Védj meg egy falusit a villámcsapástól anélkül, hogy tűz ütne ki</span><span class="adv-en">Protect a Villager from an undesired shock without starting a fire</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/goal__carved_pumpkin.png?v=4" alt="carved_pumpkin"></td><td><span class="adv-hu">Zsoldos kerestetik</span><span class="adv-en">Hired Help</span></td><td><span class="adv-hu">Építs vasgólemet egy falu védelmére</span><span class="adv-en">Summon an Iron Golem to help defend a village</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__white_banner.png?v=4" alt="white_banner"></td><td><span class="adv-hu">Önkéntes száműzetés</span><span class="adv-en">Voluntary Exile</span></td><td><span class="adv-hu">Ölj meg egy rablókapitányt.<br>Talán érdemes lenne távol maradni a falvaktól egy ideig...</span><span class="adv-en">Kill a raid captain.<br>Maybe consider staying away from villages for the time being...</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__emerald.png?v=4" alt="emerald"></td><td><span class="adv-hu">Ötcsillagos kiszolgálás</span><span class="adv-en">Star Trader</span></td><td><span class="adv-hu">Kereskedj egy falusival az építési határnál</span><span class="adv-en">Trade with a Villager at the build height limit</span></td></tr>
</tbody>
</table>


</details>

<details>
<summary><img class="adv-i" src="assets/advancements/framed2/task__hay_block.png?v=4" alt=""> <strong>Gazdálkodás  <small>(30 db)</small></strong></summary>


<p><em>Állatok, növények és az élővilág.</em></p>

<table>
<thead><tr><th></th><th>Név / Name</th><th>Leírás / Description</th></tr></thead>
<tbody>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__hay_block.png?v=4" alt="hay_block"></td><td><strong><span class="adv-hu">Gazdálkodás</span><span class="adv-en">Husbandry</span></strong></td><td><span class="adv-hu">A világ tele van étellel és barátokkal</span><span class="adv-en">The world is full of friends and food</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__tropical_fish_bucket.png?v=4" alt="tropical_fish_bucket"></td><td><span class="adv-hu">A barátság gyógyító ereje!</span><span class="adv-en">The Healing Power of Friendship!</span></td><td><span class="adv-hu">Állj össze egy axolotllal és nyerj meg egy csatát</span><span class="adv-en">Team up with an Axolotl and win a fight</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__lead.png?v=4" alt="lead"></td><td><span class="adv-hu">A három testőr</span><span class="adv-en">When the Squad Hops into Town</span></td><td><span class="adv-hu">Lasszózz meg egy-egy békát minden fajtából</span><span class="adv-en">Get each Frog variant on a Lead</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__axolotl_bucket.png?v=4" alt="axolotl_bucket"></td><td><span class="adv-hu">A legcukibb ragadozó</span><span class="adv-en">The Cutest Predator</span></td><td><span class="adv-hu">Fogj meg egy axolotlt vödörrel</span><span class="adv-en">Catch an Axolotl in a Bucket</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__pitcher_pod.png?v=4" alt="pitcher_pod"></td><td><span class="adv-hu">A múlt elültetése</span><span class="adv-en">Planting the Past</span></td><td><span class="adv-hu">Ültess el egy Orrontó által felásott ősi magot</span><span class="adv-en">Plant any Sniffer seed</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__honey_bottle.png?v=4" alt="honey_bottle"></td><td><span class="adv-hu">Ajándékot kaptár, édes</span><span class="adv-en">Bee Our Guest</span></td><td><span class="adv-hu">Egy tábortűz segítségével gyűjts mézet egy kaptárból egy palackba anélkül, hogy felingerelnéd a méheket</span><span class="adv-en">Use a Campfire to collect Honey from a Beehive using a Glass Bottle without aggravating the Bees</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__lead.png?v=4" alt="lead"></td><td><span class="adv-hu">Barátok mindörökké</span><span class="adv-en">Best Friends Forever</span></td><td><span class="adv-hu">Szelídíts meg egy állatot</span><span class="adv-en">Tame an animal</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__tadpole_bucket.png?v=4" alt="tadpole_bucket"></td><td><span class="adv-hu">Ebihalászat</span><span class="adv-en">Bukkit Bukkit</span></td><td><span class="adv-hu">Fogj meg egy ebihalat vödörrel</span><span class="adv-en">Catch a Tadpole in a Bucket</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__cod.png?v=4" alt="cod"></td><td><span class="adv-hu">Egy cica, két cica...</span><span class="adv-en">A Complete Catalogue</span></td><td><span class="adv-hu">Szelídíts meg egyet-egyet minden macskafajtából!</span><span class="adv-en">Tame all Cat variants!</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__verdant_froglight.png?v=4" alt="verdant_froglight"></td><td><span class="adv-hu">Egyesített hatalmunkból...!</span><span class="adv-en">With Our Powers Combined!</span></td><td><span class="adv-hu">Vedd magadhoz az összes fajta varangyfényt</span><span class="adv-en">Have all Froglights in your inventory</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__bone.png?v=4" alt="bone"></td><td><span class="adv-hu">Egyik kutya, másik eb</span><span class="adv-en">The Whole Pack</span></td><td><span class="adv-hu">Szelídíts meg egy-egy farkast az összes fajtából</span><span class="adv-en">Tame one of each Wolf variant</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__glow_ink_sac.png?v=4" alt="glow_ink_sac"></td><td><span class="adv-hu">Ez itt a neonreklám helye!</span><span class="adv-en">Glow and Behold!</span></td><td><span class="adv-hu">Világítsd ki egy tábla szövegét</span><span class="adv-en">Make the text of any kind of sign glow</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__wolf_armor.png?v=4" alt="wolf_armor"></td><td><span class="adv-hu">Jobb, mint újkorában</span><span class="adv-en">Good as New</span></td><td><span class="adv-hu">Javíts meg egy sérült farkaspáncélt tatupikkelyekkel</span><span class="adv-en">Fully repair damaged Wolf Armor using Armadillo Scutes</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__oak_boat.png?v=4" alt="oak_boat"></td><td><span class="adv-hu">Kellemes eme nedves mederben, nemde?</span><span class="adv-en">Whatever Floats Your Goat!</span></td><td><span class="adv-hu">Evezzetek kettesben: egyszerre te s kedvenced, egy kecske</span><span class="adv-en">Get in a Boat and float with a Goat</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__apple.png?v=4" alt="apple"></td><td><span class="adv-hu">Kiegyensúlyozott táplálkozás</span><span class="adv-en">A Balanced Diet</span></td><td><span class="adv-hu">Egyél mindenből, ami ehető, akkor is, ha nem egészséges</span><span class="adv-en">Eat everything that is edible, even if it's not good for you</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__torchflower_seeds.png?v=4" alt="torchflower_seeds"></td><td><span class="adv-hu">Kis orrontók</span><span class="adv-en">Little Sniffs</span></td><td><span class="adv-hu">Etess meg egy orrontófiókát</span><span class="adv-en">Feed a Snifflet</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__netherite_hoe.png?v=4" alt="netherite_hoe"></td><td><span class="adv-hu">Komoly kitartás</span><span class="adv-en">Serious Dedication</span></td><td><span class="adv-hu">Fejlessz fel egy kapát egy netheritrúddal, majd alaposan gondold át az életed</span><span class="adv-en">Use a Netherite Ingot to upgrade a Hoe, and then reevaluate your life choices</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__wheat.png?v=4" alt="wheat"></td><td><span class="adv-hu">Magvas bölcsesség</span><span class="adv-en">A Seedy Place</span></td><td><span class="adv-hu">Ültess el egy magot, és nézd, ahogy megnő</span><span class="adv-en">Plant a seed and watch it grow</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__bee_nest.png?v=4" alt="bee_nest"></td><td><span class="adv-hu">Méhvándorlás</span><span class="adv-en">Total Beelocation</span></td><td><span class="adv-hu">Költöztess el egy méhkast Gyengéd érintéssel, benne 3 méhvel</span><span class="adv-en">Move a Bee Nest or Beehive, with 3 Bees inside, using Silk Touch</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__shears.png?v=4" alt="shears"></td><td><span class="adv-hu">Nyissz</span><span class="adv-en">Shear Brilliance</span></td><td><span class="adv-hu">Szedj le egy farkaspáncélt egy farkasról, ollóval</span><span class="adv-en">Remove Wolf Armor from a Wolf using Shears</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__golden_carrot.png?v=4" alt="golden_carrot"></td><td><span class="adv-hu">Párkereső</span><span class="adv-en">Two by Two</span></td><td><span class="adv-hu">Pároztass minden állatfajból kettőt</span><span class="adv-en">Breed all the animals!</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__dried_ghast.png?v=4" alt="dried_ghast"></td><td><span class="adv-hu">Rendszeresen hidratálj!</span><span class="adv-en">Stay Hydrated!</span></td><td><span class="adv-hu">Rakj egy Kiszáradt Ghast blokkot a vízbe</span><span class="adv-en">Place a Dried Ghast block into water</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__wheat.png?v=4" alt="wheat"></td><td><span class="adv-hu">Romantikus vacsora</span><span class="adv-en">The Parrots and the Bats</span></td><td><span class="adv-hu">Pároztass két állatot</span><span class="adv-en">Breed two animals together</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__note_block.png?v=4" alt="note_block"></td><td><span class="adv-hu">Szülinapi dal</span><span class="adv-en">Birthday Song</span></td><td><span class="adv-hu">Vegyél rá egy nyugtancsot, hogy dobjon tortát egy hangdobozra</span><span class="adv-en">Have an Allay drop a Cake at a Note Block</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__pufferfish_bucket.png?v=4" alt="pufferfish_bucket"></td><td><span class="adv-hu">Taktikai halászat</span><span class="adv-en">Tactical Fishing</span></td><td><span class="adv-hu">Fogj egy halat... horgászbot nélkül!</span><span class="adv-en">Catch a Fish... without a Fishing Rod!</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__fishing_rod.png?v=4" alt="fishing_rod"></td><td><span class="adv-hu">Valami bűzlik</span><span class="adv-en">Fishy Business</span></td><td><span class="adv-hu">Fogj egy halat</span><span class="adv-en">Catch a fish</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__honeycomb.png?v=4" alt="honeycomb"></td><td><span class="adv-hu">Viaszt fel</span><span class="adv-en">Wax On</span></td><td><span class="adv-hu">Viaszolj be egy rézblokkot méhsejttel!</span><span class="adv-en">Apply Honeycomb to a Copper block!</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__stone_axe.png?v=4" alt="stone_axe"></td><td><span class="adv-hu">Viaszt le</span><span class="adv-en">Wax Off</span></td><td><span class="adv-hu">Szedd le a viaszt egy rézblokkról!</span><span class="adv-en">Scrape Wax off of a Copper block!</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__cookie.png?v=4" alt="cookie"></td><td><span class="adv-hu">Vár rád egy jó barát</span><span class="adv-en">You've Got a Friend in Me</span></td><td><span class="adv-hu">Vegyél rá egy nyugtancsot, hogy hozzon neked tárgyakat</span><span class="adv-en">Have an Allay deliver items to you</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__sniffer_egg.png?v=4" alt="sniffer_egg"></td><td><span class="adv-hu">Érdekes illat</span><span class="adv-en">Smells Interesting</span></td><td><span class="adv-hu">Szerezz egy orrontótojást</span><span class="adv-en">Obtain a Sniffer Egg</span></td></tr>
</tbody>
</table>


</details>

---

## Incendium datapack  <small>(40 db)</small>

Az <strong>Incendium</strong> egy Nether-bővítő datapack (Stardust Labs) — új biomok, struktúrák, bossok és kihívások a Netherben.

> <strong>Megjegyzés:</strong> A szerveren jelenleg nincs hozzá resourcepack, ezért a játékban ezek a nevek angolul / fordítási kulcsként jelenhetnek meg. Az alábbi a hivatalos magyar elnevezés.

<details>
<summary><img class="adv-i" src="assets/advancements/framed2/task__crying_obsidian.png?v=4" alt=""> <strong>Általános</strong></summary>


<table>
<thead><tr><th></th><th>Név / Name</th><th>Leírás / Description</th></tr></thead>
<tbody>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__crying_obsidian.png?v=4" alt="crying_obsidian"></td><td><strong><span class="adv-hu">Incendium</span><span class="adv-en">Incendium</span></strong></td><td><span class="adv-hu">Fedezd fel a rémisztő és kifizetődő Incendium Nether-t</span><span class="adv-en">Explore the terrifying, and rewarding, Incendium Nether</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/goal__golden_pickaxe.png?v=4" alt="golden_pickaxe"></td><td><strong><span class="adv-hu">Piglin Fosztogató</span><span class="adv-en">Piglin Pillage</span></strong></td><td><span class="adv-hu">Lopj el némi zsákmányt egy Piglin faluból</span><span class="adv-en">Steal some loot from a Piglin Village</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__golden_boots.png?v=4" alt="golden_boots"></td><td><strong><span class="adv-hu">Furcsa biomok</span><span class="adv-en">Strange Biomes</span></strong></td><td><span class="adv-hu">Látogass el bármelyik Incendium élőhelyre</span><span class="adv-en">Visit any Incendium biome</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/goal__splash_potion.png?v=4" alt="splash_potion"></td><td><strong><span class="adv-hu">Alkímiai kísérletek</span><span class="adv-en">Alchemical Experiments</span></strong></td><td><span class="adv-hu">A piglin kísérletei visszafelé sültek el, ami veszélyes helyzetet eredményezett</span><span class="adv-en">The piglin's experiments backfired leading to a dangerous situation</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__netherite_boots.png?v=4" alt="netherite_boots"></td><td><strong><span class="adv-hu">Lélek kereső</span><span class="adv-en">Soul Searcher</span></strong></td><td><span class="adv-hu">Fedezd fel az összes Incendium élőhelyet</span><span class="adv-en">Discover every single Incendium biome</span></td></tr>
</tbody>
</table>


</details>

<details>
<summary><img class="adv-i" src="assets/advancements/framed2/challenge__chainmail_chestplate.png?v=4" alt=""> <strong>Withered Forest (Hervadt erdő)</strong></summary>


<table>
<thead><tr><th></th><th>Név / Name</th><th>Leírás / Description</th></tr></thead>
<tbody>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__chainmail_chestplate.png?v=4" alt="chainmail_chestplate"></td><td><strong><span class="adv-hu">Szellemírtók</span><span class="adv-en">Ghostbuster</span></strong></td><td><span class="adv-hu">Vegyél fel egy lánc páncélt, és használd a nyugtalan szellem elűzésére</span><span class="adv-en">Put on some chain armor and use it to dispel a restless spirit</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/goal__experience_bottle.png?v=4" alt="experience_bottle"></td><td><strong><span class="adv-hu">Megjelenések</span><span class="adv-en">Apparitions</span></strong></td><td><span class="adv-hu">Ölj meg egy nyugtalan szellemet</span><span class="adv-en">Kill a restless spirit</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__blackstone.png?v=4" alt="blackstone"></td><td><strong><span class="adv-hu">Ősi csatatér</span><span class="adv-en">Ancient Battlefield</span></strong></td><td><span class="adv-hu">Lépj be a Kiszáradt Erdőbe, a Piglinek és a Kiszáradt Csontvázak ősi csataterére</span><span class="adv-en">Enter the Withered Forest, ancestral battleground of the Piglins and Wither Skeletons</span></td></tr>
</tbody>
</table>


</details>

<details>
<summary><img class="adv-i" src="assets/advancements/framed2/task__fire_charge.png?v=4" alt=""> <strong>Quartz Flats (Kvarc-síkság)</strong></summary>


<table>
<thead><tr><th></th><th>Név / Name</th><th>Leírás / Description</th></tr></thead>
<tbody>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__fire_charge.png?v=4" alt="fire_charge"></td><td><strong><span class="adv-hu">Etesd a fenevadat</span><span class="adv-en">Feed the Beast</span></strong></td><td><span class="adv-hu">Etesd meg a Ghastlinget a furcsa kedvenc ételével - tüzes töltetekkel -, hogy rávegye, hogy kövessen téged</span><span class="adv-en">Feed a Ghastling its odd favorite food - fire charges - to toggle it following you</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__quartz_block.png?v=4" alt="quartz_block"></td><td><strong><span class="adv-hu">A padló könnyezik</span><span class="adv-en">The Floor is Tears</span></strong></td><td><span class="adv-hu">Vágj neki a Kvartszakaszok jeges lávátengerének</span><span class="adv-en">Brave the Quartz Flats' frozen lava seas</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/goal__ghast_tear.png?v=4" alt="ghast_tear"></td><td><strong><span class="adv-hu">Ghast Írtó</span><span class="adv-en">Ghast Buster</span></strong></td><td><span class="adv-hu">Ölj meg egy Ghast-ot otthoni területén, a jeges lávatenger felett</span><span class="adv-en">Kill a ghast on its home turf above the frozen lava seas</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__iron_bars.png?v=4" alt="iron_bars"></td><td><strong><span class="adv-hu">Mentőakció</span><span class="adv-en">Rescue Mission</span></strong></td><td><span class="adv-hu">Lépj be a Kvartsztoronyba, a Ghastlingek börtönébe</span><span class="adv-en">Enter the Quartz Tower, the prison of the Ghastlings</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__smooth_quartz.png?v=4" alt="smooth_quartz"></td><td><strong><span class="adv-hu">Pokoli Paradicsom</span><span class="adv-en">Hellish Paradise</span></strong></td><td><span class="adv-hu">Óvakodj a gyönyörű és halálos Kvartszakaszoktól</span><span class="adv-en">Beware the beautiful and deadly Quartz Flats</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/goal__quartz_block.png?v=4" alt="quartz_block"></td><td><strong><span class="adv-hu">Illager menedékhely?</span><span class="adv-en">An Illager Refuge?</span></strong></td><td><span class="adv-hu">Az Illagerek Szentélye talán nem is olyan szent...</span><span class="adv-en">The Illagers' Sanctum might not be so holy...</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__spectral_arrow.png?v=4" alt="spectral_arrow"></td><td><strong><span class="adv-hu">Széf vadász</span><span class="adv-en">Vault Hunter</span></strong></td><td><span class="adv-hu">Szökj be a Sanctum páncélterembe és hallgattasd el az őröket a bányászati fáradtság megszüntetéséhez</span><span class="adv-en">Infiltrate the Sanctum vault and silence its guards to remove Mining Fatigue</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/goal__trapped_chest.png?v=4" alt="trapped_chest"></td><td><strong><span class="adv-hu">Konyha kincse</span><span class="adv-en">Kitchen's Treasure</span></strong></td><td><span class="adv-hu">Keresd meg a rejtett kincset a kvarc konyhában</span><span class="adv-en">Find the hidden treasure in the Quartz Kitchen</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/goal__bone.png?v=4" alt="bone"></td><td><strong><span class="adv-hu">Te bolond!</span><span class="adv-en">You Fool!</span></strong></td><td><span class="adv-hu">Öld meg a csontváz séfet Torte-t, és foszd ki a konyháját</span><span class="adv-en">Kill the skeleton chef Torte and loot his kitchen</span></td></tr>
</tbody>
</table>


</details>

<details>
<summary><img class="adv-i" src="assets/advancements/framed2/challenge__ancient_debris.png?v=4" alt=""> <strong>Volcanic Deltas (Vulkáni delták)</strong></summary>


<table>
<thead><tr><th></th><th>Név / Name</th><th>Leírás / Description</th></tr></thead>
<tbody>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__ancient_debris.png?v=4" alt="ancient_debris"></td><td><strong><span class="adv-hu">Árulkodó magasságok</span><span class="adv-en">Treacherous Heights</span></strong> 🔒</td><td><span class="adv-hu">Bányászd ki a kitéve lévő ősi törmeléket a Vulkáni Delták magasságában</span><span class="adv-en">Mine the exposed ancient debris in the height of the Volcanic Deltas</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__polished_basalt.png?v=4" alt="polished_basalt"></td><td><strong><span class="adv-hu">Pokol tüze egy köpeny</span><span class="adv-en">Hellfire Mantle</span></strong></td><td><span class="adv-hu">Lépj be a kaotikus Vulkáni deltákba</span><span class="adv-en">Enter the chaotic Volcanic Deltas</span></td></tr>
</tbody>
</table>


</details>

<details>
<summary><img class="adv-i" src="assets/advancements/framed2/challenge__netherite_axe.png?v=4" alt=""> <strong>Ash Barrens (Hamu-pusztaság)</strong></summary>


<table>
<thead><tr><th></th><th>Név / Name</th><th>Leírás / Description</th></tr></thead>
<tbody>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__netherite_axe.png?v=4" alt="netherite_axe"></td><td><strong><span class="adv-hu">A hódító</span><span class="adv-en">The Conqueror</span></strong></td><td><span class="adv-hu">Rohanj be egy tiltott kastélyba, és öld meg az összes piglint, aki ott él</span><span class="adv-en">Storm a Forbidden Castle and kill every last piglin living inside</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__crossbow.png?v=4" alt="crossbow"></td><td><strong><span class="adv-hu">A sorsok párharca</span><span class="adv-en">Duel of the Fates</span></strong> 🔒</td><td><span class="adv-hu">Adj egy őrnek a saját orvosságából</span><span class="adv-en">Give a Sentry a taste of its own medicine</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/goal__gilded_blackstone.png?v=4" alt="gilded_blackstone"></td><td><strong><span class="adv-hu">A Piglin király csarnokában</span><span class="adv-en">In the Hall of the Piglin King</span></strong></td><td><span class="adv-hu">Az aranykorban egy nagy király uralkodott ebben a kastélyban. De elárulták, megátkozták és száműzték a királyságából. Ez maradt meg.</span><span class="adv-en">In the Golden Age, a great King ruled this castle. But he was betrayed, cursed, and exiled from his Kingdom. This is what remains.</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__smooth_basalt.png?v=4" alt="smooth_basalt"></td><td><strong><span class="adv-hu">A por leülepszik</span><span class="adv-en">The Dust Settles</span></strong></td><td><span class="adv-hu">Lépj be a Hamu Barlangokba, a Tilos Kastély elfelejtett otthonába</span><span class="adv-en">Enter the Ash Barrens, the forgotten home to the Forbidden Castle</span></td></tr>
</tbody>
</table>


</details>

<details>
<summary><img class="adv-i" src="assets/advancements/framed2/challenge__ender_chest.png?v=4" alt=""> <strong>Toxic Heap (Mérgező halom)</strong></summary>


<table>
<thead><tr><th></th><th>Név / Name</th><th>Leírás / Description</th></tr></thead>
<tbody>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__ender_chest.png?v=4" alt="ender_chest"></td><td><strong><span class="adv-hu">Misztikus Bölcsesség</span><span class="adv-en">Mystic Wisdom</span></strong></td><td><span class="adv-hu">Fedezz fel mindenféle zsákmányt a Pokoli Reaktorban</span><span class="adv-en">Discover every type of loot in a Nether Reactor</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/goal__slime_block.png?v=4" alt="slime_block"></td><td><strong><span class="adv-hu">Pocket Edition Alpha</span><span class="adv-en">Pocket Edition Alpha</span></strong></td><td><span class="adv-hu">Rabold ki a Nether Reaktort</span><span class="adv-en">Loot a Nether Reactor</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__slime_ball.png?v=4" alt="slime_ball"></td><td><strong><span class="adv-hu">Radioaktív</span><span class="adv-en">Radioactive</span></strong></td><td><span class="adv-hu">Lépj be a Mérgező Halom nukleáris pusztaságába</span><span class="adv-en">Enter the nuclear wastelands of the Toxic Heap</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__potion.png?v=4" alt="potion"></td><td><strong><span class="adv-hu">Mérgező személyiség</span><span class="adv-en">Toxic Personality</span></strong></td><td><span class="adv-hu">Mérgező limfától mérgezze magát</span><span class="adv-en">Get poisoned by a toxic slime</span></td></tr>
</tbody>
</table>


</details>

<details>
<summary><img class="adv-i" src="assets/advancements/framed2/challenge__redstone_lamp.png?v=4" alt=""> <strong>Infernal Dunes (Pokoli dűnék)</strong></summary>


<table>
<thead><tr><th></th><th>Név / Name</th><th>Leírás / Description</th></tr></thead>
<tbody>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__redstone_lamp.png?v=4" alt="redstone_lamp"></td><td><strong><span class="adv-hu">Az Élet Határa</span><span class="adv-en">Border of Life</span></strong></td><td><span class="adv-hu">Ölj meg egy Sivatagi Őrlángot a fény és sötétség határán, hogy mindkét zsákmányát megszerezd</span><span class="adv-en">Kill a Desert Blaze on the boundary of light and dark to get both of its drops</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__redstone.png?v=4" alt="redstone"></td><td><strong><span class="adv-hu">Fényérzékeny</span><span class="adv-en">Light-Sensitive</span></strong></td><td><span class="adv-hu">Ölj meg egy Pokoli Dűnéknél őshonos Sivatagi Őrlángot</span><span class="adv-en">Kill one of the odd Desert Blazes native to the Infernal Dunes</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__red_sand.png?v=4" alt="red_sand"></td><td><strong><span class="adv-hu">Darude - Firestorm</span><span class="adv-en">Darude - Firestorm</span></strong></td><td><span class="adv-hu">Éld meg a Pokol Dűnéinek perzselő hőségét</span><span class="adv-en">Experience the blazing heat of the Infernal Dunes</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__elytra.png?v=4" alt="elytra"></td><td><strong><span class="adv-hu">Lángokban kovácsolták</span><span class="adv-en">Forged in Flames</span></strong></td><td><span class="adv-hu">Használd a pokoli tollat, hogy fejleszd az elytrádat egy kovácsasztalnál</span><span class="adv-en">Use the Infernal Feather to upgrade your elytra in a Smithing Table</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__jigsaw.png?v=4" alt="jigsaw"></td><td><strong><span class="adv-hu">Hamuvá vált</span><span class="adv-en">Fallen to Ashes</span></strong></td><td><span class="adv-hu">Éld túl a pokol utolsó varázslatát, és vedd át a jutalmadat</span><span class="adv-en">Survive the Inferno's last spell and claim your reward</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__white_banner.png?v=4" alt="white_banner"></td><td><strong><span class="adv-hu">Őrült mód</span><span class="adv-en">Lunatic Mode</span></strong> 🔒</td><td><span class="adv-hu">Éld túl az Infernó utolsó fázisát páncél nélkül</span><span class="adv-en">Survive the Inferno's final phase with no armor</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/goal__lectern.png?v=4" alt="lectern"></td><td><strong><span class="adv-hu">Túl az izzó parázson</span><span class="adv-en">Beyond the Embers</span></strong></td><td><span class="adv-hu">A szentély... áldozatot követel</span><span class="adv-en">The shrine... demands a sacrifice</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__blaze_powder.png?v=4" alt="blaze_powder"></td><td><strong><span class="adv-hu">Fuss.</span><span class="adv-en">Run.</span></strong> 🔒</td><td><span class="adv-hu">Az Infernót nem lehet megölni. Csak túlélni kell a győzelemhez</span><span class="adv-en">You can't kill the Inferno. Just survive to win</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/goal__nether_star.png?v=4" alt="nether_star"></td><td><strong><span class="adv-hu">Feltámadva a Tűzből</span><span class="adv-en">Risen from Fire</span></strong></td><td><span class="adv-hu">Áldozz fel egy Nethercsillagot az oltáron, hogy megidézd a Lebegő Infernót</span><span class="adv-en">Sacrifice a nether star at an altar to summon the Hovering Inferno</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/goal__totem_of_undying.png?v=4" alt="totem_of_undying"></td><td><strong><span class="adv-hu">Ceci n'est pas un blaze</span><span class="adv-en">Ceci n'est pas un blaze</span></strong></td><td><span class="adv-hu">Olts el egy Csővezeték Őrt</span><span class="adv-en">Extinguish a Pipeline Sentry</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__barrel.png?v=4" alt="barrel"></td><td><strong><span class="adv-hu">A Vízvezetékszerelő Kincse</span><span class="adv-en">Plumber's Plunder</span></strong></td><td><span class="adv-hu">Keresd meg a Csővezeték rejtett kincsét</span><span class="adv-en">Retrieve a Pipeline's hidden treasure</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__hopper.png?v=4" alt="hopper"></td><td><strong><span class="adv-hu">Csalóka Álom</span><span class="adv-en">Pipe Dream</span></strong></td><td><span class="adv-hu">Lépj be egy vezetékbe, de légy óvatos a veszélyes őr-blaze-ekkel</span><span class="adv-en">Enter a pipeline, but beware the dangerous sentry blazes</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__lightning_rod.png?v=4" alt="lightning_rod"></td><td><strong><span class="adv-hu">VÉGTELEN ERŐ!!!</span><span class="adv-en">UNLIMITED POWER!!!</span></strong></td><td><span class="adv-hu">Sérülj meg egy Őr villámcsapásától</span><span class="adv-en">Get hit by a Sentry's lightning attack</span></td></tr>
</tbody>
</table>


</details>

---

## Dungeons & Taverns datapack  <small>(66 db)</small>

A <strong>Dungeons & Taverns</strong> datapack rengeteg új struktúrát, minibosst, kereskedőt és tavernát ad a világhoz. A datapack <strong>nem tartalmaz magyar fordítást</strong>, ezért ezek a nevek és leírások magyar nézetben is angolul jelennek meg.

<details>
<summary><img class="adv-i" src="assets/advancements/framed2/task__barrier.png?v=4" alt=""> <strong>Általános</strong></summary>


<table>
<thead><tr><th></th><th>Név / Name</th><th>Leírás / Description</th></tr></thead>
<tbody>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__barrier.png?v=4" alt="barrier"></td><td><strong><span class="adv-hu">Ezt meg honnan szedted?</span><span class="adv-en">How Did That Get There?</span></strong> 🔒</td><td><span class="adv-hu">Olyan varázslatot szereztél, amit kizárólag belső funkciók használnak. Ezek nem a játékosnak készültek, ezért az inventoryban Bane of Arthropods-ra változnak!</span><span class="adv-en">You've grabbed an enchantment that's used solely for functions. These are not meant for the player, so they turn into Bane of Arthropods inside your inventory!</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__structure_block.png?v=4" alt="structure_block"></td><td><strong><span class="adv-hu">Használd a DnT-t resource packként is!</span><span class="adv-en">Also use DnT as a Resource Pack!</span></strong> 🔒</td><td><span class="adv-hu">A datapack a fordításokhoz és az egyedi item-textúrákhoz resource packként is betölthető.</span><span class="adv-en">Copy DnT into your Resource Pack folder for translations and custom item textures.</span></td></tr>
</tbody>
</table>


</details>

<details>
<summary><img class="adv-i" src="assets/advancements/framed2/task__iron_pickaxe.png?v=4" alt=""> <strong>Adventure (Kaland / struktúrák)</strong></summary>


<table>
<thead><tr><th></th><th>Név / Name</th><th>Leírás / Description</th></tr></thead>
<tbody>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__iron_pickaxe.png?v=4" alt="iron_pickaxe"></td><td><strong><span class="adv-hu">Bányász kényelmetlenség</span><span class="adv-en">Miner Inconvenience</span></strong></td><td><span class="adv-hu">Foglalj el egy Badlands bányász-előőrsöt (Miner Outpost)</span><span class="adv-en">Conquer a Badlands Miner Outpost</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__golden_apple.png?v=4" alt="golden_apple"></td><td><strong><span class="adv-hu">Elsápadó falvak</span><span class="adv-en">Villages Pale in Comparison</span></strong></td><td><span class="adv-hu">Gyógyíts meg egy élőhalott falusit a Pale Residence-ben</span><span class="adv-en">Cure a Zombie Villager within the Pale Residence</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__dark_oak_log.png?v=4" alt="dark_oak_log"></td><td><strong><span class="adv-hu">Modortalan kúria</span><span class="adv-en">The Ill Manored</span></strong></td><td><span class="adv-hu">Látogasd meg az összes Illager- és boszorkány-struktúrát</span><span class="adv-en">Visit all Illager and Witch structures</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__compass.png?v=4" alt="compass"></td><td><strong><span class="adv-hu">Kapcsolatépítés</span><span class="adv-en">Networking</span></strong></td><td><span class="adv-hu">Fedezd fel és használd a térképeket (Chart), hogy minden tavernát meglátogass</span><span class="adv-en">Explore and use Charts to visit all Taverns</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__chiseled_deepslate.png?v=4" alt="chiseled_deepslate"></td><td><strong><span class="adv-hu">Y 0 alatt</span><span class="adv-en">Sub Y 0</span></strong></td><td><span class="adv-hu">Túl mélyre tévedtél, és katakombára (Catacomb) bukkantál</span><span class="adv-en">You Strayed Too Deep and found a Catacomb</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__chiseled_sandstone.png?v=4" alt="chiseled_sandstone"></td><td><strong><span class="adv-hu">Az idő homokja</span><span class="adv-en">Sands of Time</span></strong></td><td><span class="adv-hu">Tárd fel a sivatagi romokat (Desert Ruins)</span><span class="adv-en">Uncover the Desert Ruins</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__iron_axe.png?v=4" alt="iron_axe"></td><td><strong><span class="adv-hu">Kúria-etikett</span><span class="adv-en">Mind Your Manors</span></strong></td><td><span class="adv-hu">Találj meg egy Illager-kúriát (Illager Manor)</span><span class="adv-en">Locate an Illager Manor</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__dark_oak_door.png?v=4" alt="dark_oak_door"></td><td><strong><span class="adv-hu">Mélyen a sötét erdőben</span><span class="adv-en">Deep in the Dark Woodland</span></strong></td><td><span class="adv-hu">Lépj be egy erdei kúriába (Woodland Mansion)</span><span class="adv-en">Enter an Woodland Mansion</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__mossy_stone_bricks.png?v=4" alt="mossy_stone_bricks"></td><td><strong><span class="adv-hu">Buja maradványok</span><span class="adv-en">Lush Leavings</span></strong></td><td><span class="adv-hu">Fedezd fel a dzsungelromokat (Jungle Ruins)</span><span class="adv-en">Discover the Jungle Ruins</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__blue_ice.png?v=4" alt="blue_ice"></td><td><strong><span class="adv-hu">Fagyott maradványok</span><span class="adv-en">Frozen Remnants</span></strong></td><td><span class="adv-hu">Közelítsd meg a Lone Citadelt</span><span class="adv-en">Approach the Lone Citadel</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__pale_oak_door.png?v=4" alt="pale_oak_door"></td><td><strong><span class="adv-hu">Rezidens gonosz</span><span class="adv-en">Residential Evil</span></strong></td><td><span class="adv-hu">Közelítsd meg a Pale Residence-t</span><span class="adv-en">Approach the Pale Residence</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__crossbow.png?v=4" alt="crossbow"></td><td><strong><span class="adv-hu">Betolakodó-riadó</span><span class="adv-en">Intruder Alert</span></strong></td><td><span class="adv-hu">Közelíts meg egy Pillager-előőrsöt (Pillager Outpost)</span><span class="adv-en">Approach a Pillager Outpost</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__polished_deepslate.png?v=4" alt="polished_deepslate"></td><td><strong><span class="adv-hu">Az erő nagy próbája</span><span class="adv-en">A Major Trial Of Strength</span></strong></td><td><span class="adv-hu">Lépj be egy szentélybe (Shrine)</span><span class="adv-en">Enter a Shrine</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__waxed_oxidized_copper_bulb.png?v=4" alt="waxed_oxidized_copper_bulb"></td><td><strong><span class="adv-hu">Az erő nagy próbája+</span><span class="adv-en">A Major Trial Of Strength+</span></strong></td><td><span class="adv-hu">Valami nincs rendben...</span><span class="adv-en">Something is Wrong...</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__packed_ice.png?v=4" alt="packed_ice"></td><td><strong><span class="adv-hu">Ha a tél nem jön el...</span><span class="adv-en">If Winter Doesn't Come...</span></strong></td><td><span class="adv-hu">...Mi megyünk a télhez (Találj egy Stray Fortot)</span><span class="adv-en">...We Will Come to Winter (Find a Stray Fort)</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__ice.png?v=4" alt="ice"></td><td><strong><span class="adv-hu">Jeges látvány</span><span class="adv-en">I-ce Some Strays</span></strong></td><td><span class="adv-hu">Találj egy Stray Outlookot</span><span class="adv-en">Find a Stray Outlook</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__glass_bottle.png?v=4" alt="glass_bottle"></td><td><strong><span class="adv-hu">Megbabonázva</span><span class="adv-en">Bewitched</span></strong></td><td><span class="adv-hu">Látogass meg egy mocsári falut (Swamp Village)</span><span class="adv-en">Visit a Swamp Village</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__cartography_table.png?v=4" alt="cartography_table"></td><td><strong><span class="adv-hu">Biztos menedék</span><span class="adv-en">Safe Haven</span></strong></td><td><span class="adv-hu">Találj menedéket egy tavernában</span><span class="adv-en">Find safety within a Tavern</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__slime_block.png?v=4" alt="slime_block"></td><td><strong><span class="adv-hu">Méregmocsár-rajongók, örvendjetek!</span><span class="adv-en">Poison Swamp Enjoyers Rejoice!</span></strong></td><td><span class="adv-hu">Közelítsd meg a Toxic Lairt</span><span class="adv-en">Approach the Toxic Lair</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__trident.png?v=4" alt="trident"></td><td><strong><span class="adv-hu">Lélegzetelállító</span><span class="adv-en">Breathtaking</span></strong></td><td><span class="adv-hu">Végy egy mély levegőt, és lépj be a Trident Trial Monumentbe</span><span class="adv-en">Take a deep breath and enter the Trident Trial Monument</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__cauldron.png?v=4" alt="cauldron"></td><td><strong><span class="adv-hu">Forr a baj</span><span class="adv-en">Trouble is Brewing</span></strong></td><td><span class="adv-hu">Találj egy boszorkányvillát (Witch Villa)</span><span class="adv-en">Find a Witch Villa</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__diamond_sword.png?v=4" alt="diamond_sword"></td><td><strong><span class="adv-hu">Kazamatamester</span><span class="adv-en">Dungeon Master</span></strong> 🔒</td><td><span class="adv-hu">Ölj meg minden Dungeons and Taverns minibosst egyszer</span><span class="adv-en">Slay each Dungeons and Taverns Miniboss once</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/goal__breeze_rod.png?v=4" alt="breeze_rod"></td><td><strong><span class="adv-hu">Fagyos szellő</span><span class="adv-en">Freezing Breeze</span></strong></td><td><span class="adv-hu">Oltsd ki a Freeze minibosst</span><span class="adv-en">Extinguish the Freeze Miniboss</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/goal__spider_eye.png?v=4" alt="spider_eye"></td><td><strong><span class="adv-hu">Méregtelenített odú</span><span class="adv-en">Detoxified Lair</span></strong></td><td><span class="adv-hu">Irtsd ki a Spider Queen minibosst</span><span class="adv-en">Pest control the Spider Queen Miniboss</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/goal__prismarine_shard.png?v=4" alt="prismarine_shard"></td><td><strong><span class="adv-hu">Mélységesen ősi</span><span class="adv-en">Abysmally Ancient</span></strong></td><td><span class="adv-hu">Győzd le az Ancient Guardian minibosst</span><span class="adv-en">Defeat the Ancient Guardian Miniboss</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__deepslate_emerald_ore.png?v=4" alt="deepslate_emerald_ore"></td><td><strong><span class="adv-hu">Bújócska</span><span class="adv-en">Hide And Seek</span></strong></td><td><span class="adv-hu">Foszd ki egy Illager-rejtekhely (Illager Hideout) zsákmányát</span><span class="adv-en">Relieve an Illager Hideout of its loot</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/goal__filled_map.png?v=4" alt="filled_map"></td><td><strong><span class="adv-hu">Térkép mindenkinek</span><span class="adv-en">Charter to All</span></strong></td><td><span class="adv-hu">Léptess fel egy expert Chart Tradert, majd kapd meg a végső küldetését (Quest)</span><span class="adv-en">Level up an expert Chart Trader, then recieve their final Quest</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__ominous_bottle.png?v=4" alt="ominous_bottle"></td><td><strong><span class="adv-hu">Ouroboros</span><span class="adv-en">Ouroboros</span></strong></td><td><span class="adv-hu">Indíts rajtaütést (Raid) a Pale Residence-ben</span><span class="adv-en">Start a Raid in the Pale Residence</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__filled_map.png?v=4" alt="filled_map"></td><td><strong><span class="adv-hu">Kaland hív</span><span class="adv-en">Call for Adventure</span></strong></td><td><span class="adv-hu">Léptess fel egy kezdő térképészt (Cartographer) egy tavernában, majd kapj egy küldetéstérképet (Quest Chart)</span><span class="adv-en">Level up a novice Cartographer inside a Tavern, then recieve a Quest Chart</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__campfire.png?v=4" alt="campfire"></td><td><strong><span class="adv-hu">Morcos táborozó</span><span class="adv-en">Grumpy Camper</span></strong></td><td><span class="adv-hu">Tisztíts meg egy Illager-tábort (Illager Camp)</span><span class="adv-en">Clear out an Illager Camp</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__spider_eye.png?v=4" alt="spider_eye"></td><td><strong><span class="adv-hu">Pár boszorkánygyülekezet</span><span class="adv-en">Couple of Covens</span></strong></td><td><span class="adv-hu">Lépj be mindkét fajta boszorkánykunyhóba</span><span class="adv-en">Step inside both kinds of Witch Huts</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__cobblestone_wall.png?v=4" alt="cobblestone_wall"></td><td><strong><span class="adv-hu">Rossz szándék</span><span class="adv-en">Ill Intentions</span></strong> 🔒</td><td><span class="adv-hu">Hatolj be egy Illager-kaszárnyába (Illager Barracks)</span><span class="adv-en">Infiltrate an Illager Barracks</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__ominous_bottle.png?v=4" alt="ominous_bottle"></td><td><strong><span class="adv-hu">Előhírnök</span><span class="adv-en">Harbinger</span></strong> 🔒</td><td><span class="adv-hu">Jön a hűbéruruk</span><span class="adv-en">Their Liege is coming</span></td></tr>
</tbody>
</table>


</details>

<details>
<summary><img class="adv-i" src="assets/advancements/framed2/goal__chiseled_polished_blackstone.png?v=4" alt=""> <strong>Nether</strong></summary>


<table>
<thead><tr><th></th><th>Név / Name</th><th>Leírás / Description</th></tr></thead>
<tbody>
<tr><td><img class="adv-i" src="assets/advancements/framed2/goal__chiseled_polished_blackstone.png?v=4" alt="chiseled_polished_blackstone"></td><td><strong><span class="adv-hu">Bástyák bástyája</span><span class="adv-en">Bastion of Bastions</span></strong></td><td><span class="adv-hu">Találj meg egy Piglin Donjont</span><span class="adv-en">Locate a Piglin Donjon</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__polished_blackstone.png?v=4" alt="polished_blackstone"></td><td><strong><span class="adv-hu">A rablás</span><span class="adv-en">The Heist</span></strong></td><td><span class="adv-hu">Sétálj be egy Hamletbe</span><span class="adv-en">Walk into an Hamlet</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__chiseled_nether_bricks.png?v=4" alt="chiseled_nether_bricks"></td><td><strong><span class="adv-hu">Beton csarnokok</span><span class="adv-en">Concrete Halls</span></strong></td><td><span class="adv-hu">Botolj bele egy Nether Keepbe</span><span class="adv-en">Stumble upon a Nether Keep</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__skeleton_skull.png?v=4" alt="skeleton_skull"></td><td><strong><span class="adv-hu">Koponyagyűjtő</span><span class="adv-en">Skull Collector</span></strong></td><td><span class="adv-hu">Fedezd fel mind a 4 Nether Towert, a Nether Portot, a Nether-erődöt, a Nether Keepet és a Sealing Hallst</span><span class="adv-en">Explore all 4 Nether Towers, Nether Port, Nether Fortress, Nether Keep, and Sealing Halls</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__nether_gold_ore.png?v=4" alt="nether_gold_ore"></td><td><strong><span class="adv-hu">Aranyásó piglinek</span><span class="adv-en">Prospigtors</span></strong></td><td><span class="adv-hu">Fedezz fel egy Piglin-tábort (Camp) vagy -kolóniát (Colony)</span><span class="adv-en">Discover a Piglin Camp or Colony</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__gilded_blackstone.png?v=4" alt="gilded_blackstone"></td><td><strong><span class="adv-hu">Arany alapok</span><span class="adv-en">Grounds for Gold</span></strong></td><td><span class="adv-hu">Lopózz be egy Piglin Outstationbe, hogy megtaláld a Vaultját</span><span class="adv-en">Sneak into an Piglin Outstation to find it's Vault</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__piglin_head.png?v=4" alt="piglin_head"></td><td><strong><span class="adv-hu">Disznóvadászat</span><span class="adv-en">Hog Hunt</span></strong></td><td><span class="adv-hu">Fedezz fel egy Piglin Campet, Piglin Outstationt, Hamletet és Donjont</span><span class="adv-en">Explore a Piglin Camp, Piglin Outstation, Hamlet and Donjon</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__red_nether_bricks.png?v=4" alt="red_nether_bricks"></td><td><strong><span class="adv-hu">Magma-kikötő</span><span class="adv-en">Port o' Magma</span></strong></td><td><span class="adv-hu">Közelíts meg egy Nether Portot</span><span class="adv-en">Approach a Nether Port</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/goal__dried_ghast.png?v=4" alt="dried_ghast"></td><td><strong><span class="adv-hu">Bordák és könnyek, míg kész nem lesz</span><span class="adv-en">Ribs and Tears until it's Done</span></strong></td><td><span class="adv-hu">Élvezd a Ghast-vadászatot, miközben feltárod a Sealing Hallst</span><span class="adv-en">Enjoy Ghast hunting while uncovering the Sealing Halls</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/goal__bone_block.png?v=4" alt="bone_block"></td><td><strong><span class="adv-hu">Csontzúzó</span><span class="adv-en">Bone Crusher</span></strong></td><td><span class="adv-hu">Látogasd meg mind a 4 Nether Skeleton Towert</span><span class="adv-en">Visit all 4 Nether Skeleton Towers</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__golden_chestplate.png?v=4" alt="golden_chestplate"></td><td><strong><span class="adv-hu">Divatkatasztrófa</span><span class="adv-en">Fashion Disaster</span></strong></td><td><span class="adv-hu">Vedd rá egy Netherite Piglint, hogy újragondolja az élete döntéseit</span><span class="adv-en">Cause a Netherite Piglin to rethink their life choices</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__powder_snow_bucket.png?v=4" alt="powder_snow_bucket"></td><td><strong><span class="adv-hu">Hűsölj le</span><span class="adv-en">Cool Off</span></strong></td><td><span class="adv-hu">Fürödj porhóban (Powder Snow) egy Nether Keepen belül</span><span class="adv-en">Bathe in Powder Snow while in a Nether Keep</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__ominous_trial_key.png?v=4" alt="ominous_trial_key"></td><td><strong><span class="adv-hu">Ghastirtók!</span><span class="adv-en">Ghastbuster!</span></strong></td><td><span class="adv-hu">Nyisd ki a Sealing Halls Boss Vaultját, hogy bizonyítsd a Ghast-vadász tudásod</span><span class="adv-en">Unlock the Sealing Halls' Boss Vault to prove your Ghast hunting skills</span></td></tr>
</tbody>
</table>


</details>

<details>
<summary><img class="adv-i" src="assets/advancements/framed2/task__end_portal_frame.png?v=4" alt=""> <strong>The End</strong></summary>


<table>
<thead><tr><th></th><th>Név / Name</th><th>Leírás / Description</th></tr></thead>
<tbody>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__end_portal_frame.png?v=4" alt="end_portal_frame"></td><td><strong><span class="adv-hu">Kémszem</span><span class="adv-en">Spied Eye</span></strong></td><td><span class="adv-hu">Hívd ki az End Castle-t</span><span class="adv-en">Challenge the End Castle</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__end_rod.png?v=4" alt="end_rod"></td><td><strong><span class="adv-hu">Fény a játék végén</span><span class="adv-en">The Light at the End of the Game</span></strong></td><td><span class="adv-hu">Találj meg egy End Lighthouse-t</span><span class="adv-en">Locate an End Lighthouse</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/task__shulker_box.png?v=4" alt="shulker_box"></td><td><strong><span class="adv-hu">Úton</span><span class="adv-en">In Transit</span></strong></td><td><span class="adv-hu">Lépj fel egy Lone End Shipre</span><span class="adv-en">Step onto a Lone End Ship</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__phantom_membrane.png?v=4" alt="phantom_membrane"></td><td><strong><span class="adv-hu">Félsz a magasságtól?</span><span class="adv-en">Afraid of Heights?</span></strong></td><td><span class="adv-hu">Öld meg az End Castle Haunting minibossát</span><span class="adv-en">Slay the End Castle's Haunting Miniboss</span></td></tr>
</tbody>
</table>


</details>

<details>
<summary><img class="adv-i" src="assets/advancements/framed2/challenge__lectern.png?v=4" alt=""> <strong>Story (Könyvtáros kereskedők)</strong></summary>


<table>
<thead><tr><th></th><th>Név / Name</th><th>Leírás / Description</th></tr></thead>
<tbody>
<tr><td><img class="adv-i" src="assets/advancements/framed2/challenge__lectern.png?v=4" alt="lectern"></td><td><strong><span class="adv-hu">Könyvmoly</span><span class="adv-en">Bookworm</span></strong></td><td><span class="adv-hu">Fedezd fel az összes titkos könyvtáros-kereskedést (Secret Librarian Trade) a struktúrákban, majd kereskedj az exkluzív könyveikért</span><span class="adv-en">Discover all of the Secret Librarian Trades from structures, then trade for their exclusive books</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/goal__enchanted_book.png?v=4" alt="enchanted_book"></td><td><strong><span class="adv-hu">A homok papirusza</span><span class="adv-en">Papyrus of the Sands</span></strong></td><td><span class="adv-hu">Léptess fel egy kezdő könyvtárost (Librarian) a Desert Ruinsben, majd kereskedj az exkluzív könyvéért</span><span class="adv-en">Level up a novice Librarian in the Desert Ruins, then trade for their exclusive book</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/goal__enchanted_book.png?v=4" alt="enchanted_book"></td><td><strong><span class="adv-hu">Az Űr feljegyzései</span><span class="adv-en">Records of the Void</span></strong></td><td><span class="adv-hu">Léptess fel egy kezdő könyvtárost (Librarian) az End Castle-ben, majd kereskedj az exkluzív könyvéért</span><span class="adv-en">Level up a novice Librarian in the End Castle, then trade for their exclusive book</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/goal__enchanted_book.png?v=4" alt="enchanted_book"></td><td><strong><span class="adv-hu">Az Illagerek titkai</span><span class="adv-en">Secrets of the Illager</span></strong></td><td><span class="adv-hu">Léptess fel egy kezdő könyvtárost (Librarian) egy Illager Hideoutban vagy Manorban, majd kereskedj az exkluzív könyvéért</span><span class="adv-en">Level up a novice Librarian in an Illager Hideout or Manor, then trade for their exclusive book</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/goal__enchanted_book.png?v=4" alt="enchanted_book"></td><td><strong><span class="adv-hu">A dzsungel tudása</span><span class="adv-en">Knowledge of the Jungle</span></strong></td><td><span class="adv-hu">Léptess fel egy kezdő könyvtárost (Librarian) a Jungle Ruinsben, majd kereskedj az exkluzív könyvéért</span><span class="adv-en">Level up a novice Librarian in the Jungle Ruins, then trade for their exclusive book</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/goal__enchanted_book.png?v=4" alt="enchanted_book"></td><td><strong><span class="adv-hu">A hó könyvei</span><span class="adv-en">Books of the Snow</span></strong></td><td><span class="adv-hu">Léptess fel egy kezdő könyvtárost (Librarian) a Lone Citadelben, majd kereskedj az exkluzív könyvéért</span><span class="adv-en">Level up a novice Librarian in the Lone Citadel, then trade for their exclusive book</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/goal__enchanted_book.png?v=4" alt="enchanted_book"></td><td><strong><span class="adv-hu">Az erőd kötetei</span><span class="adv-en">Volumes of the Fortress</span></strong></td><td><span class="adv-hu">Léptess fel egy kezdő könyvtárost (Librarian) a Nether Keepben, majd kereskedj az exkluzív könyvéért</span><span class="adv-en">Level up a novice Librarian in the Nether Keep, then trade for their exclusive book</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/goal__enchanted_book.png?v=4" alt="enchanted_book"></td><td><strong><span class="adv-hu">A kikötő naplói</span><span class="adv-en">Logs of the Port</span></strong></td><td><span class="adv-hu">Léptess fel egy kezdő könyvtárost (Librarian) a Nether Portban, majd kereskedj az exkluzív könyvéért</span><span class="adv-en">Level up a novice Librarian in the Nether Port, then trade for their exclusive book</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/goal__enchanted_book.png?v=4" alt="enchanted_book"></td><td><strong><span class="adv-hu">A kísértettek szójegyzékei</span><span class="adv-en">Glossaries of the Haunted</span></strong></td><td><span class="adv-hu">Léptess fel egy kezdő könyvtárost (Librarian) a Pale Residence-ben, majd kereskedj az exkluzív könyvéért</span><span class="adv-en">Level up a novice Librarian in the Pale Residence, then trade for their exclusive book</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/goal__enchanted_book.png?v=4" alt="enchanted_book"></td><td><strong><span class="adv-hu">Az aranyozottak jelentései</span><span class="adv-en">Reports of the Gilded</span></strong></td><td><span class="adv-hu">Léptess fel egy kezdő könyvtárost (Librarian) a Piglin Donjonban, majd kereskedj az exkluzív könyvéért</span><span class="adv-en">Level up a novice Librarian in the Piglin Donjon, then trade for their exclusive book</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/goal__enchanted_book.png?v=4" alt="enchanted_book"></td><td><strong><span class="adv-hu">A zokogók fóliánsai</span><span class="adv-en">Tomes of the Weeping</span></strong></td><td><span class="adv-hu">Léptess fel egy kezdő könyvtárost (Librarian) a Sealing Hallsben, majd kereskedj az exkluzív könyvéért</span><span class="adv-en">Level up a novice Librarian in the Sealing Halls, then trade for their exclusive book</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/goal__enchanted_book.png?v=4" alt="enchanted_book"></td><td><strong><span class="adv-hu">A mocsarak varázsigéi</span><span class="adv-en">Spells of the Swamp</span></strong></td><td><span class="adv-hu">Léptess fel egy kezdő könyvtárost (Librarian) a Toxic Lairben, majd kereskedj az exkluzív könyvéért</span><span class="adv-en">Level up a novice Librarian in the Toxic Lair, then trade for their exclusive book</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/goal__enchanted_book.png?v=4" alt="enchanted_book"></td><td><strong><span class="adv-hu">A vándor lapjai</span><span class="adv-en">Pages of the Wanderer</span></strong></td><td><span class="adv-hu">Léptess fel egy kezdő könyvtárost (Librarian) egy Shrine-ban, Shrine Towerben vagy Bunkerben; majd kereskedj az exkluzív könyvéért</span><span class="adv-en">Level up a novice Librarian in a Shrine, Shrine Tower, or Bunker; then trade for their exclusive book</span></td></tr>
<tr><td><img class="adv-i" src="assets/advancements/framed2/goal__enchanted_book.png?v=4" alt="enchanted_book"></td><td><strong><span class="adv-hu">A boszorkánygyülekezet tekercsei</span><span class="adv-en">Scrolls of the Coven</span></strong></td><td><span class="adv-hu">Léptess fel egy kezdő könyvtárost (Librarian) a Witch Villában, majd kereskedj az exkluzív könyvéért</span><span class="adv-en">Level up a novice Librarian in the Witch Villa, then trade for their exclusive book</span></td></tr>
</tbody>
</table>


</details>
