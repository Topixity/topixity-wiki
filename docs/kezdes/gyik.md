# Gyakran Ismételt Kérdések (GYIK)

## Általános

??? question "Milyen Minecraft verzió kell?"
    A szerver Java 1.20.x+ (1.21.x ajánlott) és Bedrock-ra is működik. ViaVersion fordítja a régebbi/újabb klienseket. **Legjobb élmény: legújabb stable verzió.**

??? question "Ingyen lehet játszani?"
    **Igen**, a szerver alapból ingyenes. A webshopban opcionális rangokat és kozmetikai cuccokat lehet vásárolni.

??? question "Crackelt fiókkal lehet?"
    Igen, az nLogin ezt kezeli. **DE** azt javasoljuk hogy eredeti fiókkal csatlakozz a biztonság miatt.

??? question "Hány szerver van?"
    Több — SMP, PVP (és további közeljövőben). A szerverek közt a `/lobby` paranccsal vagy menün keresztül lehet váltani.

## Számlázás / vásárlás

??? question "Hol vásárolhatok rangot?"
    [shop.topixity.hu](https://shop.topixity.hu) — kártya, PayPal, SMS, Bankátutalás. Részletek: [Webshop](../webshop/index.md).

??? question "Mennyibe kerül a Bronze/Golden/Ultimate rang?"
    Lásd [Rangok összehasonlítás](../rangok/osszehasonlitas.md). Bronze 1999 Ft / 30 nap, Golden 3999 Ft, Ultimate 4999 Ft.

??? question "Mi történik ha lejár a rangom?"
    Visszakapod a Játékos rangod, **DE** a területek, ec items, ec shopok megmaradnak. Csak a home-ok közül vesznek el (1 marad meg).

## Játékmenet

??? question "Hogyan védek le területet?"
    `/lands menu` → New Land → adj nevet → kattints a chunkokra. Részletek: [Lands tutorial](../lands/tutorial.md).

??? question "Hogyan tudok hazatelepülni?"
    `/home <név>` (előzőleg `/sethome <név>`-vel létrehoznod kell). Default 1, Bronze 2, Golden 3, Ultimate 5.

??? question "Honnan tudok pénzt szerezni?"
    - `/reward` daily — kis összeg + cuccok
    - Óránkénti payout (passzív bevétel, magasabb rangnál több)
    - `/quests` — daily questek
    - Játékosok közt eladás: `/ah` (auction), ChestShop, /vshop
    - Részletek: [Pénzkeresés](../jutalmak/penz.md)

??? question "Hogyan kezdhetek el AuraSkill szintezni?"
    Csak játssz! A skill-ek **automatikusan szintet lépnek** ahogy a megfelelő tevékenységeket csinálod (mining → kőbányászás, fishing → halászás, stb.). Részletek: [AuraSkills](../auraskills/index.md).

??? question "Mi az a /buy?"
    Egy in-game webshop GUI ami a webshopra mutat. `/buy` → grafikus menüben látod a megvásárolható dolgokat. **A vásárlás a webshopon keresztül történik.**

## Hibák

??? question "Nem tudok belépni — „Connection refused"
    Ellenőrizd hogy a `play.topixity.hu` IP működik-e (`ping play.topixity.hu`). Ha igen, kérdezz Discordon a `#support`-ban — lehet karbantartás.

??? question "Lefagy a játékom belépéskor"
    Próbálj **alacsonyabb render distance-t** (5-8). Ha a probléma marad, frissítsd a Java-t és a Minecraft-ot. Ha még mindig fagy, írj Discordon.

??? question "Magas ping (200+)"
    A szerver Magyarországon van. 30-100ms a normális. 200+ esetén:
    - VPN-t használsz? Kapcsold ki
    - WiFi-n vagy? Próbáld kábellel
    - ISP probléma — futtass `tracert play.topixity.hu` és küldd Discordra

??? question "Elveszett az itemem!"
    - Halál esetén nézd meg a sírládát (AxGraves)
    - Ha bug-ot gondolsz, **használj `/bugreport`-ot** vagy nyiss Discord ticketet
    - **Ne dupeolj** és ne fogadj el dupeolt itemet — ban!

??? question "Banoltak — most mi van?"
    Discord `#ban-appeal` csatorna — írj egy ticket-et. Az admin csapat áttekinti és visszajelez.

## Discord

??? question "Hogyan linkelem a Discord-om?"
    Részletek: [Discord linkelés](../discord/linkeles.md). Röviden: in-game `/discord` → kapsz egy kódot → írj a Topixity botnak Discordon.

??? question "Mi van ha nem fogadom a Discord ticket-et?"
    - Ellenőrizd hogy a Topixity szerveren vagy
    - Ellenőrizd hogy a Topixity botnak megengedted a DM-et: User Settings → Privacy → Allow DM from server members
