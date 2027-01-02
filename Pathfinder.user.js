// ==UserScript==
// @name         MWI • Labyrinth exit guide
// @namespace    local.mwi.exitguide
// @version      1.8.2
// @description  Pathfinder uses Toolasha's Lab Sim to show room odds, suggest routes and skips, and compare gear and Labyrinth boosts.
// @match        https://www.milkywayidle.com/*
// @match        https://milkywayidle.com/*
// @match        https://www.milkywayidlecn.com/*
// @match        https://milkywayidlecn.com/*
// @run-at       document-idle
// @grant        none
// @noframes
// @homepageURL  https://github.com/jackbuch/pathfinder
// @updateURL    https://raw.githubusercontent.com/jackbuch/pathfinder/main/Pathfinder.meta.js
// @downloadURL  https://raw.githubusercontent.com/jackbuch/pathfinder/main/Pathfinder.user.js
// ==/UserScript==

(() => {
  'use strict';
  const plans = {"keys":["salamander","dryad","siren","mimic","frost_sniper","pyre_hunter","shadow_archer","cyclops","giant_mantis","giant_scorpion","milking","foraging","woodcutting","cheesesmithing","crafting","tailoring","cooking","brewing","alchemy","enhancing"],"monsters":["salamander","dryad","siren","mimic","frost_sniper","pyre_hunter","shadow_archer","cyclops","giant_mantis","giant_scorpion"],"cuts":[[234,248,250,298,247,247,254,278,309,281,213,212,234,222,254,213,202,204,203,201],[239,259,255,306,260,258,268,284,314,286,214,212,235,222,254,214,204,206,205,202]],"now":[[891818,893636,885455,847273,837273,840000,795455,798182,778182,749091,739091,720000,691818,683636,721818,678182,672727,630909,639091,590000,577667,557000,550000,539333,506333,465333,462000,444000,431667,395333,376333,366667,344000,340333,325667,294667,275333,275000,249333,242667,222667,213667,169667,157667,157333,127000,114333,103667,91000,78000,71000,60333,61333,56667,40667,39000,35667,27667,24000,23667,18667,15333,12667,12000,9000,9091,5455,11818,5455,5455,4545,2727,3636,1818,2727,0,1818,0,0,0,3125,3125,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[996875,1000000,993750,993750,993750,996875,990625,996875,990625,996875,990625,993750,981250,982727,980909,969091,970909,970909,963636,942727,938182,947273,930000,921818,900909,907273,877273,867273,866364,837273,812727,796364,794545,760000,728333,715667,665333,658667,642333,594667,570000,547333,504667,486667,458667,410333,366000,342000,322667,290000,269000,238000,231000,209000,162000,149667,130333,123000,105333,92333,74000,63000,60667,55667,42667,39000,23333,24333,19667,16667,7667,8333,10667,6667,2333,2667,4333,1000,1667,1818,0,909,3636,0,0,909,0,0,0,909,0,909,0,0,0,0,0,0,0,0],[996875,993750,996875,990625,993750,987500,984375,984375,975000,978125,987500,984375,981250,953125,968750,949091,951818,939091,930909,930000,915455,909091,904545,885455,860909,858182,829091,816364,815455,784545,744545,759091,753636,710000,704545,678182,663000,625667,621333,576667,556000,517333,502000,467000,464000,443667,422333,391333,357000,324333,326667,294000,259333,238667,202000,179000,154667,136667,115667,102667,90000,78333,59000,61000,52000,51333,38667,35333,24000,18000,20667,13000,11667,12000,10333,9333,6333,4333,4333,2667,1667,0,0,1818,909,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,996875,1000000,996875,993750,987500,987500,981250,996875,987500,981250,984375,975000,984375,984375,984375,978125,968750,962727,944545,912727,910000,880000,933636,931818,941818,877273,859091,801818,840000,856364,836364,867273,850000,835455,707273,721818,815455,747273,721667,634000,632333,628000,664667,553333,466333,499667,427000,460000,503333,458000,461333,427333,444667,284333],[1000000,1000000,1000000,1000000,996875,996875,990625,1000000,1000000,990625,987500,987500,990000,988182,975455,978182,976364,971818,963636,959091,950909,945455,936364,930000,916364,897273,900000,877273,853636,820909,818182,800909,769091,742333,714667,694000,678000,640667,611000,569667,552333,517000,477333,459000,421667,374667,357667,345667,295333,268000,241000,232000,197333,163000,159000,144333,129333,106333,91333,79333,77000,60333,53000,48667,35000,26000,24667,19000,14000,14667,8667,9000,7333,4667,4333,3667,3667,3000,909,3636,1818,909,0,909,0,0,909,0,0,0,0,0,0,0,0,0,0,0,0,0],[1000000,1000000,1000000,1000000,996875,1000000,1000000,1000000,993750,993750,993750,1000000,990909,983636,986364,983636,973636,972727,970909,963636,941818,943636,938182,916364,889091,897273,860909,857273,842727,826364,804545,798182,779091,723000,721333,673667,639667,620667,589000,550667,531000,507667,471667,446667,395667,365333,332333,306000,272333,261667,222000,196000,168667,154333,135333,115667,105333,74333,73000,62333,52667,44667,32667,34000,22667,17667,17333,11000,7333,6667,5000,5000,4333,5667,1667,2667,1667,1333,1818,1818,909,0,909,909,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,996875,1000000,1000000,1000000,1000000,996875,993750,993750,996875,990625,990625,989091,983636,983636,982727,968182,960000,968182,956364,942727,940909,930000,934545,912727,898182,896364,869091,866364,831818,814545,791818,755455,726333,707000,663000,645000,612333,581667,565333,540000,507667,470333,447667,414333,392000,345000,328000,294000,255000,255000,227000,207667,182667,150000,143667,125667,100333,103667,88000,63667,59000,50000,36000,32333,23667,22333,22000,19333,17333,8000,10667,4000,3000,3667,2667,2000,1333,909,0,0,909,1818,0,0,0,0,0,0,0,0,0,0],[993750,1000000,996875,993750,993750,993750,993750,1000000,990625,993750,993750,987500,996875,996875,996875,981250,984375,987500,984375,984375,971875,978125,959375,971875,962500,987500,971875,962500,946875,971875,953125,937500,928125,943750,943750,943750,934375,925000,928125,925000,875000,890625,862500,875455,858182,853636,840909,840000,823636,810000,798182,788182,779091,764545,722727,726364,703636,692727,710909,693636,644545,607273,584545,617273,571333,546667,521333,503333,505000,480667,458667,457667,415333,405000,375667,370000,365667,330333,296000,294667,260000,244667,246333,218000,214000,201667,191000,175667,155333,149000,139667,130667,122000,110667,105000,98667,86000,71000,67333,68000],[1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,996875,1000000,1000000,1000000,1000000,1000000,1000000,996875,1000000,1000000,1000000,1000000,996875,1000000,1000000,993750,996875,987500,993750,981250,1000000,990625,990625,984375,978125,978125,990625,971875,987500,965625,965625,975000,962500,965625,931250,934375,959375,931250,921875,934375,909375,906250,900000,912500,893750,881250,887500,853636,821818,825455,831818,806364,779091,790000,767273,760000,756364,722727,719091,711818,672727,653636,656364,626364,623636,580909,559091,574545,526667,514333,511667,493000,476333],[993750,996875,1000000,1000000,996875,987500,990625,1000000,993750,993750,993750,993750,993750,993750,987500,975000,971875,971875,987500,959375,978125,978125,953125,956250,962500,925000,962500,931250,950000,912500,925000,943750,921875,906250,912500,893750,890625,903125,881250,862500,846875,834375,815625,775000,796875,787500,822727,769091,756364,771818,751818,754545,744545,730000,719091,698182,680909,681818,645455,638182,629091,635455,611818,608182,560909,530909,543636,501333,505333,503000,464667,469333,440333,426667,410333,406000,379333,364667,352333,343333,324333,318000,308000,279333,268667,255667,242333,220667,235333,205333,194667,189000,185000,173333,151667,145000,146333,134333,107667,119667],[763789,741273,717542,692641,666631,639587,611602,582780,553243,523125,492574,461748,334208,305721,278031,251287,225631,201188,178070,156373,136173,117524,100461,84996,71122,58806,48000,38635,30627,12569,9353,6811,4843,3353,2253,1463,915,547,310,165,82,37,16,16,16,16,16,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[755825,732868,708709,683401,657010,629616,601316,572222,542460,412051,382233,352784,323870,295653,268287,241919,216685,192707,170091,148925,129278,111197,94709,79820,66511,54745,44467,19581,15030,11327,8365,6041,4256,2916,1937,1241,764,449,249,130,62,27,16,16,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[993415,991962,990231,988180,985760,982919,979598,975734,971260,966101,960182,953419,945729,937024,927217,916219,903943,836643,816916,795611,772718,748247,722228,694711,665771,635507,604043,571527,538130,504047,469493,434703,399923,365411,331432,298250,266122,164819,141274,119695,100145,82654,67212,53775,42264,32571,24561,18076,12946,8991,6029,3882,2385,1386,754,378,171,46,46,46,46,46,46,46,46,46,46,46,46,46,46,46,46,46,46,46,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,4,4,4,4],[916041,904936,892768,879493,865072,849473,832674,814659,795424,774975,753332,730525,706597,681607,655626,628737,601039,572643,414593,385980,357758,330070,303054,276840,251552,227300,204185,182294,161696,142448,124590,108142,93112,79488,67243,56338,46716,38313,31052,11155,8542,6438,4769,3466,2467,1717,1165,768,491,302,179,101,54,27,12,5,3,3,3,3,3,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[999988,999983,999976,999967,999955,999939,999917,999889,999852,999804,999138,998899,998600,998231,997777,997221,996544,995724,994737,993553,992143,990468,988492,986169,983454,980293,976632,972412,967568,962036,955745,948626,940605,931609,921566,910406,826795,807439,786723,764657,741264,716586,690679,663619,635496,606418,576512,545916,514788,483293,451610,419925,388430,357320,326787,297022,268204,240506,214083,189073,165596,143748,123599,57122,46749,37773,30101,23630,18251,13849,10306,7507,5340,3699,2488,1618,1013,606,345,185,92,42,25,25,25,25,25,25,25,5,5,5,5,5,5,5,5,5,5,5],[782476,761260,738867,596395,568616,540345,511709,482839,453876,424962,396243,367864,339967,312694,286177,260542,235905,212370,190029,168958,149219,130857,113900,53673,44870,37153,30452,24690,19788,15663,12235,9420,7142,5324,3897,2795,1962,1343,895,579,362,217,125,17,8,4,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[374857,347678,321058,295120,269981,245747,222516,200375,179398,159646,81396,69953,59663,50478,42345,35204,28989,23631,19055,15189,11958,9290,7115,5365,3978,2896,2067,1442,982,202,125,74,42,23,12,6,3,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[430382,402469,374857,347678,321058,295120,269981,245747,222516,200375,179398,159646,141165,123988,59663,50478,42345,35204,28989,23631,19055,15189,11958,9290,7115,5365,3978,2896,2067,1442,982,651,419,74,42,23,12,6,3,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[397307,369765,342680,316178,290381,265402,241347,218313,196383,175630,156111,79179,67953,57872,48887,40944,33980,27930,22722,18284,14542,11421,8850,6759,5081,3755,2724,1936,1346,912,186,114,67,38,20,10,5,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[329891,310972,292522,274575,257163,240312,224047,208389,193354,178957,165206,152109,139669,127886,116757,106275,96433,87218,78618,70617,63197,56339,50022,44224,38923,34095,29715,25758,22200,19016,16180,13669,11457,9521,7838,6385,5142,4087,3201,2465,1861,1374,987,686,457,360,360,360,360,360,360,360,360,360,360,360,360,360,360,360,360,360,360,360,360,360,360,360,360,360,360,360,360,360,360,360,360,360,360,360,360,360,360,360,360,360,360,360,360,360,360,360,360,360,360,360,360,360,360,360]],"max":[[952667,954000,931333,936000,913333,906000,896667,888667,892667,855333,835333,842667,817333,795333,784667,782667,753947,748158,723158,711579,683158,655263,647632,640000,606842,563158,570789,560263,518421,499474,486053,478684,468421,430000,414474,372368,384737,352368,326053,318421,305000,297895,262368,244737,242105,228947,210526,198947,192632,182632,165000,151053,150000,130789,100789,92895,91316,77632,70263,67368,58421,51053,46842,43421,35526,34000,26667,20000,28000,19333,21333,14667,6667,12000,10667,7333,8667,9333,2667,6000,4667,7333,2000,0,2500,2500,2500,2500,0,2500,0,0,0,0,0,0,0,0,0,0],[1000000,1000000,1000000,1000000,1000000,997500,997500,997500,995000,1000000,997500,990000,995000,995000,990000,985000,990000,985000,988000,988000,980667,983333,976000,972667,968667,964000,952000,947333,934000,937333,918667,912000,914667,893333,890000,864000,847105,835526,813947,812895,782632,769211,746053,721316,714737,674474,659737,631842,604474,586316,559737,525000,497895,473421,426053,406579,387105,352632,329211,316316,274474,257368,246579,217368,206579,185526,153158,147632,132895,120263,98421,102368,66053,55263,55789,47632,42368,32632,30789,27105,21842,17368,15526,12368,9474,3333,9333,4667,4000,2000,2000,3333,667,667,2000,667,0,0,667,0],[1000000,997500,1000000,1000000,997500,997500,992500,995000,995000,992500,985000,995000,992500,990000,987500,977500,980000,967500,969333,960000,956000,962667,952000,936667,912000,908000,908667,890667,882667,857333,854667,836667,827333,820667,780000,776667,755789,741842,720789,691053,662105,651053,622632,618421,600000,556053,538684,506316,484737,473421,457105,432105,393684,369737,332895,308158,295789,265000,261842,221053,223158,195526,184737,157632,149211,136579,122105,101053,96316,79737,74737,70000,65263,49474,49474,43158,36842,29211,26053,24211,19737,20789,17632,15263,12895,5333,5333,6667,4667,4667,2000,2000,1333,0,1333,0,0,0,0,0],[1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,997500,1000000,997500,997500,995000,1000000,1000000,995000,1000000,995000,997500,1000000,985000,990000,990000,972500,982500,992500,942500,965000,980000,970000,947500,950000,935000,922500,932500,935000,922500,865000,907500,888667,860667,825263,782368,816579,816316,785526,765789,748684,766842,736842,698158,701579,652105,625526,634474,583158,561579,527368,512105,505263,459737],[1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,997500,997500,997500,995000,997500,990000,994667,998000,996667,994000,990667,988000,986000,985333,972667,970000,966667,968000,965333,944667,950667,936000,906667,908667,892632,879211,862895,827895,810000,798421,773684,759474,720000,709474,668684,633158,607895,576316,560526,523947,491053,463421,438684,392632,373947,322895,298421,285000,250263,219737,204211,184737,157632,150000,119474,111053,87105,76579,71579,58421,45789,41053,36316,28684,25789,20000,17632,12632,10789,7895,6579,6053,4737,3333,667,1333,1333,0,1333,667,2667,667,667,0,0,0],[1000000,1000000,1000000,997500,1000000,1000000,1000000,1000000,1000000,1000000,997500,1000000,992500,1000000,1000000,997500,1000000,995000,992500,989333,991333,990667,988000,989333,975333,983333,972667,958667,958667,936667,947333,941333,938000,923333,926667,902667,888000,870263,855789,837632,814474,800263,786842,756316,737368,706053,672368,668421,641053,596579,547895,534211,502632,461316,425526,392368,376053,336842,303947,291316,276316,232895,212368,187368,156053,139474,126316,115526,102105,85263,75526,62105,47105,44737,42368,30000,27895,19737,19474,11842,13684,8421,8947,7368,7368,5263,6667,3333,1333,2667,2667,2000,0,0,667,667,0,0,667,0],[1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,997500,1000000,1000000,995000,997333,996667,996000,994667,995333,990667,992000,985333,988667,973333,976667,974667,972667,958667,960667,942667,929333,931333,905789,902895,886842,865526,851579,845526,809474,790789,774211,744474,703421,689211,657105,627895,598421,570526,520526,477895,446053,421316,403158,349474,327895,306842,285526,248947,216053,191053,180000,157105,141316,114737,109474,96579,76053,67105,56053,48684,38421,29737,25263,22368,18421,15789,12368,9211,7632,6579,2895,3333,3333,2000,2667,0],[1000000,992500,1000000,1000000,1000000,995000,987500,995000,997500,1000000,1000000,1000000,997500,990000,990000,987500,995000,995000,985000,985000,985000,990000,985000,970000,990000,980000,982500,975000,977500,970000,957500,957500,955000,947500,935000,927500,920000,957500,930000,930000,897500,925000,895000,895000,885000,902500,880000,851333,871333,834000,852000,819333,806667,793333,765333,759333,774000,726000,731333,718000,720000,692000,665333,637333,632667,624211,616316,588684,579211,572895,558421,529211,508684,492105,485263,465789,445526,427632,405526,392632,379211,376842,354474,328947,315789,299737,284211,278947,246053,228684,229474,216579,194737,177895,160000,149737,148421,134737,122105,124474],[1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,1000000,997500,1000000,1000000,1000000,1000000,1000000,1000000,997500,1000000,997500,997500,997500,1000000,995000,1000000,992500,992500,995000,990000,995000,995000,982500,987500,987500,985000,987500,982500,980000,965000,972500,977500,952500,947500,962500,955000,962500,917500,922500,912500,905000,907500,915000,855000,867500,883333,882667,853947,836053,833158,828947,811579,798684,782632,767105,746316,724474,731842,707105,707105,662368,660789,649737,629474,606316,599211,573947],[997500,992500,1000000,987500,995000,987500,997500,997500,990000,990000,992500,990000,985000,990000,985000,985000,985000,987500,975000,955000,970000,972500,970000,975000,957500,960000,960000,950000,940000,940000,927500,940000,907500,932500,925000,930000,940000,900000,882500,865000,877500,867500,840000,857500,832500,840000,825000,827333,801333,778667,773333,767333,775333,754667,731333,716667,716667,703333,690667,676000,676667,630000,640667,633333,646000,594474,604211,576579,554211,545263,525000,519474,499737,486316,485526,470789,441316,418158,405526,398421,385000,370000,345000,346316,334737,319737,301316,290526,281579,273421,241053,238947,228947,211579,209474,194737,173421,187105,162368,151053],[799286,778353,756083,732498,707637,681555,654321,626027,596777,566694,535918,504603,374559,344315,314680,285831,257937,231156,205633,181497,158858,137804,118400,100687,84682,70376,57736,46708,37213,15730,11763,8608,6151,4279,2889,1885,1183,710,405,217,108,49,21,21,21,21,21,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[755825,732868,708709,683401,657010,629616,601316,572222,542460,412051,382233,352784,323870,295653,268287,241919,216685,192707,170091,148925,129278,111197,94709,79820,66511,54745,44467,19581,15030,11327,8365,6041,4256,2916,1937,1241,764,449,249,130,62,27,16,16,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[995369,994284,992976,991409,989539,987320,984697,981613,978004,973798,968922,963295,956831,949441,941032,931510,920780,861587,843589,823971,802699,779755,755142,728883,701025,671643,640835,608728,575478,541266,506301,470813,435054,399294,363813,328898,294837,186981,161068,137146,115320,95654,78173,62857,49649,38453,29140,21552,15511,10825,7293,4719,2913,1701,929,468,213,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,59,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,6,6,6,6],[916041,904936,892768,879493,865072,849473,832674,814659,795424,774975,753332,730525,706597,681607,655626,628737,601039,572643,414593,385980,357758,330070,303054,276840,251552,227300,204185,182294,161696,142448,124590,108142,93112,79488,67243,56338,46716,38313,31052,11155,8542,6438,4769,3466,2467,1717,1165,768,491,302,179,101,54,27,12,5,3,3,3,3,3,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[999988,999983,999976,999967,999955,999939,999917,999889,999852,999804,999138,998899,998600,998231,997777,997221,996544,995724,994737,993553,992143,990468,988492,986169,983454,980293,976632,972412,967568,962036,955745,948626,940605,931609,921566,910406,826795,807439,786723,764657,741264,716586,690679,663619,635496,606418,576512,545916,514788,483293,451610,419925,388430,357320,326787,297022,268204,240506,214083,189073,165596,143748,123599,57122,46749,37773,30101,23630,18251,13849,10306,7507,5340,3699,2488,1618,1013,606,345,185,92,42,25,25,25,25,25,25,25,5,5,5,5,5,5,5,5,5,5,5],[818771,799326,778596,645437,618132,590081,561401,532222,502682,472930,443118,413403,383944,354901,326429,298679,271795,245911,221148,197615,175402,154586,135222,66111,55540,46211,38058,31003,24963,19851,15575,12045,9171,6865,5045,3634,2560,1759,1177,763,478,288,166,24,12,5,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[422886,394187,365837,337981,310758,284300,258733,234172,210721,188469,99862,86261,73942,62871,53002,44279,36637,30006,24309,19466,15394,12012,9239,6996,5209,3807,2727,1910,1306,279,173,103,59,32,16,8,4,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[480755,451791,422886,394187,365837,337981,310758,284300,258733,234172,210721,188469,167492,147851,73942,62871,53002,44279,36637,30006,24309,19466,15394,12012,9239,6996,5209,3807,2727,1910,1306,868,560,103,59,32,16,8,4,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[446406,417528,388883,360614,332866,305775,279474,254085,229723,206488,184468,97234,83873,71790,60946,51294,42778,35330,28878,23346,18652,14715,11453,8784,6631,4921,3584,2557,1783,1213,256,157,93,53,28,14,7,3,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[343217,323724,304689,286148,268137,250688,233827,217578,201961,186992,172685,159046,146083,133795,122182,111239,100958,91328,82336,73967,66203,59025,52411,46340,40788,35730,31140,26994,23266,19928,16956,14324,12005,9976,8212,6690,5387,4281,3353,2581,1949,1438,1033,718,479,377,377,377,377,377,377,377,377,377,377,377,377,377,377,377,377,377,377,377,377,377,377,377,377,377,377,377,377,377,377,377,377,377,377,377,377,377,377,377,377,377,377,377,377,377,377,377,377,377,377,377,377,377,377,377]]};
  const id = 'mwi-local-exit-guide';
  if (document.getElementById(id)) return;
  const guideVersion = '1.8.2';

  const gridSelector = '[class*="LabyrinthPanel_roomGrid"]';
  const tabSelector = '[class*="LabyrinthPanel_labyrinthTab"]';
  const percent = (p) => (p == null ? '—' : p > 0 && p < 0.001 ? '<0.1%' : +(p * 100).toFixed(1) + '%');
  const coord = (i, n) => 'ABCDEFGH'[i % n] + (1 + Math.floor(i / n));
  const number = (text) => Number(text?.match(/\d+/)?.[0] ?? NaN);
  const icon = (el) => el?.getAttribute('href') || el?.getAttribute('xlink:href') || '';
  const keyName = (text) =>
    text?.split('/').pop().split('#').pop().trim().toLowerCase().replace(/[ -]+/g, '_');
  const nice = (s) => (s || 'Room').replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  const neighbors = (n) =>
    Array.from({ length: n * n }, (_, i) =>
      [i - n, i + n, i % n ? i - 1 : -1, i % n === n - 1 ? -1 : i + 1].filter((j) => j >= 0 && j < n * n),
    );
  const native = { mode: 'sim', min: 0.3, limit: 3, collect: true };
  const automationSelector =
    '[class*="LabyrinthPanel_automationTable"],[class*="LabyrinthPanel_skipThreshold"]';
  // Toolasha owns the player model, kernel pin, compatibility checks and workers.
  function connectToolasha() {
    const tla = window.Toolasha;
    const lab = tla?.Combat?.labyrinthClearRate;
    const data = tla?.Core?.dataManager;
    const sim = tla?.Sim;
    const version = 'Toolasha' + (tla?.version ? ' ' + tla.version : '');
    if (!lab || !data || !sim)
      return { error: 'Waiting for Toolasha. Enable it and reload the game if needed.' };
    try {
      const character = data.characterData;
      const client = data.getInitClientData();
      if (!character?.characterSetting || !client || !data.getSkills()?.length)
        return { error: version + ' · Waiting for character data.' };
      const { combatSimAdapter: adapter, combatSimRunner: runner, kernelService: kernel } = sim;
      if (
        !runner?.runWorkerChunk ||
        !runner.CHANNEL_DEFAULT ||
        !runner.cancelSimulation ||
        !kernel?.prepareKernelRuns ||
        !kernel.kernelMessageFor ||
        !lab.buildLabyrinthPlayerDTO ||
        !adapter?.buildGameDataPayload
      )
        return { error: version + ' · Incompatible Lab Sim interface. Check for updates.' };
      const trials = Number(ui('trials').value) || lab.getConfiguredSimAttempts();
      const crates = lab.getCrateHrids();
      if (!Number.isSafeInteger(trials) || trials < 1 || !Array.isArray(crates))
        return { error: version + ' · Check Lab Sim trials and crates.' };
      return {
        lab,
        data,
        adapter,
        runner,
        kernel,
        version,
        enabled: kernel.isKernelEnabled(),
        trials,
        crates,
        gameVersion: client.gameVersion,
        generation: data.initGeneration,
      };
    } catch {
      return { error: version + ' · Cannot read Lab Sim settings.' };
    }
  }

  function roomProfile(sim, key) {
    const { lab, adapter, runner, data, crates, enabled, trials } = sim;
    const combat = plans.monsters.includes(key);
    const hrid = (combat ? '/monsters/' : '/skills/') + key;
    const loadoutId = combat ? lab.getLabyrinthLoadoutId(hrid) : lab.getSkillingLoadoutId(hrid);
    const loadout = loadoutId
      ? window.Toolasha.Core.loadoutState?.getUsableSnapshotById(loadoutId)?.name || 'Loadout #' + loadoutId
      : 'Equipped gear';
    const profile = { key, hrid, loadout, loadoutId, combat, sim };
    const inputs = [
      data.characterData.character?.id,
      sim.version,
      sim.gameVersion,
      sim.generation,
      loadoutId,
      crates,
    ];
    if (combat) {
      if (!data.characterData.combatUnit) throw new Error('Waiting for combat data.');
      const player = lab.buildLabyrinthPlayerDTO(loadoutId);
      if (!player) throw new Error('Check ' + loadout + ' in Toolasha.');
      const buffs = runner.buildExtraBuffsByPlayer([player], adapter.getCommunityBuffs());
      buffs[player.hrid].push(...lab.getLabyrinthCombatBuffs());
      profile.player = player;
      profile.buffs = buffs;
      inputs.push(player, buffs, enabled, trials);
    } else {
      const base = data.getSkills().find((s) => s.skillHrid === hrid)?.level;
      const metrics = lab.getSkillingMetrics(key, '/action_types/' + key);
      if (!base || !metrics) throw new Error('Check ' + loadout + ' in Toolasha.');
      profile.metrics = metrics;
      profile.base = base;
      if (loadoutId && data.characterData.characterTalismans?.length)
        profile.metrics = savedSkillTalismans(profile, skillEquipment(profile), data.getInitClientData());
      inputs.push(profile.metrics, base);
    }
    // A countdown and accumulated XP change constantly without changing combat stats.
    profile.signature = JSON.stringify(inputs, (k, v) =>
      k === 'remainingDurationNs' || k === 'experience' ? undefined : v,
    );
    return profile;
  }

  function skillOdds(profile, level) {
    const {
      sim: { lab },
      key,
      metrics,
      base,
    } = profile;
    const result =
      key === 'enhancing'
        ? lab.computeEnhancingClearWithParams(metrics, base, level)
        : lab.computeSkillingClearWithParams(metrics, base, level);
    const p = result?.clearChance;
    if (!Number.isFinite(p) || p < 0 || p > 1 || result.error)
      throw new Error('Skilling estimate unavailable.');
    return { p, source: 'Toolasha · skilling', seconds: result.expectedSeconds };
  }

  let taskNumber = 0;
  async function combatOdds(profile, level, attempts, signal, channel) {
    const { sim, player, buffs, hrid } = profile;
    const { adapter, runner, kernel, enabled, crates } = sim;
    const shared = {
      gameData: adapter.buildGameDataPayload(),
      playerDTOs: [player],
      extraBuffsByPlayer: buffs,
    };
    const run = {
      zoneHrid: '/actions/combat/fly',
      difficultyTier: 0,
      simulationTimeLimit: (attempts + 1) * 125e9,
      labyrinth: { monsterHrid: hrid, roomLevel: level, crates, maxAttempts: attempts },
    };
    // Lab Sim's high-level runner cancels the default channel. Submit the same
    // job on our own channel so a guide refresh can't stop the user's simulation.
    const message = { type: 'start_simulation', taskId: ++taskNumber, ...shared, ...run };
    let talismans = 0;
    if (enabled) {
      const prepared = await kernel.prepareKernelRuns(shared, [run]);
      signal.throwIfAborted();
      talismans = prepared.runs[0]?.job?.players?.[0]?.loadout?.talismans?.length || 0;
      message.kernel = kernel.kernelMessageFor(prepared.module, prepared.runs[0]);
    }
    const cancel = () => runner.cancelSimulation(channel);
    signal.addEventListener('abort', cancel, { once: true });
    let result;
    try {
      result = await runner.runWorkerChunk(message, undefined, channel);
    } finally {
      signal.removeEventListener('abort', cancel);
    }
    const { encounters: wins, labyAttemptCount: n, simEngine } = result;
    if (
      result.labyrinthMonsterHrid !== hrid ||
      result.roomLevel !== level ||
      n !== attempts ||
      n <= 0 ||
      !Number.isSafeInteger(wins) ||
      wins < 0 ||
      wins > n
    )
      throw new Error('Incomplete Lab Sim result.');
    const reason = {
      unavailable: 'kernel unavailable',
      gameData: 'game data changed',
      failed: 'kernel error',
      setup: 'unsupported setup',
    };
    let source = 'Toolasha · engine unreported';
    if (simEngine?.name === 'kernel') source = 'Metz kernel';
    else if (!enabled) source = 'Toolasha built-in · Metz off';
    else if (simEngine?.name === 'builtin')
      source = 'Toolasha built-in · ' + (reason[simEngine.reason] || 'fallback');
    return {
      p: wins / n,
      n,
      wins,
      source,
      talismans: simEngine?.name === 'kernel' ? talismans : 0,
      seconds: wins ? result.simulatedTime / 1e9 / wins : Infinity,
    };
  }

  const mapJobs = new Map();
  let activeJob;
  let mapExpiry;

  function clearJobs() {
    clearTimeout(mapExpiry);
    mapExpiry = null;
    activeJob?.controller.abort();
    activeJob = null;
    mapJobs.clear();
  }

  // Keep only this floor's last visible rooms. Let a started fight finish,
  // but don't start queued fights or redraw the guide while the map is away.
  function pauseMapJobs() {
    if (mapJobs.size && !mapExpiry) mapExpiry = setTimeout(clearJobs, 15 * 60 * 1000);
  }

  async function runMapJob({ room, job, profile, level }) {
    const controller = new AbortController();
    activeJob = { room, job, controller };
    try {
      job.result = await combatOdds(profile, level, profile.sim.trials, controller.signal, id + '-map');
    } catch {
      job.result = { p: null, source: 'Lab Sim failed. Try Recalculate.' };
    } finally {
      if (activeJob?.job === job) {
        activeJob = null;
        if (!mapExpiry) refresh();
      }
    }
  }

  function simulateBoard(board, sim) {
    if (mapExpiry) {
      clearTimeout(mapExpiry);
      mapExpiry = null;
      for (const [room, job] of mapJobs) if (job.result?.p === null) mapJobs.delete(room);
    }
    const visible = new Set();
    const profiles = new Map();
    let next;
    for (const cell of board.cells) {
      if (cell.kind !== 'room') continue;
      const { key, level } = cell;
      if (!key || !Number.isInteger(level) || level < 1) {
        cell.source = 'Room type or level unreadable';
        continue;
      }
      try {
        if (!profiles.has(key)) profiles.set(key, roomProfile(sim, key));
        const profile = profiles.get(key);
        cell.loadout = profile.loadout;
        const room = key + '/' + level;
        let job = mapJobs.get(room);
        if (job?.signature !== profile.signature) {
          job = { signature: profile.signature };
          if (!profile.combat) job.result = skillOdds(profile, level);
          mapJobs.set(room, job);
        }
        visible.add(room);
        if (!job.result && !next) next = { room, job, profile, level };
        Object.assign(cell, job.result || { pending: true, source: 'Simulating…' });
      } catch (error) {
        cell.source = error instanceof TypeError ? 'Incompatible Toolasha data' : error.message;
      }
    }
    for (const key of mapJobs.keys()) if (!visible.has(key)) mapJobs.delete(key);
    if (activeJob && mapJobs.get(activeJob.room) !== activeJob.job) {
      activeJob.controller.abort();
      activeJob = null;
    }
    if (next && !activeJob) runMapJob(next);
  }

  const exhausted = new Set();
  let lastMap = '',
    lastView = null,
    lastGrid = null,
    selected = -1;
  function supplies(tab) {
    const stock = {};
    const controls = {};
    for (const item of tab.querySelectorAll(
      '[class*="LabyrinthPanel_suppliesGrid"] [class*="Item_item__"]',
    )) {
      const match = icon(item.querySelector('use')).match(/#(basic|advanced|expert)_(torch|shroud|beacon)$/);
      const value = item.querySelector('[class*="Item_count"]')?.textContent.trim();
      if (!match || !/^\d+$/.test(value)) continue;
      stock[match[2]] = { tier: match[1], count: Number(value) };
      controls[match[2]] = item.closest('[class*="LabyrinthPanel_supplyWithButton"]') || item;
    }
    return { stock, controls };
  }
  function liveOdds(node, level, key) {
    const badge = node.querySelector('.mwi-lab-clear-rate-badge');
    const tool = node.querySelector('.mwi-labyrinth-grid-clear');
    const fields = {};
    for (const part of (badge?.title || '').split('|')) {
      const m = part.trim().match(/^(roomLv|trials|wins|monster|skill)=(.+)$/);
      if (m) fields[m[1]] = m[2].trim();
    }
    const badgeKey = keyName(fields.monster || fields.skill);
    if ((fields.roomLv && Number(fields.roomLv) !== level) || (key && badgeKey && key !== badgeKey))
      return { p: null, source: 'Badge out of date' };
    const n = Number(fields.trials),
      wins = Number(fields.wins);
    if (Number.isSafeInteger(n) && n > 0 && Number.isSafeInteger(wins) && wins >= 0 && wins <= n)
      return { p: wins / n, n, wins, source: '566829' };
    const text =
      badge?.querySelector('.mwi-lab-clear-rate-badge__chance')?.textContent || tool?.textContent || '';
    const m = text.trim().match(/^(\d{1,3}(?:[.,]\d+)?)\s*%/);
    if (m && Number(m[1].replace(',', '.')) <= 100)
      return {
        p: Number(m[1].replace(',', '.')) / 100,
        source: badge ? '566829 rounded' : 'Toolasha rounded',
      };
    return { p: null, source: 'Need a calculated percentage' };
  }
  function readTile(node, i, n, floor, lab) {
    if (i === 0 || node.className.includes('LabyrinthPanel_clearedRoom')) return { kind: 'done' };
    if (i === n * n - 1) return { kind: 'exit' };
    // Beacon reveals keep the dark fog background until the room is adjacent.
    const fog = node.className.includes('LabyrinthPanel_fogRoom');
    const lvl = node.querySelector('[class*="LabyrinthPanel_roomLevel"]');
    const shown = (el) =>
      el.checkVisibility?.({ visibilityProperty: true, opacityProperty: true }) ??
      !!el.getClientRects().length;
    if (fog && lvl && (!shown(lvl) || !Number.isInteger(number(lvl.textContent)))) return { kind: 'fog' };
    const icons = [...node.querySelectorAll('use')].filter((el) => !fog || lvl || shown(el)).map(icon);
    let key = [
      ...icons,
      ...Array.from(node.querySelectorAll('svg[aria-label]'), (s) => s.getAttribute('aria-label')),
    ]
      .map(keyName)
      .find((k) => plans.keys.includes(k));
    if (!lvl) {
      if (icons.some((s) => s.endsWith('#loot') || s.endsWith('#treasure'))) return { kind: 'chest' };
      if (!fog && node.className.includes('LabyrinthPanel_visibleRoom')) {
        const room = lab?.getRoomDataGrid?.()?.[Math.floor(i / n)]?.[i % n];
        if (room?.roomType === '/labyrinth_room_types/treasure' && !room.isCleared) return { kind: 'chest' };
      }
      return { kind: 'fog' };
    }
    const level = number(lvl.textContent);
    // Only use the matching Toolasha cell to identify an already visible level.
    if (!key && lab) {
      const room = lab.getRoomDataGrid?.()?.[Math.floor(i / n)]?.[i % n];
      const name = keyName(room?.monsterHrid || room?.skillHrid);
      if (Number(room?.recommendedLevel) === level && plans.keys.includes(name)) key = name;
    }
    const warning = lvl.className.includes('LabyrinthPanel_roomLevelWarning');
    const live = liveOdds(node, level, key);
    const idx = plans.keys.indexOf(key);
    const offset = level - 200;
    const planned =
      idx !== -1 && Number.isInteger(offset) && offset >= 0 && offset < 100 && floor >= 10 && floor <= 14;
    const rates = planned ? [plans.now[idx][offset] / 1e6, plans.max[idx][offset] / 1e6] : null;
    const stats =
      native.mode === 'sim'
        ? { p: null, source: 'Waiting for Toolasha' }
        : native.mode === 'live'
          ? live
          : {
              p: rates?.[native.mode === 'max' ? 1 : 0] ?? null,
              source: planned ? 'Offline plan' : 'Outside preset',
            };
    return { kind: 'room', level, key, warning, rates, live, ...stats };
  }
  function snapshot(grid, lab) {
    const tab = grid.closest(tabSelector) || grid.parentElement;
    const label = tab?.querySelector(
      '[class*="LabyrinthPanel_buttonsSection"] [class*="LabyrinthPanel_label"]',
    );
    const labeledFloor = number(label?.textContent);
    let nodes = [...grid.querySelectorAll('[data-room-x][data-room-y]')];
    if (!nodes.length)
      nodes = [...grid.children].filter((el) => el.className?.includes('LabyrinthPanel_roomCell'));
    const n = Math.sqrt(nodes.length);
    // Floors 1–4 have unique grid sizes. Larger grids always need a floor label.
    const floor = Number.isInteger(labeledFloor) ? labeledFloor : n < 8 ? n - 3 : NaN;
    if (!Number.isInteger(n) || n < 4 || n > 8 || !Number.isInteger(floor) || floor < 1) return null;
    if (nodes[0].hasAttribute('data-room-x')) {
      const sorted = Array(nodes.length).fill(null);
      for (const el of nodes) {
        const x = Number(el.dataset.roomX),
          y = Number(el.dataset.roomY);
        if (![x, y].every((z) => Number.isInteger(z) && z >= 0 && z < n) || sorted[y * n + x]) return null;
        sorted[y * n + x] = el;
      }
      nodes = sorted;
    }
    const cells = nodes.map((el, i) => readTile(el, i, n, floor, lab));
    const counter = label?.textContent.match(/(\d+)\s*\/\s*(\d+)/);
    const visible = cells.filter((c) => c.kind === 'chest').length;
    const total = Math.min(floor, 6);
    const remaining = counter && Number(counter[2]) === total ? Number(counter[1]) : null;
    const known = remaining != null && remaining >= visible && remaining <= total;
    const treasure = { visible, hidden: (known ? remaining : total) - visible, known };
    const { stock, controls } = supplies(tab);
    return { nodes, controls, board: { n, floor, stock, cells, treasure } };
  }
  function shroudChance(tier, level) {
    const cap = { basic: 50, advanced: 100, expert: Infinity }[tier];
    if (!cap || !Number.isFinite(level)) return 0;
    return Math.max(0, 100 - 2 * Math.max(0, level - cap)) / 100;
  }

  // Each comparison sees the same fog and rolls, independent of evaluation order.
  function runRandom(seed) {
    let h = Math.imul(seed ^ (seed >>> 16), 0x7feb352d);
    h = Math.imul(h ^ (h >>> 15), 0x846ca68b);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  }

  function beaconArea(n, center, tier) {
    const area = [];
    const radius = tier === 'expert' ? 2 : 1;
    for (let i = 0; i < n * n; i++) {
      const dx = Math.abs((i % n) - (center % n));
      const dy = Math.abs(Math.floor(i / n) - Math.floor(center / n));
      if ((tier === 'advanced' ? Math.max(dx, dy) : dx + dy) <= radius) area.push(i);
    }
    return area;
  }

  function torchChance(torch, entries) {
    if (!torch || torch.count >= entries) return 1;
    const keep = { basic: 0, advanced: 0.1, expert: 0.2 }[torch.tier];
    // The last entry only needs a torch in hand. Count prior spends, assuming
    // independent preservation rolls and no retries.
    const rolls = entries - 1;
    let total = 0;
    let ways = 1;
    for (let spent = 0; spent < torch.count; spent++) {
      total += ways * (1 - keep) ** spent * keep ** (rolls - spent);
      ways *= (rolls - spent) / (spent + 1);
    }
    return total;
  }

  function roomCosts(board, min) {
    const { cells, floor, stock } = board;
    const stage = Math.min(4, Math.max(0, floor - 10));
    // Fog has a small depth-dependent penalty. Its actual contents are unknown.
    const fogPenalty = 0.77 * [0.24, 0.35, 0.54, 0.7, 0.8][stage];
    return cells.map((cell, i) => {
      if (cell.kind === 'done') return null;
      if (cell.kind === 'chest' || cell.kind === 'exit') return { cost: 1 };
      if (exhausted.has(i) || (cell.p != null && (cell.p < min || cell.p === 0))) {
        const chance = shroudChance(stock.shroud?.tier, cell.level);
        return chance && stock.shroud.count ? { cost: 1 / chance, shroud: chance } : null;
      }
      if (cell.p == null) return { cost: 1 + fogPenalty, unknown: true };
      return { cost: 1 / cell.p };
    });
  }

  function compareRoutes(a, b) {
    return (
      a.shrouds - b.shrouds ||
      a.cost - b.cost ||
      a.length - b.length ||
      b.chests - a.chests ||
      a.unknown - b.unknown
    );
  }

  // A shroud can clear a room ahead of the player. Each separate cleared area
  // connects all its bordering rooms for free, but only after we reach its edge.
  // Keep physical neighbors unchanged for visibility and immediate moves.
  function routeLinks(cells, adj, connected) {
    const visited = new Set(connected);
    const links = adj.slice();
    for (const i of cells.keys()) {
      if (cells[i].kind !== 'done' || visited.has(i)) continue;
      const area = new Set([i]);
      const border = new Set();
      for (const j of area) {
        visited.add(j);
        for (const k of adj[j]) {
          if (cells[k].kind === 'done') area.add(k);
          else border.add(k);
        }
      }
      for (const j of border) {
        const exits = new Set(links[j]);
        for (const k of border) if (k !== j) exits.add(k);
        links[j] = [...exits];
      }
    }
    return links;
  }

  // Work back from the exit one entry at a time. A longer route is useful only
  // if it improves on a shorter one. Keep tied continuations for reveal scoring.
  function exitPaths(board, adj, frontier, costs, budget) {
    const { cells, stock } = board;
    const best = [];
    let layer = [
      { i: cells.length - 1, cost: 1000, length: 1, shrouds: 0, chests: 0, unknown: 0, tails: [] },
    ];
    const exits = [];
    while (layer.length) {
      const next = new Map();
      for (const tail of layer) {
        if (frontier.has(tail.i)) {
          exits.push(tail);
          continue;
        }
        for (const i of adj[tail.i]) {
          const step = costs[i];
          if (!step || cells[i].kind === 'exit') continue;
          const shrouds = tail.shrouds + Number(!!step.shroud);
          if (shrouds > (stock.shroud?.count ?? 0)) continue;
          const path = {
            i,
            shrouds,
            length: tail.length + 1,
            cost: tail.cost + Math.round(step.cost * 1000),
            chests: tail.chests + Number(cells[i].kind === 'chest'),
            unknown: tail.unknown + Number(!!step.unknown),
            tails: [tail],
          };
          const diff = best[i] ? compareRoutes(path, best[i]) : -1;
          if (diff < 0) {
            best[i] = path;
            next.set(i, path);
          } else if (diff === 0) best[i].tails.push(tail);
        }
      }
      // If the supply is short, keep the shortest possible route for a
      // preservation estimate. Never choose a longer one just to scout.
      if (layer[0].length >= budget && exits.length) break;
      layer = [...next.values()];
    }
    exits.sort(compareRoutes);
    return exits;
  }

  function bestCoverage(paths, adj, cells) {
    const fog = adj.map((neighbors) => neighbors.filter((i) => cells[i].kind === 'fog'));
    const seen = new Uint8Array(cells.length);
    const path = [];
    let best = null;
    function visit(node, count) {
      path.push(node.i);
      // Taking the exit ends the floor. Only count tiles uncovered before that.
      if (node.tails.length) {
        for (const i of fog[node.i]) if (seen[i]++ === 0) count++;
        for (const tail of node.tails) visit(tail, count);
        for (const i of fog[node.i]) seen[i]--;
      } else if (!best || count > best.reveals) {
        best = { path: path.slice(), reveals: count };
      }
      path.pop();
    }
    for (const path of paths) visit(path, 0);
    return best;
  }

  function torchPressure(floor, torches) {
    const stage = Math.min(4, Math.max(0, floor - 10));
    return (0.49 * [5, 5.2, 5.1, 4.2, 2][stage]) / Math.max(1, torches ?? 1);
  }

  // Compare the fractions of each supply spent. After the retry limit,
  // a failed room needs a shroud. Running out costs one additional full stock.
  function supplyPrices(board, costs, min) {
    const { cells, floor, stock, treasure } = board;
    const torch = ({ basic: 1, advanced: 0.9, expert: 0.8 }[stock.torch.tier] ?? 1) / stock.torch.count;
    const count = stock.shroud?.count || 0;
    function bypass(level) {
      const q = shroudChance(stock.shroud?.tier, level);
      if (!count || !q) return 2;
      const fail = (1 - q) ** count;
      return (1 - fail) / (q * count) + fail;
    }
    function attempt(p, level) {
      if (!p || p < min) return bypass(level);
      const fail = (1 - p) ** native.limit;
      return (torch * (1 - fail)) / p + fail * bypass(level);
    }
    // Smooth a small sample with one pass and one blocked room. A beacon
    // can reveal a treasure even if no visible challenge meets the cutoff.
    const samples = [torch];
    for (const cell of cells)
      if (cell.kind === 'room' && cell.p != null) samples.push(attempt(cell.p, cell.level));
    let blocked = 0;
    for (let l = floor * 20; l <= floor * 20 + 20; l++) blocked += bypass(l) / 21;
    samples.push(blocked);
    const mean = samples.reduce((sum, cost) => sum + cost, 0) / samples.length;
    const fog = cells.flatMap((cell, i) => (cell.kind === 'fog' ? [i] : []));
    const chests = Math.min(
      fog.length,
      treasure?.known
        ? treasure.hidden
        : Math.round(((treasure?.hidden ?? 0) * fog.length) / (cells.length - 2)),
    );
    const unknown = mean + ((torch - mean) * chests) / Math.max(1, fog.length);
    return cells.map((cell, i) => {
      if (costs[i]?.shroud) return bypass(cell.level);
      if (costs[i]?.unknown) return unknown;
      return cell.kind === 'room' ? attempt(cell.p, cell.level) : torch;
    });
  }

  // Prefer affordable approaches that uncover useful fog before committing a supply.
  // A new room only becomes visible on success. Compare reveals per attempt,
  // discounting long detours by their projected entry cost.
  function explorationPaths(board, paths, costs, adj) {
    const { cells, stock } = board;
    const best = paths[0];
    if (!stock.torch || !best.unknown || cells[best.i].kind !== 'room') return paths;
    let score = 0;
    const candidates = [];
    for (const path of paths) {
      const { i, shrouds, cost } = path;
      if (shrouds !== best.shrouds || cost > stock.torch.count * 1000) continue;
      if (!costs[best.i].shroud && path.chests < best.chests) continue;
      if (costs[i].shroud || cells[i].kind !== 'room' || !cells[i].p) continue;
      const opens = adj[i].filter((j) => cells[j].kind === 'fog').length;
      const value = (cells[i].p * opens) / cost;
      if (value > score) {
        score = value;
        candidates.length = 0;
      }
      if (value && value === score) candidates.push(path);
    }
    return candidates.length ? candidates : paths;
  }

  // Count the best-covered continuations without enumerating every path.
  // A reveal that verifies the current route is just as useful as a reroute.
  function bestBeacon(board, routes) {
    const { n, stock, cells } = board;
    if (!stock.beacon?.count || routes.length < 2 || routes.some((r) => !r.unknown)) return null;
    const order = new Set();
    function visit(node) {
      if (order.has(node)) return;
      node.tails.forEach(visit);
      order.add(node);
    }
    routes.forEach(visit);
    const nodes = [...order];
    const useful = new Set(nodes.filter((node) => cells[node.i].kind === 'fog').map((node) => node.i));
    let best = null;
    for (const center of cells.keys()) {
      if (cells[center].kind !== 'fog') continue;
      const covered = beaconArea(n, center, stock.beacon.tier).filter((i) => cells[i].kind === 'fog');
      const seen = new Set(covered.filter((i) => useful.has(i)));
      if (!seen.size) continue;
      for (const node of nodes) {
        let left = node.tails.length ? Infinity : 0;
        let count = node.tails.length ? 0 : 1;
        for (const tail of node.tails) {
          if (tail.left < left) {
            left = tail.left;
            count = tail.count;
          } else if (tail.left === left) count += tail.count;
        }
        node.left = left + Number(useful.has(node.i) && !seen.has(node.i));
        node.count = count;
      }
      const left = Math.min(...routes.map((r) => r.left));
      const nearest = routes.filter((r) => r.left === left);
      const length = Math.min(...nearest.map((r) => r.length));
      const options = nearest.filter((r) => r.length === length);
      const paths = options.reduce((sum, r) => sum + r.count, 0);
      const candidate = {
        center,
        covered,
        left,
        length,
        paths,
        approaches: options.length,
        useful: seen.size,
      };
      if (!best || compareBeacons(candidate, best) < 0) best = candidate;
    }
    return best;
  }

  function compareBeacons(a, b) {
    return (
      a.left - b.left ||
      a.length - b.length ||
      b.paths - a.paths ||
      b.approaches - a.approaches ||
      b.useful - a.useful ||
      b.covered.length - a.covered.length
    );
  }

  function compareSupplies(board, adj, findPaths, costs, min) {
    const prices = supplyPrices(board, costs, min);
    // Express fractions in thousandths before exitPaths rounds step costs.
    const weighted = costs.map((step, i) => {
      if (!step || (step.unknown && board.cells[i].kind !== 'fog')) return null;
      return { ...step, cost: prices[i] * 1000 };
    });
    const exits = findPaths(weighted);
    const routes = [];
    const seen = new Set();
    for (const entry of exits) {
      const i = entry.i;
      if (seen.has(i) || !costs[i].shroud || entry.shrouds !== exits[0].shrouds) continue;
      if (!torchChance(board.stock.torch, entry.length)) continue;
      seen.add(i);
      routes.push(entry);
    }
    if (!routes.length) return null;
    const tied = routes.filter((entry) => compareRoutes(entry, routes[0]) === 0);
    const choice = bestCoverage(tied, adj, board.cells);
    const entry = routes.find((e) => e.i === choice.path[0]);
    return { entry, ...choice, scout: bestBeacon(board, routes) };
  }

  function route(board) {
    const { cells, n, stock, floor } = board;
    const adj = neighbors(n);
    const torches = stock.torch?.count;
    const price = torchPressure(floor, torches);
    const min = Math.max(native.min, Math.min(0.6, price));
    const stop = (hold) => ({ hold, path: [], min });
    const cleared = new Set([0]);
    const frontier = new Set();
    for (const i of cleared) {
      for (const j of adj[i]) {
        if (cells[j].kind === 'done') cleared.add(j);
        else frontier.add(j);
      }
    }
    if (cleared.has(cells.length - 1)) return stop('Exit cleared.');
    if (cells.at(-1).kind === 'done') return stop('Waiting for connected exit tiles.');
    if (torches === 0) return stop('No torches remaining.');
    const links = routeLinks(cells, adj, cleared);
    const findPaths = (steps) => exitPaths(board, links, frontier, steps, torches ?? cells.length);
    const costs = roomCosts(board, min);
    let paths = findPaths(costs);
    if (!paths.length)
      return stop('No route with these shrouds. Save the beacon. Check minimum odds and avoided rooms.');
    // Do not spend a beacon on a speculative shortcut when a revealed route
    // can already reach the exit with the same minimum number of shrouds.
    if (paths[0].unknown && links[cells.length - 1].some((i) => costs[i] && !costs[i].unknown)) {
      const visible = costs.map((step) => (step?.unknown ? null : step));
      const known = findPaths(visible);
      if (known[0]?.shrouds === paths[0].shrouds && known[0].cost <= torches * 1000) paths = known;
    }
    paths = explorationPaths(board, paths, costs, adj);
    let entry = paths[0];
    let funding = torchChance(stock.torch, entry.length);
    if (funding === 0) return stop('Too few torches to reach the exit.');
    const tied = paths.filter((path) => compareRoutes(path, entry) === 0);
    let { path, reveals } = bestCoverage(tied, adj, cells);
    let first = path[0];
    // A side chest is already adjacent to the cleared area. Leave a full entry
    // for every step to the exit, plus a reserve for expected challenge retries.
    const reserve = path.reduce((sum, i) => sum + (costs[i].unknown ? 1 : costs[i].cost), 0);
    if (native.collect && torches > Math.ceil(reserve) && cells[first].kind !== 'chest') {
      const nearby = [...frontier].filter((i) => cells[i].kind === 'chest');
      const opens = (i) => adj[i].filter((j) => cells[j].kind === 'fog').length;
      nearby.sort((a, b) => opens(b) - opens(a));
      if (nearby.length) first = nearby[0];
    }
    const missing = [...frontier].filter((i) => costs[i]?.unknown);
    let hold =
      missing.length && !['exit', 'chest'].includes(cells[first].kind)
        ? missing.some((i) => cells[i].pending)
          ? 'Simulating nearby rooms…'
          : 'Missing odds or visibility at ' +
            missing.map((i) => coord(i, n)).join(', ') +
            '. Select a tile for details.'
        : '';
    let scout;
    const pending = cells.some((cell) => cell.pending);
    if (!hold && costs[first]?.shroud && pending)
      hold = 'Simulating revealed rooms before choosing a shroud…';
    if (!hold && stock.torch && costs[first]?.shroud && entry.unknown) {
      const choice = compareSupplies(board, adj, findPaths, costs, min);
      if (choice) {
        ({ entry, path, reveals, scout } = choice);
        first = path[0];
        funding = torchChance(stock.torch, entry.length);
      } else if (costs[first].shroud && path.some((i) => cells[i].kind === 'room' && cells[i].p == null)) {
        hold = 'Missing room odds on the way to the exit. Check Simulation before using a shroud.';
      }
    }
    const target = cells[first];
    if (!hold && target.kind === 'room' && !stock.torch) hold = 'Check supplies. Torch count missing.';
    if (!hold && costs[first]?.shroud && target.n && target.wins === 0 && 3 / target.n >= min)
      hold = 'Check ' + coord(first, n) + ' with more trials before spending a shroud.';
    const { shrouds, unknown } = entry;
    return {
      first,
      path,
      min,
      hold,
      costs,
      reveals,
      bonus: first !== path[0],
      shrouds,
      unknown,
      funding,
      scout: hold ? null : scout,
    };
  }

  function beacon(board, { scout, first, costs }) {
    if (!board.stock.beacon?.count) return '';
    if (!scout)
      return costs[first]?.shroud
        ? 'Save the beacon. Scouting has little value for this choice.'
        : 'Save beacons for harder routes.';
    const coverage = scout.left
      ? scout.left + ' hidden on the best approach after scouting.'
      : 'Covers ' +
        scout.paths +
        ' possible ' +
        scout.length +
        '-step ' +
        (scout.paths === 1 ? 'route.' : 'routes.');
    return (
      nice(board.stock.beacon.tier) +
      ' beacon · ' +
      coord(scout.center, board.n) +
      ' · ' +
      scout.covered.length +
      ' new ' +
      (scout.covered.length === 1 ? 'tile' : 'tiles') +
      '. ' +
      coverage
    );
  }
  const host = document.createElement('aside');
  host.id = id;
  host.setAttribute('aria-label', 'Pathfinder');
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = `<style>:host {
  --pf-text: var(--color-text-dark-mode, #e7e7e7);
  --pf-muted: var(--color-space-200, #bbc5f1);
  --pf-line: var(--color-divider, #323450);
  --pf-base: var(--color-midnight-800, #191a24);
  --pf-tab: var(--color-midnight-500, #2c2e45);
  --pf-blue: var(--color-primary, #4357af);
  --pf-small: var(--font-size-sm, 0.8125rem);
  --pf-height: var(--button-height-small, 1.5rem);
  --pf-gap: var(--spacing-xs, 0.25rem);
  --pf-pad: var(--spacing-sm, 0.5rem);
  --pf-radius: var(--radius-sm, 0.25rem);
  display: block;
  position: relative;
  flex: none;
  margin: var(--pf-gap);
  min-width: 0;
  color: var(--pf-text);
  font:
    400 var(--pf-small)/1.35 'Roboto',
    Arial,
    sans-serif;
  text-align: left;
  color-scheme: dark;
}
:host([data-automation]) {
  top: var(--pf-gap);
  z-index: 15;
  height: 0;
  margin-block: 0;
  margin-inline: calc(2 * var(--pf-gap));
  pointer-events: none;
}
:host([data-automation][data-compact]) {
  height: calc(var(--pf-height) + var(--pf-gap));
}
:host([data-automation]) #fold,
:host([data-automation]) #main {
  pointer-events: auto;
}
:host([data-automation]) #main {
  max-height: calc(var(--pf-tab-height) - var(--pf-height) - var(--pf-pad) - var(--pf-gap));
}
* {
  box-sizing: border-box;
}
[hidden] {
  display: none !important;
}
button,
select,
input {
  min-width: 0;
  min-height: var(--pf-height);
  padding: 0 var(--spacing-xs-plus, 0.375rem);
  border-radius: var(--pf-radius);
  border: 0;
  font: inherit;
  color: var(--pf-text);
  cursor: pointer;
}
button {
  background: var(--pf-blue);
  font-weight: 600;
  line-height: 1.15;
}
button:hover:enabled {
  background: var(--color-primary-hover, #546ddb);
}
button:disabled {
  background: var(--pf-tab);
  color: #9496ad;
  cursor: default;
}
:focus-visible {
  outline: 2px solid var(--pf-muted);
  outline-offset: -2px;
}
#fold {
  display: flex;
  align-items: center;
  gap: var(--pf-gap);
  padding: 0 var(--pf-pad);
  font-size: var(--font-size-base, 0.875rem);
}
#fold::after {
  content: '';
  margin: 2px 1px 0 var(--pf-gap);
  border: 0.28rem solid transparent;
  border-top: 0.34rem solid currentColor;
  border-bottom: 0;
}
#fold[aria-expanded='true'] {
  border-radius: var(--pf-radius) var(--pf-radius) 0 0;
}
#fold[aria-expanded='true']::after {
  transform: rotate(180deg);
}
#dock {
  width: min(100%, 22rem);
}
#dock.beside {
  position: absolute;
  left: 0;
  top: 0;
  z-index: 15;
  pointer-events: none;
}
#dock.beside > * {
  pointer-events: auto;
}
#main {
  display: flex;
  flex-direction: column;
  max-height: min(46vh, 28rem);
  background: var(--pf-base);
  border: 2px solid var(--pf-line);
  border-top-color: var(--pf-blue);
  border-radius: 0 var(--pf-radius) var(--pf-radius) var(--pf-radius);
  overflow: hidden;
}
@media (prefers-reduced-motion: no-preference) {
  #main:not([hidden]) {
    animation: expand 120ms ease-out;
  }
  @keyframes expand {
    from {
      clip-path: inset(0 0 100%);
    }
    to {
      clip-path: inset(0);
    }
  }
}
nav {
  display: flex;
  flex-wrap: wrap;
  flex: none;
  align-items: center;
  gap: var(--spacing-xxs, 2px);
  border-bottom: 2px solid var(--pf-line);
  background: var(--color-midnight-900, #131419);
  padding-top: var(--pf-gap);
}
nav button {
  flex: 0 1 auto;
  padding: 0 var(--spacing-xs-plus, 0.375rem);
  min-height: 1.75rem;
  background: var(--pf-tab);
  border-radius: var(--pf-radius) var(--pf-radius) 0 0;
  font-weight: 500;
}
nav button:hover:enabled {
  background: var(--color-midnight-300, #393a5b);
}
nav button[aria-pressed='true'] {
  background: var(--pf-blue);
}
#heading {
  margin-left: auto;
  padding: 0 var(--pf-pad);
  color: var(--pf-muted);
  white-space: nowrap;
}
#recordDot {
  width: 0.45rem;
  height: 0.45rem;
  background: #ff9595;
  border-radius: 50%;
}
#logStatus {
  font-weight: 600;
  color: var(--pf-muted);
}
#logExport {
  background: var(--pf-blue);
  color: var(--pf-text);
  border-radius: var(--pf-radius);
  padding: 0 var(--pf-pad);
  line-height: var(--pf-height);
  text-decoration: none;
  font-weight: 600;
}
#logTable {
  overflow-x: auto;
  margin: var(--pf-gap) 0;
}
#logTable table {
  width: 100%;
  font-size: 0.93em;
}
#logTable :is(td, th) {
  padding-inline: 0.16rem;
  text-align: center;
}
#logHint, #logTable small {
  font-size: 0.93em;
}
#content {
  padding: var(--pf-pad);
  overflow: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  scrollbar-color: var(--color-space-300, #98a7e9) transparent;
  overflow-wrap: anywhere;
  container-type: inline-size;
}
.row {
  display: flex;
  align-items: center;
  gap: var(--pf-pad);
}
.controls {
  align-items: end;
}
.row:not(:first-child),
#preview,
#supply,
#crates:not(:empty),
#progress:not(:empty),
p,
table,
#version {
  margin: var(--pf-pad) 0 0;
}
label {
  display: grid;
  flex: 1;
  min-width: 0;
  gap: var(--pf-gap);
  font-weight: 500;
}
select,
input {
  width: 100%;
  background: var(--color-midnight-900, #131419);
  border: 1px solid var(--color-midnight-100, #454771);
}
select:hover,
input:hover {
  border-color: var(--color-space-300, #98a7e9);
}
input {
  cursor: text;
}
#outlines {
  flex-wrap: wrap;
  justify-content: space-between;
}
#outlines label {
  flex: none;
}
.beaconKey {
  color: #69e2ff;
}
.shroudKey {
  color: #fbb54b;
}
.pathKey {
  color: var(--pf-muted);
}
#outlines label,
#labelControl,
#planEstimateLabel {
  display: flex;
  align-items: center;
  cursor: pointer;
}
#goalControl {
  flex: 1.6;
}
#outlines input,
#labels,
#planEstimates {
  width: 1rem;
  height: 1rem;
  min-height: 0;
  accent-color: var(--pf-blue);
  margin: 0;
  cursor: pointer;
}
.actions button,
#analyze {
  flex: 1;
}
#planTiming:not([hidden]) {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 6px 0;
}
#planMeter {
  flex: 1;
  min-width: 0;
  height: 10px;
  accent-color: var(--color-primary, #4357af);
}
#planMoney,
#planEstimateLabel,
#planProgress:not(:empty),
#planStart,
#planResults:not(:empty),
#planInputs {
  margin-top: var(--pf-pad);
}
#planStart {
  width: 100%;
}
#planResults strong {
  color: var(--color-jade-400, #59d0b9);
}
#planResults small,
#planInputs {
  display: block;
  font-size: var(--pf-small);
  color: var(--pf-muted);
  white-space: pre-line;
  margin-top: var(--pf-gap);
}
#planResults table {
  font-variant-numeric: tabular-nums;
  font-size: var(--font-size-xs, 0.75rem);
}
#planResults :is(th, td) {
  padding: var(--pf-gap) 2px;
}
#planResults tr > :not(:first-child) {
  white-space: nowrap;
}
#planResults summary {
  font-weight: 500;
}
.recommendations > tr:not(.loadout) {
  cursor: pointer;
}
.recommendations > tr:nth-child(4n + 3) {
  background: var(--color-midnight-700, #20212f);
}
.recommendations button {
  background: none;
  padding: 0;
  font-weight: 500;
  text-align: left;
  overflow-wrap: anywhere;
}
.recommendations button::before {
  content: '▸ ';
  color: var(--pf-muted);
}
.recommendations button[aria-expanded='true']::before {
  content: '▾ ';
}
#planResults .changed {
  color: var(--color-jade-400, #59d0b9);
}
#planResults .loadout > td {
  background: var(--color-midnight-900, #131419);
  padding: var(--pf-pad);
  border-left: 2px solid var(--pf-blue);
}
.loadout ul {
  list-style: none;
  padding: 0;
  margin: var(--pf-pad) 0;
}
.loadout li {
  margin-top: 2px;
}
.loadout thead {
  position: static;
}
@container (max-width: 17rem) {
  #planResults .recommendations > tr > td {
    white-space: normal;
  }
}
#status {
  font-size: var(--font-size-md, 1rem);
  font-weight: 600;
}
#status,
.change {
  color: var(--color-jade-400, #59d0b9);
}
#path,
#treasure,
#scout,
#note:not(:empty) {
  margin-top: var(--pf-gap);
}
#scout,
#treasure,
#notice,
.warn {
  color: var(--color-orange-400, #fbb54b);
}
#notice {
  margin-bottom: var(--pf-pad);
}
#content:has(#simulation:not([hidden])) #notice,
#content:has(#run:not([hidden])):has(#source option:checked:not([value='sim'])) #notice {
  display: none;
}
#crates:not(:empty)::before {
  content: 'Crates · ';
}
#supply,
#path,
p,
#note,
#crates,
#version {
  color: var(--pf-muted);
}
#version {
  display: block;
  text-align: right;
}
#preview {
  display: grid;
  align-items: center;
  gap: var(--pf-pad);
}
#map {
  display: grid;
  width: 100%;
  gap: 2px;
  padding: 2px;
  background: #000;
  margin: auto;
}
#map button {
  padding: 0;
  min-height: 0;
  aspect-ratio: 1;
  border: 1px solid transparent;
  border-radius: var(--radius-xs, 2px);
  background: var(--pf-base);
  color: var(--pf-muted);
  font-size: var(--font-size-xs, 0.6875rem);
  font-variant-numeric: tabular-nums;
  overflow-wrap: normal;
}
#map button[data-state='pass'] {
  background: #174438;
  color: #94f5c8;
}
#map button[data-state='risk'] {
  background: #4c381b;
  color: #ffd18d;
}
#map button[data-state='skip'] {
  background: #532936;
  color: #ffb3ba;
}
#map button[data-state='done'] {
  background: var(--color-midnight-100, #454771);
  color: #fff;
}
#map button[data-state='free'] {
  background: var(--pf-blue);
  color: #fff;
}
#map button[data-state='chest'] {
  background: #60461e;
  color: #ffe18c;
  font-size: var(--font-size-md, 1rem);
}
#map button.route {
  border-color: var(--color-space-300, #98a7e9);
}
#map button.reveal {
  background: #143b50;
  color: #a2e6ff;
}
#map button.beacon {
  background: #106483;
  color: white;
  outline: 2px solid #69e2ff;
  outline-offset: -2px;
}
#map button.first {
  outline: 2px solid var(--color-orange-400, #fbb54b);
  outline-offset: -2px;
}
#map button[aria-pressed='true'] {
  text-decoration: underline;
  text-underline-offset: 2px;
}
#map button:hover,
#map button:focus-visible {
  border-color: #fff;
  filter: brightness(1.35);
}
#focus {
  white-space: pre-line;
  font-variant-numeric: tabular-nums;
}
#focus::first-line {
  color: var(--color-space-250, #a9b6ed);
  font-weight: 600;
}
@container (min-width: 18rem) {
  #preview.compact {
    grid-template-columns: 44% minmax(0, 1fr);
  }
}
@container (max-width: 18rem) {
  #map button {
    font-size: min(0.6875rem, 3.4cqw);
  }
}
details {
  margin-top: var(--pf-pad);
  padding-top: var(--pf-pad);
  border-top: 2px solid var(--pf-line);
}
summary {
  font-weight: 500;
  cursor: pointer;
  color: var(--color-label, #98a7e9);
}
summary:hover {
  color: white;
}
table {
  width: 100%;
  font-size: var(--pf-small);
  border-collapse: collapse;
  font-variant-numeric: tabular-nums;
}
th,
td {
  padding: var(--pf-gap);
  text-align: right;
}
:host([data-automation]) #skipTable td {
  padding-block: var(--spacing-xxs, 2px);
}
th:first-child,
td:first-child {
  text-align: left;
}
thead {
  position: sticky;
  top: calc(-1 * var(--pf-pad));
  z-index: 1;
  background: var(--color-midnight-600, #26273a);
}
tr:nth-child(even) {
  background: var(--color-midnight-700, #20212f);
}
tbody tr:hover {
  background: var(--pf-tab);
}
</style>
  <div id="dock">
  <button type="button" id="fold" aria-expanded="false" aria-controls="main">
    <svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">
      <circle cx="3" cy="12.5" r="1.7"/><path d="M5 12.5h5a2.2 2.2 0 0 0 0-4.4H6a2.2 2.2 0 0 1 0-4.4h7M11 1.5l2.5 2.2L11 6"/>
    </svg>
    Pathfinder <span id="recordDot" hidden aria-label="Recording"></span>
  </button>
  <section id="main" hidden aria-label="Labyrinth guide">
    <nav aria-label="Pathfinder views">
      <button type="button" data-view="run" aria-controls="run">Route</button>
      <button type="button" data-view="simulation" aria-controls="simulation">Simulation</button>
      <button type="button" data-view="automation" aria-controls="automation">Skips</button>
      <button type="button" data-view="planner" aria-controls="planner">Planner</button>
      <button type="button" data-view="journal" aria-controls="journal">Log</button>
      <span id="heading"></span>
    </nav>
    <div id="content">
        <div id="notice" role="status" hidden></div>
        <div id="journal" hidden>
          <div id="logStatus" role="status"></div>
          <div id="logHint" class="muted"></div>
          <div class="row actions">
            <button type="button" id="logToggle">Start log</button>
            <a id="logExport" download="Pathfinder-run.json" hidden>Export JSON</a>
            <button type="button" id="logClear" hidden>Clear</button>
          </div>
          <div id="logStats"></div>
          <div id="logTable" hidden>
            <table><thead><tr><th>Floor</th><th>Entries</th><th>Torches</th><th>Shrouds</th><th>Beacons</th></tr></thead><tbody id="logFloors"></tbody></table>
            <small>Supplies left at the last observation on each floor. Entries count observed challenge attempts, including retries.</small>
          </div>
          <details><summary>What gets recorded?</summary>
            <p>Start before entering or partway through a run. Log keeps one run in this tab. Export before closing it. Nothing is uploaded.</p>
            <p>Records observed entries, clears, supplies, Lab boosts, skip settings and visible map odds and suggestions. A clear alone does not prove a win. It may follow a shroud.</p>
            <p>The JSON excludes names, chat and inventory. For equipment comparisons, keep a separate character export.</p>
          </details>
        </div>
      <div id="run">
        <div id="status" aria-live="polite"></div>
        <div id="path"></div><div id="treasure"></div><div id="scout"></div>
        <div id="outlines" class="row" role="group" aria-label="Game map outlines">
          <span>Map outlines</span>
          <label><input id="targetOutline" type="checkbox" checked><span><span class="beaconKey">Beacon</span> / <span class="shroudKey">Shroud</span></span></label>
          <label class="pathKey"><input id="pathOutline" type="checkbox">Path</label>
        </div>
        <div id="preview">
          <div id="map" role="group" aria-label="Route preview"></div>
          <div id="focus"></div>
        </div>
        <div class="row actions"><button id="avoid">Avoid selected</button><button id="reset">Clear avoids</button></div>
        <div class="row controls">
          <label id="goalControl">Route<select id="goal"><option value="collect">Treasure + exit</option><option value="exit">Exit first</option></select></label>
          <label>Min odds<select id="min"><option value=".3">30%</option><option value=".1">10%</option><option value=".05">5%</option><option value=".02">2%</option><option value="0">Dynamic</option></select></label>
          <label>Try limit<select id="tries"><option>3</option><option>12</option><option>25</option><option>45</option><option>99</option></select></label>
        </div>
        <div id="supply"></div>
        <div id="note"></div>
        <details><summary>How to read the map</summary>
          <p>A1 is at the top left. Gold marks the next room. Lavender shows the projected exit path. Select a tile for details or rewards.</p>
          <p>Map outlines also work when Pathfinder is closed. The outlined supply is the next action. Cyan marks a beacon and gold a shroud. If both colors appear on the map, scout first. The gold room is the fallback. Path adds a lavender outline to the projected route.</p>
          <p>When stuck, use the cyan beacon center to scout the blue tiles, then check the new route. Gold marks the fallback if you skip scouting. Pathfinder models a 5-tile cross for Basic, a 3×3 square for Advanced and a 13-tile diamond for Expert. Edges and known rooms reduce the count.</p>
          <p>With enough torches, Pathfinder favors easy rooms that uncover more tiles on approaches to the exit. Before a shroud, it looks for a beacon that reveals complete routes needing the fewest known shrouds. Coverage counts possible routes, even if they overlap. Check the revealed odds before using a shroud. The shroud percentage is the chance that one shroud works.</p>
          <p>Treasure + exit suggests a reachable side chest when torches look sufficient. Exit first skips these detours. Both favor fewer shrouds and lower entry costs, then treasure and new reveals on ties.</p>
          <p>Budget one torch per step, including the exit and conservatively counting shrouded rooms. When short, the torch estimate assumes no retries and independent saves of 0%, 10% or 20% for Basic, Advanced or Expert. Recheck after each reveal.</p>
          <p>✓ cleared · ◇ treasure · ? hidden · … pending · × avoided</p>
          <p>Use Avoid selected to plan around a room or budget a shroud for it. Pathfinder never clicks a game tile.</p>
        </details>
      </div>
      <div id="simulation" hidden>
        <div id="connection"></div>
        <div class="row controls">
          <label id="sourceControl">Odds source<select id="source"><option value="sim">Toolasha sim</option><option value="live">Live badges</option><option value="now">Plan · current</option><option value="max">Plan · maxed</option></select></label>
          <label id="simControls">Combat trials<select id="trials"><option value="">Toolasha default</option><option>250</option><option>500</option><option>1000</option><option>3000</option><option>5000</option></select></label>
        </div>
        <div class="row actions" id="mapControls">
          <label id="labelControl"><input id="labels" type="checkbox" checked>Map labels</label>
          <button id="recalc">Recalculate</button>
        </div>
        <div id="crates"></div>
        <p id="sourceHint"></p>
        <details><summary>Simulation details</summary>
          <p>Toolasha sim uses your Automation loadouts and Labyrinth upgrades. Temporary changes in Lab Sim stay in its editor.</p>
          <p>Pathfinder remembers the current floor’s odds for 15 minutes away from the map. New rooms and changed inputs update automatically. Recalculate refreshes all visible rooms.</p>
          <p>Metz enabled is a preference. Select a combat room under Route to see which engine ran. Toolasha manages the kernel and its fallback. Skilling uses Toolasha’s formulas.</p>
          <p>Map labels show odds per attempt. Green means at least 70%, amber 30–69% and red below 30%. An ellipsis means calculating and a dash means unavailable.</p>
        </details>
        <small id="version">Pathfinder v${guideVersion}</small>
      </div>
      <div id="automation" hidden>
        <div class="row controls">
          <label>Target per try (%)<input type="number" id="target" value="30" required min="1" max="99" step="1"></label>
          <button id="analyze">Calculate skips</button>
        </div>
        <div id="progress" role="status"></div>
        <table hidden id="skipTable"><thead><tr><th>Room</th><th>Now</th><th>Level</th><th>Odds</th><th>Skip</th></tr></thead><tbody id="proposals"></tbody></table>
        <details><summary>How to read skips</summary>
          <p>Pathfinder searches upward from level 20 with your saved loadouts. Hover a row for its loadout and engine. Now is your current setting. Level is the highest passing level found. Apply the suggested Skip value manually in Automation.</p>
        </details>
        <details><summary>Planned automation levels</summary>
          <p>Room levels near 30% for the 3.904B plan. To convert to the relative skip setting, subtract your effective level including crates and add 1.</p>
          <table><thead><tr><th>Room</th><th>Now</th><th>Max</th></tr></thead><tbody id="limits"></tbody></table>
        </details>
      </div>
      <div id="planner" hidden>
        <div class="row controls">
          <label>Compare<select id="planMode"><option value="gear">Gear &amp; books</option><option value="boosts">Lab boosts</option></select></label>
          <label>Success per try (%)<input id="planTarget" type="number" min="1" max="99" step="1" value="30" required></label>
        </div>
        <div class="row controls">
          <label id="objectiveLabel">Objective<select id="planObjective"><option value="optimal">Optimal</option><option value="target">Target floor</option><option value="spread">Spread</option><option value="focus">Focus</option></select></label>
          <label id="planBudgetLabel">Budget (M)<input id="planBudget" type="number" step="0.000001" min="0" max="10000000" placeholder="No limit"></label>
        </div>
        <div class="row controls" id="planChoice">
          <label id="scopeLabel">Rooms<select id="planScope"><option value="all">All 20 rooms</option><option value="combat">Combat</option><option value="skill">Skilling</option><option value="ranged">Ranged gear</option><option value="melee">Melee gear</option><option value="magic">Magic gear</option></select></label>
          <label id="floorLabel">Exit floor<input type="number" id="planFloor" min="1" value="15" required></label>
        </div>
        <div id="planMoney">
          <label id="planEstimateLabel"><input id="planEstimates" type="checkbox">Use market values for missing asks</label>
          <details id="planRoute"><summary id="runSummary">Run settings</summary>
            <div class="row controls">
              <label>Attempts per room<input id="planTries" type="number" min="1" max="99" placeholder="3"></label>
            </div>
            <p>Blank counts use full capacity for the selected supplies. Set a count to 0 to leave shrouds or beacons behind.</p>
          </details>
        </div>
        <p id="planHint"></p>
        <button type="button" id="planStart">Find upgrades</button>
        <div id="planTiming" hidden><progress id="planMeter" max="100" value="0"></progress><small id="planEta"></small></div>
        <div id="planProgress" role="status"></div>
        <div id="planResults"></div>
        <details><summary>Inputs and assumptions</summary>
          <div id="planInputs"></div>
          <p>Levels are estimated at your success target. Combat uses samples. Recheck small differences at more trials. A +1 means one more enhancement on a replacement item. Prices cover buying finished items with no resale credit. Check listings and available quantities before buying.</p>
          <p>Enter millions of coins or leave Budget blank for no spending limit. New gear starts at T85. Owned items of any tier remain available. Each piece can be bought once, regular or refined (★). All rooms share equipment and ability books.</p>
          <p>Planner compares ability orders, selected Invincible triggers and book upgrades against gear. Book costs round up from the current level, ignoring partial XP. Screening uses short trials. Finalists use your combat trial setting and an independent recheck. Progress and time remaining are estimates.</p>
          <p>F numbers show the deepest floor containing that room level. Level 320 can appear on Floors 15 and 16, so it shows F16. Check Exit odds and supplies for your chance of clearing the whole floor.</p>
          <p>Run estimates start on Floor 1. They use sampled odds interpolated by level, your minimum odds and retry limit. They model fog, treasure, beacon reveals, shroud failures and torch preservation. A shroud bypasses the challenge without an entry torch. Exit tokens exclude other loot. Focus keeps unselected rooms unchanged.</p>
          <p>Lab boosts compare each next level at one room level above each current cutoff. Efficiency is the average gain in percentage points per 100 tokens across the selected rooms. Each boost is tested separately.</p>
        </details>
      </div>
    </div>
  </section></div>`;
  const ui = (key) => root.getElementById(key);
  const put = (key, text) => {
    const element = ui(key);
    if (element.textContent !== text) element.textContent = text;
  };
  let analysis = null;

  // The map can open Skips before the game's Automation table exists.
  let skipOrder = [
    ...plans.keys.filter((key) => !plans.monsters.includes(key)),
    'shadow_archer',
    'pyre_hunter',
    'frost_sniper',
    'siren',
    'salamander',
    'dryad',
    'giant_scorpion',
    'giant_mantis',
    'cyclops',
    'mimic',
  ];

  function matchAutomationOrder(automation) {
    const table = automation.closest('table');
    if (!table) return;
    const keys = new Set();
    for (const row of table.rows) {
      const cell = row.cells[0];
      if (!cell) continue;
      const key = keyName(icon(cell.querySelector('use')));
      const room = plans.keys.includes(key) ? key : keyName(cell.textContent);
      if (plans.keys.includes(room)) keys.add(room);
    }
    if (keys.size !== plans.keys.length) return;
    const order = [...keys];
    if (order.every((key, index) => key === skipOrder[index])) return;
    skipOrder = order;
    for (const body of [ui('limits'), ui('proposals')]) {
      const rows = [...body.rows].sort(
        (a, b) => order.indexOf(a.dataset.room) - order.indexOf(b.dataset.room),
      );
      body.append(...rows);
    }
  }

  function automationInputs(sim) {
    return plans.keys.map((key) => {
      try {
        const profile = roomProfile(sim, key);
        const { combat, hrid } = profile;
        const { lab, data } = sim;
        const effective = combat
          ? data.characterData.combatUnit?.combatDetails?.combatLevel > 0 &&
            lab.getPlayerEffectiveCombatLevel()
          : lab.getEffectiveLevel(hrid);
        const current = combat ? lab.getCombatSkipThreshold(hrid) : lab.getSkipThreshold(hrid);
        return { key, profile, current, effective: effective ? Math.floor(effective) : null };
      } catch {
        return { key };
      }
    });
  }

  function analysisKey(rows) {
    return JSON.stringify(
      rows.map(({ profile, current, effective }) => [profile?.signature, current, effective]),
    );
  }

  function clearAnalysis(message = '') {
    analysis?.controller.abort();
    analysis = null;
    put('analyze', 'Calculate skips');
    put('progress', message);
    ui('proposals').replaceChildren();
    ui('skipTable').hidden = true;
  }

  async function estimateCutoff(profile, target, signal, options = {}) {
    let low = options.low ?? 20;
    let high = Math.max(320, low + 20);
    let best = null;
    let expanding = false;
    let step = 20;
    let bounded = false;
    const sources = new Set();
    while (low <= high) {
      signal.throwIfAborted();
      const level = expanding ? high : Math.floor((low + high) / 2);
      const odds = options.test
        ? await options.test(level)
        : profile.combat
          ? await combatOdds(
              profile,
              level,
              options.trials ?? profile.sim.trials,
              signal,
              options.channel ?? id + '-skips',
            )
          : skillOdds(profile, level);
      options.observe?.(profile, odds, level);
      sources.add(odds.source);
      if (odds.p >= target) {
        best = { ...odds, level };
        low = level + 1;
        if (!bounded && low > high) {
          // Probe successively wider gaps until the first failure, then
          // narrow only that interval. Most rooms need no extra probes.
          expanding = true;
          high += step;
          step *= 2;
          if (!Number.isSafeInteger(high)) throw new Error('No room cutoff found.');
        }
      } else {
        bounded = true;
        expanding = false;
        high = level - 1;
      }
    }
    return { best, sources: [...sources] };
  }

  function addProposal(row, result) {
    const body = ui('proposals');
    const index = skipOrder.indexOf(row.key);
    const next = [...body.rows].findIndex((tr) => skipOrder.indexOf(tr.dataset.room) > index);
    const tr = body.insertRow(next);
    tr.dataset.room = row.key;
    const { best, sources } = result || {};
    const skip = best && row.effective ? best.level - row.effective + 1 : null;
    const values = [
      nice(row.key),
      row.current ?? '—',
      result ? (best?.level ?? '<20') : '—',
      percent(best?.p),
      skip ?? '—',
    ];
    for (const value of values) tr.insertCell().textContent = value;
    if (skip != null && skip !== row.current) tr.lastChild.className = 'change';
    const diagnostic = result ? sources.join(' / ') : 'Unavailable · check loadout';
    const fallback = sources?.some((s) => s.includes('built-in') || s.includes('unreported'));
    tr.title = [
      row.profile?.loadout,
      diagnostic,
      best?.n && best.wins + '/' + best.n + ' wins',
      row.effective && 'Effective level ' + row.effective,
    ]
      .filter(Boolean)
      .join(' · ');
    if (fallback || !result) {
      tr.cells[0].append(document.createElement('br'), result ? 'Check engine' : 'Unavailable');
      tr.cells[0].className = 'warn';
    }
  }

  async function analyze() {
    if (analysis?.running) return clearAnalysis('Stopped.');
    const target = Number(ui('target').value) / 100;
    if (!ui('target').reportValidity()) return;
    const sim = connectToolasha();
    if (sim.error) return clearAnalysis(sim.error);
    clearAnalysis();
    const rows = automationInputs(sim);
    const job = {
      key: analysisKey(rows),
      controller: new AbortController(),
      running: true,
      cutoffs: { target, rooms: {} },
    };
    rows.sort((a, b) => skipOrder.indexOf(a.key) - skipOrder.indexOf(b.key));
    analysis = job;
    put('analyze', 'Stop');
    ui('skipTable').hidden = false;
    const sources = new Set();
    let count = 0;
    for (const row of rows) {
      put('progress', 'Checking ' + nice(row.key) + ' · ' + (count + 1) + '/' + rows.length);
      let result;
      if (row.profile) {
        try {
          result = await estimateCutoff(row.profile, target, job.controller.signal);
        } catch {
          // A missing or interrupted estimate must never be treated as a loss.
        }
      }
      if (analysis !== job) return;
      if (row.profile?.combat) result?.sources.forEach((s) => sources.add(s));
      addProposal(row, result);
      if (result?.best) {
        const { level, p, n } = result.best;
        job.cutoffs.rooms[row.key] = { level, p, trials: n, effective: row.effective };
      }
      count++;
    }
    job.running = false;
    runLog.skips(job.cutoffs);
    put('analyze', 'Recalculate skips');
    put('progress', 'Target ' + percent(target) + ' · ' + ([...sources].join(' / ') || 'No combat results'));
    refresh();
  }

  ui('analyze').onclick = analyze;
  ui('target').oninput = () => clearAnalysis();

  function exitTokens(floor) {
    return 5 * floor + (floor < 6 ? 0 : (5 * (floor - 5) * (floor - 4)) / 2);
  }

  // Combat odds between simulator probes are interpolated. Enforce the per-try
  // threshold before rolling attempts, including on the early floors.
  function chanceCurve(level, samples, target) {
    const curve = new Float64Array(level + 1);
    if (level < 20) return curve;
    const points = [...samples].filter(([l]) => l <= level).sort((a, b) => a[0] - b[0]);
    let index = 0;
    for (let l = 20; l <= level; l++) {
      while (index + 1 < points.length && points[index + 1][0] <= l) index++;
      const [lo, a] = points[index];
      const [hi, b] = points[index + 1] || points[index];
      const p = lo === hi || l <= lo ? a : a + ((b - a) * (l - lo)) / (hi - lo);
      curve[l] = p >= target ? p : 0;
    }
    return curve;
  }

  function makeLayout(n) {
    const cells = Array.from({ length: n * n }, (_, i) => i);
    const near = cells.map((i) =>
      [i - n, i + n, i % n ? i - 1 : -1, (i + 1) % n ? i + 1 : -1].filter((j) => j >= 0 && j < n * n),
    );
    const areas = {};
    for (const tier of ['basic', 'advanced', 'expert'])
      areas[tier] = cells.map((i) => beaconArea(n, i, tier));
    return { near, areas, last: n * n - 1 };
  }
  const runLayouts = Array.from({ length: 5 }, (_, i) => makeLayout(4 + i));

  function makeRunFloor(floor, seed, rooms, levels) {
    const layout = runLayouts[Math.min(floor - 1, 4)];
    const { last } = layout;
    rooms[0] = rooms[last] = -1;
    for (let i = 1; i < last; i++) {
      rooms[i] = Math.floor(runRandom(seed + i * 2) * 20);
      levels[i] = floor * 20 + Math.floor(runRandom(seed + i * 2 + 1) * 21);
    }
    let draw = 150;
    for (let left = Math.min(floor, 6); left;) {
      const i = 1 + Math.floor(runRandom(seed + draw++) * (last - 1));
      if (rooms[i] === -1) continue;
      rooms[i] = -1;
      left--;
    }
    return layout;
  }

  function makeRunBoard() {
    return {
      rooms: new Int8Array(64),
      levels: new Uint32Array(64),
      open: new Uint8Array(64),
      known: new Uint8Array(64),
      spent: new Uint8Array(64),
      costs: new Float64Array(64),
      distance: new Float64Array(64),
      queued: new Uint8Array(64),
      queue: new Uint8Array(64),
    };
  }

  function revealRoom(board, layout, i) {
    board.open[i] = 1;
    board.known[i] = 1;
    for (const j of layout.near[i]) board.known[j] = 1;
  }

  // Find the cheapest way back from the exit to any cleared room. The unknown
  // tiles all have the same estimated cost until a step or beacon reveals them.
  function runStep(board, layout) {
    const { distance, queued, queue, open, costs } = board;
    distance.fill(Infinity);
    queued.fill(0);
    const { last, near } = layout;
    distance[last] = 0;
    queue[0] = last;
    queued[last] = 1;
    let best = Infinity,
      choice = -1;
    for (let head = 0, tail = 1; head < tail;) {
      const j = queue[head++ & 63];
      queued[j] = 0;
      const cost = distance[j] + costs[j];
      if (cost >= best) continue;
      for (const k of near[j]) {
        if (open[k]) {
          best = cost;
          choice = j;
          break;
        }
        if (cost >= distance[k]) continue;
        distance[k] = cost;
        if (!queued[k]) {
          queue[tail++ & 63] = k;
          queued[k] = 1;
        }
      }
    }
    return choice;
  }

  function useBeacon(board, layout, tier) {
    let best = 0,
      area;
    for (const cells of layout.areas[tier]) {
      let score = 0;
      for (const i of cells)
        if (!board.known[i]) {
          score++;
          if (layout.near[i].some((j) => board.open[j])) score += 2;
        }
      if (score > best) {
        best = score;
        area = cells;
      }
    }
    if (!area) return false;
    for (const i of area) board.known[i] = 1;
    return true;
  }

  function crossFloor(board, layout, curves, stock, rule, floor, seed, allowance, fog) {
    const { rooms, levels, open, known, spent, costs } = board;
    const { last } = layout;
    known.fill(0);
    open.fill(0);
    spent.fill(0);
    revealRoom(board, layout, 0);
    known[last] = 1;
    const preserve = { basic: 0, advanced: 0.1, expert: 0.2 }[rule.torchTier];
    for (let round = 0; round <= 2 * last + rule.shrouds + rule.beacons; round++) {
      if (!stock.torches) return false;
      const pressure = torchPressure(floor, stock.torches);
      for (let i = 1; i <= last; i++) {
        if (open[i]) continue;
        if (!known[i]) {
          costs[i] = fog;
          continue;
        }
        if (rooms[i] === -1) {
          costs[i] = 0.002;
          continue;
        }
        const p = curves[rooms[i]][levels[i]] ?? 0;
        const shroud = stock.shrouds ? shroudChance(rule.shroudTier, levels[i]) : 0;
        const attempt = p && spent[i] < rule.tries ? pressure / p : Infinity;
        costs[i] = Math.min(attempt, shroud ? 1 / shroud : Infinity) + 0.002;
      }
      const next = runStep(board, layout);
      const stuck = next < 0 || costs[next] >= 1;
      if (
        allowance &&
        stock.beacons &&
        (stuck || round === 0 || round === 4 || round === 8) &&
        useBeacon(board, layout, rule.beaconTier)
      ) {
        allowance--;
        stock.beacons--;
        continue;
      }
      if (next < 0) return false;
      const free = rooms[next] === -1;
      const p = free ? 1 : (curves[rooms[next]][levels[next]] ?? 0);
      const shroud = free || !stock.shrouds ? 0 : shroudChance(rule.shroudTier, levels[next]);
      const roomSeed = seed + 512 + next * 256;
      if (shroud && (!p || spent[next] >= rule.tries || pressure / p >= 1 / shroud)) {
        stock.shrouds--;
        if (runRandom(roomSeed + 220 + stock.shrouds) < shroud) revealRoom(board, layout, next);
        continue;
      }
      if (!p || spent[next] >= rule.tries) return false;
      while (spent[next] < rule.tries && stock.torches) {
        const attempt = roomSeed + 2 * spent[next]++;
        if (runRandom(attempt) >= preserve) stock.torches--;
        if (runRandom(attempt + 1) < p) {
          revealRoom(board, layout, next);
          if (next === last) return true;
          break;
        }
      }
    }
    return false;
  }

  function routePolicy(curves, rule) {
    const fog = [0];
    let horizon = rule.objective === 'target' ? rule.floor : Infinity;
    let expectedShrouds = 0;
    const highest = Math.max(...curves.map((curve) => curve.length - 1));
    // The horizon schedules beacons only. Beyond all room cutoffs the fog
    // stays fully blocked, but treasure and shrouds can still get us through.
    for (let f = 1; f * 20 <= highest || !Number.isFinite(horizon); f++) {
      let chance = 0;
      for (const curve of curves)
        for (let l = f * 20; l <= f * 20 + 20; l++) chance += 1 - (1 - (curve[l] ?? 0)) ** rule.tries;
      const blocked = 1 - chance / (curves.length * 21);
      fog.push(Math.max(0.02, 0.77 * blocked));
      expectedShrouds += Math.max(0, blocked - 0.4) * 10;
      if (expectedShrouds > rule.shrouds) horizon = Math.min(horizon, f);
    }
    return { fog, horizon };
  }

  function runTotals() {
    return {
      count: 0,
      tokens: 0,
      depth: 0,
      exits: [0],
      shrouds: [0],
      torches: [0],
      beacons: [0],
    };
  }

  function simulateRoute(curves, rule, policy, map, board, totals) {
    const stock = { torches: rule.torches, shrouds: rule.shrouds, beacons: rule.beacons };
    totals.count++;
    for (let f = 1; ; f++) {
      const seed = Math.imul(map + 1, 0x9e3779b1) + Math.imul(f, 0x85ebca6b);
      const layout = makeRunFloor(f, seed, board.rooms, board.levels);
      if (totals.exits.length === f) {
        totals.exits.push(0);
        totals.shrouds.push(0);
        totals.torches.push(0);
        totals.beacons.push(0);
      }
      totals.shrouds[f] += stock.shrouds;
      totals.torches[f] += stock.torches;
      totals.beacons[f] += stock.beacons;
      const left = Math.max(1, policy.horizon - f + 1);
      const allowance = left <= 3 ? Math.min(5, Math.floor(stock.beacons / left)) : 0;
      if (!crossFloor(board, layout, curves, stock, rule, f, seed, allowance, policy.fog[f] ?? 0.77)) break;
      totals.tokens += exitTokens(f);
      totals.depth++;
      totals.exits[f]++;
    }
  }

  async function simulateRuns(job, choices, count, holdout = false) {
    const selected = new Set(choices);
    const curves = job.field.map((row) => (row.options.find((o) => selected.has(o)) || row).curve);
    // A finalist can re-enter screening after a combat recheck. Never give it
    // 384 runs of accumulated rewards against a new candidate's 64.
    const key = [holdout, count, ...curves.map((c) => c.id)].join(',');
    let result = job.runs.get(key);
    if (result?.count === count) return result;
    if (!result) {
      result = runTotals();
      job.runs.set(key, result);
    }
    const policy = routePolicy(curves, job.rule);
    const board = makeRunBoard();
    let lastYield = performance.now();
    while (result.count < count) {
      job.controller.signal.throwIfAborted();
      simulateRoute(curves, job.rule, policy, result.count + (holdout ? 100000 : 0), board, result);
      if (performance.now() - lastYield > 20) {
        await new Promise((resolve) => setTimeout(resolve, 0));
        lastYield = performance.now();
      }
    }
    return result;
  }

  // A job owns all its results. No estimate survives a change to character,
  // loadouts, settings or Toolasha's game data.
  function plannerRuntime() {
    return {
      started: performance.now(),
      progress: 0,
      channels: Array.from(
        { length: Math.max(1, Math.min(4, Math.floor((navigator.hardwareConcurrency || 4) / 2))) },
        (_, i) => planChannel + '-' + i,
      ),
      waiting: [],
      cache: new Map(),
      identities: new WeakMap(),
      hits: 0,
      simulations: 0,
      bookTests: 0,
      universalTests: 0,
      checkedSets: new Set(),
    };
  }

  function plannerProgress(job, value, message) {
    if (job.controller.signal.aborted || plannerJob !== job) return;
    job.progress = Math.max(job.progress, Math.min(99, Math.floor(value)));
    const elapsed = (performance.now() - job.started) / 1000;
    const remaining = (elapsed * (100 - job.progress)) / Math.max(1, job.progress);
    const eta =
      elapsed < 4 || job.progress < 4
        ? ''
        : ' · ~' +
          (remaining > 90
            ? Math.ceil(remaining / 60) + 'm'
            : Math.max(5, Math.ceil(remaining / 5) * 5) + 's') +
          ' left';
    ui('planTiming').hidden = false;
    ui('planMeter').value = job.progress;
    put('planEta', job.progress + '%' + eta);
    put('planProgress', message);
  }

  // A channel belongs to one worker until it finishes. Independent batches
  // share the same pool and cannot cancel the user's Lab Sim or a map refresh.
  async function runPlannerFight(job, profile, level, trials) {
    const channel = job.channels.pop() || (await new Promise((resolve) => job.waiting.push(resolve)));
    try {
      job.controller.signal.throwIfAborted();
      return await combatOdds(profile, level, trials, job.controller.signal, channel);
    } finally {
      const resume = job.waiting.shift();
      if (resume) resume(channel);
      else job.channels.push(channel);
    }
  }

  async function plannerBatch(job, entries, run, range) {
    let next = 0,
      done = 0;
    async function worker() {
      while (next < entries.length) {
        job.controller.signal.throwIfAborted();
        const i = next++;
        await run(entries[i], i);
        done++;
        if (range) {
          const [start, end, title] = range;
          plannerProgress(
            job,
            start + ((end - start) * done) / entries.length,
            title + ' · ' + done + '/' + entries.length,
          );
        }
      }
    }
    await Promise.all(Array.from({ length: Math.min(4, entries.length) }, worker));
  }

  function simulationIdentity(job, profile) {
    let key = job.identities.get(profile);
    if (!key) {
      key = profile.key + '|' + gearIdentity(profile);
      job.identities.set(profile, key);
    }
    return key;
  }

  async function planChance(job, profile, level, trials = job.sim.trials, phase = 'estimate') {
    const signal = job.controller.signal;
    signal.throwIfAborted();
    if (!profile.combat) {
      const odds = skillOdds(profile, level);
      observeOdds(job, profile, odds);
      return odds;
    }
    // Lab boost previews change buffs while keeping gear and the bar identical.
    const cacheable = job.gear && phase !== 'verify';
    const key = cacheable && [simulationIdentity(job, profile), level, trials, phase].join('|');
    if (cacheable && job.cache.has(key)) {
      job.hits++;
      return job.cache.get(key);
    }
    job.simulations++;
    const request = runPlannerFight(job, profile, level, trials);
    if (cacheable) job.cache.set(key, request);
    try {
      const result = await request;
      signal.throwIfAborted();
      observeOdds(job, profile, result);
      return result;
    } catch (error) {
      if (cacheable) job.cache.delete(key);
      throw error;
    }
  }

  function combinePurchases(previous, items) {
    const cart = new Map(previous);
    for (const item of items) {
      const old = cart.get(item.id);
      if (!old || old.quantity < item.quantity) cart.set(item.id, item);
    }
    return cart;
  }

  function totalPrice(cart) {
    let total = 0;
    const items = new Set();
    for (const item of cart.values()) {
      if (!Number.isFinite(item.price) || item.price <= 0) return Infinity;
      const family = purchaseFamily(item);
      if (items.has(family)) return Infinity;
      items.add(family);
      total += item.price * item.quantity;
    }
    return total;
  }

  function levelText(level) {
    if (level < 20) return '<20';
    return level + ' (F' + Math.floor(level / 20) + ')';
  }

  function recommendedOption(row, chosen) {
    return row.options.find(
      (option) => option.level > row.level && !option.uncertain && (!chosen || chosen.has(option)),
    );
  }

  function rankPlans(a, b) {
    return b.score - a.score || b.gain - a.gain || a.cost - b.cost;
  }

  function upgradeScore(row, choice, rule) {
    const gain = choice.level - row.level;
    if (rule.objective === 'spread') return Math.log1p(gain / 10);
    if (rule.objective === 'focus' || !choice.curve) return gain;
    // Cheap screening criterion for partial carts. Complete finalists are
    // evaluated using the fog and supply simulation.
    const deepest = Math.floor(choice.level / 20);
    const last = rule.objective === 'target' ? Math.min(rule.floor, deepest) : deepest;
    let score = 0;
    for (let floor = 1; floor <= last; floor++) {
      let improvement = 0;
      for (let l = floor * 20; l <= floor * 20 + 20; l++)
        improvement += (1 - (row.curve[l] ?? 0)) ** rule.tries - (1 - (choice.curve[l] ?? 0)) ** rule.tries;
      score += improvement * (rule.objective === 'target' ? 1 : Math.sqrt(exitTokens(floor)));
    }
    return score;
  }

  function purchaseFamily(item) {
    return (item.hrid || item.id).replace(/_refined$/, '');
  }

  function inventoryKey(cart) {
    return [...cart.values()]
      .map((i) => i.id + '*' + i.quantity)
      .sort()
      .join('|');
  }

  function buyBundle(previous, items) {
    const families = new Set(items.map(purchaseFamily));
    if (families.size !== items.length) return null;
    const retained = [...previous].filter(
      ([id, item]) => !families.has(purchaseFamily(item)) || items.some((i) => i.id === id),
    );
    return combinePurchases(retained, items);
  }

  function canSupply(cart, items) {
    return items.every((i) => (cart.get(i.id)?.quantity || 0) >= i.quantity);
  }

  function inventoryChoices(rows, rule) {
    return rows.map((row) =>
      row.options
        .filter((o) => !o.uncertain && o.level > row.level)
        .map((choice) => ({
          choice,
          score: upgradeScore(row, choice, rule),
          gain: choice.level - row.level,
          cost: choice.cost ?? totalPrice(combinePurchases([], choice.items)),
        }))
        .filter((o) => o.score >= 0)
        .sort(rankPlans),
    );
  }

  // Value one inventory across every room, even when an earlier room was
  // unable to afford a set on its own. Discard spending no room uses.
  function scoreInventory(lists, inventory) {
    const result = { choices: [], cart: new Map(), cost: 0, score: 0, gain: 0 };
    for (const options of lists) {
      const entry = options.find(({ choice }) => canSupply(inventory, choice.items));
      if (!entry) continue;
      result.choices.push(entry.choice);
      result.score += entry.score;
      result.gain += entry.gain;
      result.cart = combinePurchases(result.cart, entry.choice.items);
    }
    result.cost = totalPrice(result.cart);
    return result;
  }

  function choosePurchases(rows, budget, rule = { objective: 'focus' }, incumbent) {
    const base = { choices: [], cart: new Map(), cost: 0, gain: 0, score: 0 };
    const lists = inventoryChoices(rows, rule);
    const bundles = new Map();
    for (const list of lists)
      for (const { choice } of list) {
        if (!choice.items.length) continue;
        const items = [...combinePurchases([], choice.items).values()];
        const key = inventoryKey(combinePurchases([], items));
        if (!bundles.has(key)) bundles.set(key, items);
      }
    const affordable = (plan) => budget == null || plan.cost <= budget;
    const seen = new Map();
    const value = (inventory) => {
      const key = inventoryKey(inventory);
      if (!seen.has(key)) seen.set(key, scoreInventory(lists, inventory));
      return seen.get(key);
    };
    const free = value(new Map());
    let beam = [free];
    if (incumbent) beam.push(value(incumbent.cart));
    const proposals = [...bundles.values()].sort(
      (a, b) => totalPrice(combinePurchases([], a)) - totalPrice(combinePurchases([], b)),
    );
    for (const items of proposals) {
      const next = new Map(beam.map((p) => [inventoryKey(p.cart), p]));
      for (const plan of beam) {
        const inventory = buyBundle(plan.cart, items);
        if (!inventory) continue;
        const candidate = value(inventory);
        if (affordable(candidate)) next.set(inventoryKey(candidate.cart), candidate);
      }
      const sorted = [...next.values()].sort(rankPlans);
      const kept = new Set([free, ...sorted.slice(0, 10)]);
      if (budget != null)
        for (const fraction of [0.2, 0.45, 0.7, 0.9])
          for (const plan of sorted.filter((p) => p.cost <= budget * fraction).slice(0, 2)) kept.add(plan);
      for (const plan of sorted.sort((a, b) => b.gain - a.gain || a.cost - b.cost).slice(0, 2))
        kept.add(plan);
      beam = [...kept];
    }
    if (incumbent && !beam.includes(incumbent)) beam.push(incumbent);
    if (free.choices.length) beam.push(base);
    else beam[beam.indexOf(free)] = base;
    return { best: beam.sort(rankPlans)[0], base, beam };
  }

  function compareOutcomes(a, b, rule) {
    const x = a.run,
      y = b.run;
    const target = rule.objective === 'target' ? (y.exits[rule.floor] ?? 0) - (x.exits[rule.floor] ?? 0) : 0;
    return target || y.tokens - x.tokens || y.depth - x.depth || a.cost - b.cost || b.gain - a.gain;
  }

  async function rankCarts(job, plan) {
    const rule = job.rule;
    if (!rule || !['optimal', 'target'].includes(rule.objective)) return;
    let candidates = plan.beam;
    for (const count of [64, 384]) {
      for (const [i, candidate] of candidates.entries()) {
        put(
          'planProgress',
          'Comparing routes · ' + (i + 1) + '/' + candidates.length + ' · ' + count + ' runs',
        );
        candidate.run = await simulateRuns(job, candidate.choices, count);
      }
      candidates.sort((a, b) => compareOutcomes(a, b, rule));
      candidates = candidates.slice(0, 5);
      if (!candidates.includes(plan.base)) candidates.push(plan.base);
    }
    plan.best = candidates[0];
  }

  const labBoosts = [
    ['Damage', 'CombatDamage', 'combat_damage', 'damage', 'ratioBoost'],
    ['Attack speed', 'AttackSpeed', 'attack_speed', 'attack_speed', 'ratioBoost'],
    ['Cast speed', 'CastSpeed', 'cast_speed', 'cast_speed', 'flatBoost'],
    ['Critical rate', 'CriticalRate', 'critical_rate', 'critical_rate', 'flatBoost'],
    ['Skill speed', 'SkillActionSpeed', 'actionSpeedBonus'],
    ['Efficiency', 'SkillingEfficiency', 'efficiencyBonus'],
    ['Success', 'SkillingSuccess', 'successBonus'],
    ['Double progress', 'SkillingDoubleProgress', 'doubleProgressBonus'],
  ].map(([name, key, stat, type, field]) => ({
    name,
    key: 'labyrinth' + key + 'Level',
    stat,
    type,
    field,
    combat: !!type,
    step: stat === 'successBonus' ? 0.005 : 0.01,
  }));

  function previewBoost(profile, boost) {
    if (!boost.combat) {
      const metrics = { ...profile.metrics };
      metrics[boost.stat] = (metrics[boost.stat] || 0) + boost.step;
      return { ...profile, metrics };
    }
    const hrid = profile.player.hrid;
    const uniqueHrid = '/buff_uniques/labyrinth_upgrade_' + boost.stat;
    const existing = profile.buffs[hrid];
    const current = existing.find((buff) => buff.uniqueHrid === uniqueHrid);
    const upgraded = current
      ? { ...current }
      : {
          uniqueHrid,
          typeHrid: '/buff_types/' + boost.type,
          flatBoost: 0,
          ratioBoost: 0,
          flatBoostLevelBonus: 0,
          ratioBoostLevelBonus: 0,
          startTime: '0001-01-01T00:00:00Z',
          duration: 0,
        };
    upgraded[boost.field] = (upgraded[boost.field] || 0) + boost.step;
    const buffs = existing.filter((buff) => buff.uniqueHrid !== uniqueHrid);
    return { ...profile, buffs: { ...profile.buffs, [hrid]: [...buffs, upgraded] } };
  }

  function canBuyGear(item) {
    return item.isTradable && item.itemLevel >= 85;
  }

  function plannerInventory(sim, references) {
    const { marketAPI, marketValuesAPI } = window.Toolasha.Core;
    const { data } = sim;
    const client = data.getInitClientData();
    const character = data.characterData;
    const items = data.characterItems ?? character.characterItems;
    if (!Array.isArray(items)) throw new Error('Waiting for Toolasha inventory.');
    const owned = new Map();
    const counts = new Map();
    for (const item of items) {
      const { itemHrid, enhancementLevel = 0, count = 1 } = item;
      if (count <= 0 || item.itemLocationHrid?.includes('market')) continue;
      counts.set(itemHrid, (counts.get(itemHrid) || 0) + count);
      if (client.itemDetailMap[itemHrid]?.equipmentDetail) {
        owned.set(itemHrid, Math.max(owned.get(itemHrid) ?? 0, enhancementLevel));
      }
    }
    const skills = new Map(data.getSkills().map((s) => [s.skillHrid, s.level]));
    skills.set(
      '/skills/total_level',
      [...skills.values()].reduce((a, b) => a + b, 0),
    );
    const eligible = (detail) =>
      (detail.levelRequirements || []).every((r) => (skills.get(r.skillHrid) || 0) >= r.level);
    const learned = new Map((character.characterAbilities || []).map((a) => [a.abilityHrid, a.level]));
    const prices = new Map();
    function quote(item, level, quantity = 1) {
      const key = item.hrid + ':' + level;
      if (!prices.has(key)) {
        const ask =
          marketAPI?.marketData || marketAPI?.pricePatchs?.[key]
            ? marketAPI.getPrice(item.hrid, level)?.ask
            : null;
        const reference = references && !ask ? marketValuesAPI?.getValue?.(item.hrid, level) : null;
        const price = ask || reference;
        prices.set(key, {
          id: key,
          hrid: item.hrid,
          level,
          name: item.name + (level ? ' +' + level : ''),
          price: price > 0 && Number.isFinite(price) ? Math.ceil(price) : null,
          estimate: !!reference,
        });
      }
      return { ...prices.get(key), quantity };
    }
    return {
      client,
      owned,
      counts,
      learned,
      eligible,
      skills,
      quote,
      timestamp: marketAPI?.lastFetchTimestamp,
    };
  }

  function skillEquipment(profile) {
    const { sim, loadoutId } = profile;
    if (!loadoutId) return sim.adapter.buildPlayerDTO()?.equipment || {};
    const snapshot = window.Toolasha.Core.loadoutState?.getUsableSnapshotById(loadoutId);
    const details = sim.data.getInitClientData().itemDetailMap;
    const equipment = {};
    for (const entry of snapshot?.equipment || []) {
      const slot = details[entry.itemHrid]?.equipmentDetail?.type;
      if (slot) equipment[slot] = { hrid: entry.itemHrid, enhancementLevel: entry.enhancementLevel || 0 };
    }
    return equipment;
  }

  function itemStat(client, item, stat, combat = false) {
    if (!item) return 0;
    const detail = client.itemDetailMap[item.hrid]?.equipmentDetail;
    const multiplier =
      client.enhancementLevelTotalBonusMultiplierTable[item.enhancementLevel] ?? item.enhancementLevel;
    const base = combat ? detail?.combatStats : detail?.noncombatStats;
    const extra = combat ? detail?.combatEnhancementBonuses : detail?.noncombatEnhancementBonuses;
    return (base?.[stat] || 0) + (extra?.[stat] || 0) * multiplier;
  }

  // Use deltas against the native metrics to keep the chosen loadout's
  // house, guild, achievements, crates and Lab bonuses exactly once.
  function skillDelta(metrics, key, stat) {
    const result = { ...metrics };
    result.actionSpeedBonus += stat(key + 'Speed') + stat('skillingSpeed');
    result.efficiencyBonus += stat(key + 'Efficiency') + stat('skillingEfficiency');
    result.successBonus +=
      stat(key + 'ChallengeSuccess') + stat('skillingChallengeSuccess') + stat(key + 'Success');
    result.doubleProgressBonus += stat('skillingChallengeDoubleProgress');
    if (['milking', 'foraging', 'woodcutting'].includes(key))
      result.gatheringBonus = (result.gatheringBonus || 0) + stat('gatheringQuantity');
    return result;
  }

  function savedSkillTalismans(profile, equipment, client) {
    // Toolasha 3.42.6 sums the raw item stats of saved skilling sets. Worn
    // gear already uses the game's aggregated stats, so never add those twice.
    if (!profile.loadoutId || profile.sim.version !== 'Toolasha 3.42.6') return profile.metrics;
    const belt = equipment['/equipment_types/belt'];
    const slots = itemStat(client, belt, 'talismanSlots', true);
    if (!slots) return profile.metrics;
    const power = 1 + itemStat(client, belt, 'talismanPower', true);
    const totals = {};
    const worn = (profile.sim.data.characterData.characterTalismans || [])
      .filter((t) => t.slotIndex > 0)
      .sort((a, b) => a.slotIndex - b.slotIndex)
      .slice(0, slots);
    for (const t of worn)
      for (const mod of t.modifiers || []) {
        const detail = client.talismanModifierDetailMap?.[mod.hrid || mod.modifierHrid];
        if (detail?.targetHrid !== '/talisman_modifier_targets/noncombat_stat') continue;
        const value = detail.gradeValues[mod.grade - 1];
        if (Number.isFinite(value)) for (const k of detail.keys) totals[k] = (totals[k] || 0) + value * power;
      }
    return skillDelta(
      profile.metrics,
      profile.key,
      (key) => totals[key[0].toUpperCase() + key.slice(1)] || 0,
    );
  }

  function equipCandidate(inventory, equipment, key, level, purchases) {
    const hrid = '/items/' + key;
    const item = inventory.client.itemDetailMap[hrid];
    const detail = item?.equipmentDetail;
    if (!detail || !inventory.eligible(detail)) return false;
    const slot = detail.type;
    const current = equipment[slot];
    const available = Math.max(
      inventory.owned.get(hrid) ?? -1,
      current?.hrid === hrid ? current.enhancementLevel : -1,
    );
    if (available < level) {
      if (!canBuyGear(item)) return false;
      purchases.push(inventory.quote(item, level));
    }
    if (slot === '/equipment_types/two_hand') {
      delete equipment['/equipment_types/main_hand'];
      delete equipment['/equipment_types/off_hand'];
    } else if (slot === '/equipment_types/main_hand' || slot === '/equipment_types/off_hand') {
      delete equipment['/equipment_types/two_hand'];
    }
    equipment[slot] = { hrid, enhancementLevel: Math.max(available, level) };
    return true;
  }

  function previewEquipment(profile, inventory, changes, items) {
    const equipment = { ...profile.equipment };
    for (const [key, level] of changes)
      if (!equipCandidate(inventory, equipment, key, level, items)) return null;
    if (profile.combat) return { ...profile, equipment, player: { ...profile.player, equipment } };
    let metrics = profile.metrics;
    for (const slot of new Set([...Object.keys(profile.equipment), ...Object.keys(equipment)])) {
      const item = equipment[slot];
      const old = profile.equipment[slot];
      if (item === old) continue;
      metrics = skillDelta(
        metrics,
        profile.key,
        (k) => itemStat(inventory.client, item, k) - itemStat(inventory.client, old, k),
      );
    }
    return { ...profile, equipment, metrics };
  }

  const combatSets = {
    shadow_archer: ['furious_spear', 'fierce_aura berserk precision frenzy puncture'],
    pyre_hunter: ['regal_sword', 'fierce_aura berserk precision maim frenzy'],
    frost_sniper: ['furious_spear', 'fierce_aura berserk frenzy precision puncture'],
    mimic: ['spiked_bulwark', 'invincible spike_shell berserk provoke shield_bash'],
    salamander: ['sundering_crossbow', 'invincible berserk frenzy pestilent_shot provoke'],
    siren: ['sundering_crossbow', 'invincible berserk pestilent_shot frenzy provoke'],
    dryad: ['sundering_crossbow', 'fierce_aura berserk frenzy pestilent_shot steady_shot'],
    cyclops: [null, 'mystic_aura elemental_affinity precision smoke_burst fireball'],
    giant_mantis: ['knights_aegis', 'mystic_aura quick_aid elemental_affinity life_drain entangle'],
    giant_scorpion: ['watchful_relic', 'mystic_aura elemental_affinity quick_aid entangle life_drain'],
  };

  function trialBar(inventory, bar, items, useLearned = false) {
    const { client, learned, eligible } = inventory;
    const intelligence = inventory.skills.get('/skills/intelligence') || 0;
    const slots = client.abilitySlotsLevelRequirementList
      .slice(1)
      .filter((level) => level <= intelligence).length;
    if (!slots) return null;
    const abilities = [];
    for (const key of bar.split(' ').slice(0, slots)) {
      const hrid = '/abilities/' + key;
      const book = client.itemDetailMap['/items/' + key];
      if (!book?.abilityBookDetail || !eligible(book.abilityBookDetail)) return null;
      const current = learned.get(hrid) || 0;
      const level = useLearned
        ? Math.max(1, current)
        : Math.max(current, client.abilityDetailMap[hrid].isSpecialAbility ? 30 : 50);
      const purchase = bookPurchase(inventory, hrid, level);
      if (purchase) items.push(purchase);
      abilities.push({ hrid, level, triggers: null });
    }
    return abilities;
  }

  function combatKit(profile, inventory, tier, available = false) {
    const [weapon, bar] = combatSets[profile.key];
    const ranged = weapon === 'sundering_crossbow';
    const magic = ['cyclops', 'giant_mantis', 'giant_scorpion'].includes(profile.key);
    const strong = tier === 'higher';
    const mixed = tier === 'mixed';
    const armor = magic
      ? [
          'magicians_hat',
          profile.key === 'cyclops' ? 'royal_fire_robe_top' : 'royal_nature_robe_top',
          profile.key === 'cyclops' ? 'royal_fire_robe_bottoms' : 'royal_nature_robe_bottoms',
          'pathseeker_boots',
        ]
      : ranged
        ? ['acrobatic_hood', 'kraken_tunic', 'kraken_chaps', 'pathfinder_boots', 'marksman_bracers']
        : [
            'corsair_helmet',
            'anchorbound_plate_body',
            'anchorbound_plate_legs',
            'pathbreaker_boots',
            'dodocamel_gauntlets',
          ];
    const changes = [];
    const main = profile.equipment['/equipment_types/main_hand'];
    const styles = inventory.client.itemDetailMap[main?.hrid]?.equipmentDetail?.combatStats?.combatStyleHrids;
    if (!magic || !styles?.includes('/combat_styles/magic')) {
      const back = magic ? 'enchanted_cloak' : ranged ? 'chimerical_quiver' : 'sinister_cape';
      if (inventory.owned.has('/items/' + back)) changes.push([back, 0]);
      const charm = magic ? 'expert_magic_charm' : ranged ? 'expert_ranged_charm' : 'expert_melee_charm';
      if (!profile.equipment['/equipment_types/charm'] && inventory.owned.has('/items/' + charm))
        changes.push([charm, 0]);
      for (const part of armor) {
        const priority = ranged ? part !== 'marksman_bracers' : part === 'anchorbound_plate_body';
        changes.push([part, strong || (mixed && priority) ? 8 : 7]);
      }
      if (magic)
        changes.push([profile.key === 'cyclops' ? 'blazing_trident' : 'blooming_trident', strong ? 10 : 8]);
    }
    if (magic) {
      if (weapon) changes.push([weapon, strong ? 9 : 7]);
    } else {
      const mainLevel = strong || (mixed && weapon !== 'regal_sword') ? 10 : 8;
      changes.push([weapon, weapon === 'spiked_bulwark' ? 12 : mainLevel]);
      if (weapon !== 'spiked_bulwark')
        changes.push([ranged ? 'orions_shield' : 'knights_aegis', strong || mixed ? 8 : 7]);
    }
    for (const change of changes) {
      const refined = '/items/' + change[0] + '_refined';
      if (
        inventory.owned.get(refined) >= change[1] &&
        inventory.eligible(inventory.client.itemDetailMap[refined].equipmentDetail)
      )
        change[0] += '_refined';
    }
    // A missing listing at one preset enhancement should not discard the
    // whole set. Use nearby listings or the character's own equipment.
    const pieces = [];
    for (const [key, level] of changes) {
      const item = inventory.client.itemDetailMap['/items/' + key];
      if (!item) continue;
      if (!canBuyGear(item)) {
        if (inventory.owned.has(item.hrid)) pieces.push([key, inventory.owned.get(item.hrid)]);
        continue;
      }
      if (!available) {
        pieces.push([key, level]);
        continue;
      }
      const family = key.replace(/_refined$/, '');
      const candidates = inventory.catalog
        .filter((e) => e.key === family || e.key === family + '_refined')
        .flatMap((e) => e.levels.map((l) => ({ ...l, key: e.key })))
        .sort((a, b) => Math.abs(a.level - level) - Math.abs(b.level - level) || a.cost - b.cost);
      if (candidates.length) pieces.push([candidates[0].key, candidates[0].level]);
    }
    const items = [];
    const candidate = previewEquipment(profile, inventory, pieces, items);
    if (!candidate) return null;
    if (
      available &&
      weaponStyle(candidate.equipment, inventory.client) !== kitStyle(profile.key, inventory.client)
    )
      return null;
    const abilities = trialBar(inventory, bar, items, available);
    if (!abilities) return null;
    candidate.player.abilities = abilities;
    return {
      name: (magic ? 'Magic' : ranged ? 'Ranged' : 'Melee') + ' · ' + tier,
      profile: candidate,
      items,
      kit: true,
    };
  }

  function gearCandidates(profile, inventory, detailed, budget) {
    const options = [];
    const enhancements = [];
    const seen = new Set();
    const add = (name, changes, bar = null) => {
      const items = [];
      const candidate = previewEquipment(profile, inventory, changes, items);
      if (!candidate) return;
      if (bar) {
        const abilities = trialBar(inventory, bar, items, true);
        if (!abilities) return;
        candidate.player.abilities = abilities;
      }
      options.push({ name, profile: candidate, items, kit: !!bar });
    };
    for (const [slot, item] of Object.entries(profile.equipment)) {
      if (!item) continue;
      const detail = inventory.client.itemDetailMap[item.hrid];
      const current = item.enhancementLevel;
      if (!detail || current >= 20 || !canBuyGear(detail)) continue;
      if (profile.combat) {
        if (!Object.keys(detail.equipmentDetail.combatEnhancementBonuses || {}).length) continue;
        if (!detailed && !['main_hand', 'two_hand', 'off_hand', 'body'].includes(keyName(slot))) continue;
      } else if (slot.endsWith('_tool') && !slot.endsWith('/' + profile.key + '_tool')) continue;
      const target = Math.max(current + 1, inventory.owned.get(item.hrid) || 0);
      if (profile.combat) enhancements.push([keyName(item.hrid), target]);
      add(detail.name + ' +' + target, [[keyName(item.hrid), target]]);
    }
    if (profile.combat) {
      if (enhancements.length > 1) add('Combined enhancements', enhancements);
      for (const tier of ['standard', 'mixed', 'higher']) {
        const kit = combatKit(profile, inventory, tier);
        if (kit) options.push(kit);
        if (budget != null && (!kit || totalPrice(combinePurchases([], kit.items)) > budget)) {
          const fallback = combatKit(profile, inventory, tier, true);
          if (fallback) options.push(fallback);
        }
      }
    } else {
      const packs = new Map();
      for (const item of Object.values(inventory.client.itemDetailMap)) {
        const detail = item.equipmentDetail;
        if (!detail?.noncombatStats?.[profile.key + 'ChallengeSuccess'] || !inventory.eligible(detail))
          continue;
        const key = keyName(item.hrid);
        const owned = inventory.owned.get(item.hrid);
        if (owned != null) add(item.name + ' +' + owned, [[key, owned]]);
        if (!canBuyGear(item) || key.endsWith('_refined')) continue;
        const slot = detail.type;
        const best = packs.get(slot);
        if (!best || item.itemLevel > best.itemLevel) packs.set(slot, item);
      }
      const pack = [];
      for (const item of packs.values()) {
        const level = item.equipmentDetail.type.endsWith('_tool') ? 10 : 7;
        pack.push([keyName(item.hrid), level]);
        add(item.name + ' +' + level, pack.slice(-1));
      }
      if (pack.length > 1) add(nice(profile.key) + ' set', pack);
    }
    const limit = budget ?? Infinity;
    const currentStyle = profile.combat && weaponStyle(profile.equipment, inventory.client);
    const suggested = profile.combat && kitStyle(profile.key, inventory.client);
    for (const style of new Set([currentStyle, suggested])) {
      if (profile.combat && !style) continue;
      const bar = style !== currentStyle ? combatSets[profile.key][1] : null;
      const books = [];
      if (bar && !trialBar(inventory, bar, books, true)) continue;
      const remaining = limit - totalPrice(combinePurchases([], books));
      if (remaining < 0) continue;
      const packs = upgradePacks(profile, inventory, style, Number.isNaN(remaining) ? Infinity : remaining);
      for (const changes of packs) {
        if (
          bar &&
          !changes.some(
            ([key]) =>
              inventory.client.itemDetailMap['/items/' + key].equipmentDetail.combatStats?.combatStyleHrids,
          )
        )
          continue;
        const label =
          changes.length === 1
            ? inventory.client.itemDetailMap['/items/' + changes[0][0]].name + ' +' + changes[0][1]
            : nice(style || profile.key) + ' set';
        add(label, changes, bar);
      }
    }
    const identity = (p) =>
      JSON.stringify(p.combat ? [Object.entries(p.player.equipment).sort(), p.player.abilities] : p.metrics);
    seen.add(identity(profile));
    return options.filter((option) => {
      const key = identity(option.profile);
      if (seen.has(key)) return false;
      seen.add(key);
      option.cost = totalPrice(combinePurchases([], option.items));
      return true;
    });
  }

  function equipmentCatalog(inventory, budget) {
    const { client, owned, eligible, quote } = inventory;
    const entries = [];
    for (const item of Object.values(client.itemDetailMap)) {
      const detail = item.equipmentDetail;
      if (!detail || !eligible(detail)) continue;
      const key = keyName(item.hrid);
      const held = owned.get(item.hrid) ?? -1;
      const levels = [];
      if (held >= 0) levels.push({ level: held, cost: 0 });
      if (canBuyGear(item)) {
        for (let level = held + 1; level < client.enhancementLevelTotalBonusMultiplierTable.length; level++) {
          const price = quote(item, level).price;
          if (price && (budget == null || price <= budget)) levels.push({ level, cost: price });
        }
        if (budget == null && held < 10 && !levels.some((l) => l.level >= 10))
          levels.push({ level: 10, cost: Infinity });
      }
      if (levels.length) entries.push({ key, detail, levels, refined: key.endsWith('_refined') });
    }
    return entries;
  }

  function weaponStyle(equipment, client) {
    const weapon = equipment['/equipment_types/main_hand'] || equipment['/equipment_types/two_hand'];
    return keyName(client.itemDetailMap[weapon?.hrid]?.equipmentDetail?.combatStats?.combatStyleHrids?.[0]);
  }

  function kitStyle(key, client) {
    const weapon = combatSets[key][0];
    const stats = client.itemDetailMap['/items/' + weapon]?.equipmentDetail?.combatStats;
    return keyName(stats?.combatStyleHrids?.[0]) || 'magic';
  }

  // Scores only narrow the catalog. Every recommendation still requires a room simulation.
  function gearScore(stats, style, skill) {
    if (skill)
      return (
        (stats[skill + 'Speed'] || 0) +
        (stats.skillingSpeed || 0) +
        (stats[skill + 'Efficiency'] || 0) +
        (stats.skillingEfficiency || 0) +
        2 *
          ((stats[skill + 'ChallengeSuccess'] || 0) +
            (stats.skillingChallengeSuccess || 0) +
            (stats[skill + 'Success'] || 0)) +
        (stats.skillingChallengeDoubleProgress || 0) +
        (['foraging', 'milking', 'woodcutting'].includes(skill) ? stats.gatheringQuantity || 0 : 0)
      );
    const hit = (stats[style + 'Damage'] || 0) + (stats[style + 'Accuracy'] || 0) * 0.45;
    const offense =
      (stats.criticalRate || 0) +
      (stats.attackSpeed || 0) +
      (stats.abilityDamage || 0) +
      (stats.abilityHaste || 0) / 100 +
      (stats.castSpeed || 0) +
      (style === 'magic'
        ? (stats.fireAmplify || 0) + (stats.natureAmplify || 0) + (stats.waterAmplify || 0)
        : stats.autoAttackDamage || 0);
    const defense =
      (stats.armor || 0) / 300 +
      (stats.maxHitpoints || 0) / 3500 +
      ((stats.waterResistance || 0) + (stats.fireResistance || 0) + (stats.natureResistance || 0)) / 1200 +
      ((stats.magicEvasion || 0) +
        (stats.rangedEvasion || 0) +
        (stats.stabEvasion || 0) +
        (stats.smashEvasion || 0) +
        (stats.slashEvasion || 0)) /
        30;
    return (
      hit +
      offense +
      defense +
      (style === 'smash' ? stats.defensiveDamage || 0 : 0) +
      (stats.talismanPower || 0)
    );
  }

  function slotChoices(inventory, style, skill) {
    const tag = style || skill;
    if (inventory.byRole.has(tag)) return inventory.byRole.get(tag);
    const choices = new Map();
    const mult = inventory.client.enhancementLevelTotalBonusMultiplierTable;
    for (const { key, detail, levels, refined } of inventory.catalog) {
      const slot = detail.type;
      if (slot.endsWith('_tool') && slot !== '/equipment_types/' + skill + '_tool') continue;
      const stats = (skill ? detail.noncombatStats : detail.combatStats) || {};
      if (stats.combatStyleHrids && !stats.combatStyleHrids.includes('/combat_styles/' + style)) continue;
      const extra = (skill ? detail.noncombatEnhancementBonuses : detail.combatEnhancementBonuses) || {};
      const base = gearScore(stats, style, skill);
      const bonus = gearScore(extra, style, skill);
      if (base <= 0 && bonus <= 0) continue;
      if (!choices.has(slot)) choices.set(slot, []);
      const slotOptions = choices.get(slot);
      for (const { level, cost } of levels) {
        slotOptions.push({ key, level, cost, refined, score: base + bonus * mult[level] });
      }
    }
    for (const options of choices.values()) options.sort((a, b) => a.cost - b.cost || b.score - a.score);
    inventory.byRole.set(tag, choices);
    return choices;
  }

  function upgradePacks(profile, inventory, style, limit) {
    const skill = profile.combat ? null : profile.key;
    const slots = slotChoices(inventory, style, skill);
    const upgrades = [];
    const refined = [];
    const main = '/equipment_types/main_hand',
      two = '/equipment_types/two_hand';
    const preferTwo = !!slots.get(two) && (style === 'smash' || !slots.get(main) || !!profile.equipment[two]);
    const currentStyle = weaponStyle(profile.equipment, inventory.client);
    for (const [slot, options] of slots) {
      const current = profile.equipment[slot];
      const own = options.find(
        (o) => o.key === keyName(current?.hrid) && o.level === current.enhancementLevel,
      );
      let best = own?.score ?? 0;
      let bestRefined;
      const chain = [];
      for (const item of options) {
        if (item.cost > limit) break;
        if (item.refined && item.score > (bestRefined?.score ?? own?.score ?? 0)) bestRefined = item;
        if (item.score <= best) continue;
        best = item.score;
        chain.push(item);
      }
      if (bestRefined && (!style || currentStyle === style || slot === main || slot === two))
        refined.push({ ...bestRefined, gain: bestRefined.score - (own?.score || 0) });
      if (!chain.length || (preferTwo ? slot === main || slot === '/equipment_types/off_hand' : slot === two))
        continue;
      upgrades.push({ chain, score: own?.score || 0, cost: 0 });
    }
    const single = refined
      .sort((a, b) => b.gain - a.gain)
      .slice(0, 3)
      .map((o) => [[o.key, o.level]]);
    const packs = [];
    // Build a ladder of mixed sets from cheap improvements up to the whole budget.
    const ceilings = Number.isFinite(limit)
      ? [0, 0.08, 0.2, 0.45, 0.7, 1].map((f) => f * limit)
      : [0, Infinity];
    let spent = 0;
    for (const cap of ceilings) {
      while (true) {
        let next;
        for (const slot of upgrades) {
          for (const item of slot.chain) {
            if (item.score <= slot.score) continue;
            const extra = item.cost - slot.cost;
            if (spent + extra > cap) break;
            const value = (item.score - slot.score) / Math.max(1, extra);
            if (!next || value > next.value) next = { slot, item, value, extra };
          }
        }
        if (!next) break;
        const { slot, item, extra } = next;
        spent += extra;
        slot.score = item.score;
        slot.cost = item.cost;
        slot.chosen = [item.key, item.level];
      }
      const pack = upgrades.map((s) => s.chosen).filter(Boolean);
      if (pack.length) packs.push(pack);
    }
    return [...single, ...packs];
  }

  function barPatterns(profile, style, inventory) {
    const saved = profile.player.abilities || [];
    const current = saved.filter(Boolean).map((a) => keyName(a.hrid));
    const recommended = combatSets[profile.key][1].split(' ');
    const match = kitStyle(profile.key, inventory.client) === style;
    const standard =
      style === 'magic'
        ? ['mystic_aura', 'elemental_affinity', 'precision', 'entangle', 'life_drain']
        : style === 'ranged'
          ? ['fierce_aura', 'frenzy', 'berserk', 'pestilent_shot', 'steady_shot']
          : ['fierce_aura', 'berserk', 'frenzy', 'precision', style === 'stab' ? 'puncture' : 'maim'];
    const patterns = new Set();
    const add = (bar) => {
      if (bar.length && new Set(bar).size === bar.length) patterns.add(bar.join(' '));
    };
    const hasSpecial = saved[0] && inventory.client.abilityDetailMap[saved[0].hrid]?.isSpecialAbility;
    if (hasSpecial && current.length > 1) {
      const [first, ...normal] = current;
      add([first, ...normal.slice().reverse()]);
      add(['invincible', ...normal.slice(0, -1), 'provoke']);
    }
    const seed = hasSpecial && current.length === 5 ? current : match ? recommended : standard;
    if (profile.key === 'mimic') {
      const other = current.slice(hasSpecial ? 1 : 0).filter((k) => k !== 'toughness');
      add(['invincible', 'toughness', ...other.slice(0, 3)]);
      add(['invincible', 'toughness', 'spike_shell', 'berserk', 'shield_bash']);
      add(['invincible', 'spike_shell', 'toughness', 'provoke', 'shield_bash']);
      add([
        'invincible',
        'toughness',
        ...seed
          .slice(1)
          .filter((k) => k !== 'toughness')
          .slice(0, 3),
      ]);
    }
    const learned = [...inventory.learned.entries()]
      .filter(([, level]) => level > 0)
      .sort((a, b) => b[1] - a[1]);
    let attacks = 0;
    for (const [hrid] of learned) {
      const key = keyName(hrid);
      const ability = inventory.client.abilityDetailMap[hrid];
      if (!ability || seed.includes(key)) continue;
      if (ability.isSpecialAbility) {
        if (key !== 'revive') add([key, ...seed.slice(1)]);
      } else if (
        attacks < 5 &&
        ability.abilityEffects?.some(
          (e) => !e.combatStyleHrid || e.combatStyleHrid === '/combat_styles/' + style,
        )
      ) {
        add([...seed.slice(0, 4), key]);
        attacks++;
      }
    }
    // Keep a special in slot one and test priority changes separately from swaps.
    for (const bar of [current, match ? recommended : standard]) {
      if (bar.length !== 5) continue;
      const [special, a, b, c, d] = bar;
      add(bar);
      add([special, b, a, c, d]);
      add([special, d, a, b, c]);
      add([special, a, b, d, c]);
      add([special, a, b, c, 'quick_aid']);
      add([special, a, b, c, 'precision']);
      add(['invincible', a, b, c, 'provoke']);
      add(['invincible', 'provoke', a, b, c]);
      add(['invincible', a, b, c, d]);
    }
    if (style === 'ranged') {
      for (const special of ['fierce_aura', 'invincible']) {
        for (const last of ['steady_shot', 'provoke'])
          add([special, 'frenzy', 'berserk', 'pestilent_shot', last]);
      }
      add(['invincible', 'provoke', 'frenzy', 'berserk', 'pestilent_shot']);
    } else if (style === 'magic') {
      add(['invincible', 'elemental_affinity', 'entangle', 'life_drain', 'provoke']);
      add(['mystic_aura', 'quick_aid', 'elemental_affinity', 'entangle', 'life_drain']);
      add(['mystic_aura', 'elemental_affinity', 'precision', 'smoke_burst', 'fireball']);
    } else {
      add(['invincible', 'spike_shell', 'berserk', 'shield_bash', 'provoke']);
      add(['invincible', 'spike_shell', 'berserk', 'provoke', 'shield_bash']);
      add(['fierce_aura', 'berserk', 'precision', 'frenzy', style === 'stab' ? 'puncture' : 'maim']);
    }
    return patterns;
  }

  function abilityCandidates(anchor, inventory, budget) {
    const { profile } = anchor;
    const style = weaponStyle(profile.equipment, inventory.client);
    const equipment = (anchor.items || []).filter(
      (i) => !inventory.client.itemDetailMap[i.hrid].abilityBookDetail,
    );
    const candidates = [];
    // Keep an identical Invincible bar as a control for trigger-only upgrades.
    const seen = new Set();
    if (profile.player.abilities?.[0]?.hrid !== '/abilities/invincible')
      seen.add(JSON.stringify(profile.player.abilities));
    for (const bar of barPatterns(profile, style, inventory)) {
      const items = [...equipment];
      const abilities = trialBar(inventory, bar, items, true);
      if (!abilities) continue;
      const identity = JSON.stringify(abilities);
      if (seen.has(identity)) continue;
      seen.add(identity);
      const cost = totalPrice(combinePurchases([], items));
      if (budget != null && cost > budget) continue;
      const player = { ...profile.player, abilities };
      candidates.push({
        profile: { ...profile, player },
        items,
        cost,
        kit: true,
        name: anchor.name || 'Ability order',
      });
    }
    return candidates;
  }

  function triggerTests(option, client) {
    const { key, player, hrid } = option.profile;
    if (player.abilities[0]?.hrid !== '/abilities/invincible') return [];
    const monsters = client.combatMonsterDetailMap || client.monsterDetailMap;
    const enemyBuffs = monsters?.[hrid]?.abilities?.map((a) => keyName(a.abilityHrid)) || [];
    const buff = {
      mimic: 'frenzy',
      salamander: 'mystic_aura',
      siren: 'mystic_aura',
      giant_scorpion: 'berserk',
      giant_mantis: 'precision',
      pyre_hunter: 'precision',
      frost_sniper: 'critical_aura',
      shadow_archer: 'critical_aura',
      cyclops: 'guardian_aura',
      dryad: 'guardian_aura',
    }[key];
    const test = (dependency, condition, comparator = 'is_active', value = 0) => ({
      dependencyHrid: '/combat_trigger_dependencies/' + dependency,
      conditionHrid: '/combat_trigger_conditions/' + condition,
      comparatorHrid: '/combat_trigger_comparators/' + comparator,
      value,
    });
    const variants = [[test('self', 'missing_hp', 'greater_than_equal', 1)]];
    if (enemyBuffs.includes(buff)) {
      const enemy = test('targeted_enemy', buff);
      variants.push([enemy]);
      if (key === 'mimic' && player.abilities.some((a) => a?.hrid === '/abilities/toughness'))
        variants.push([test('self', 'toughness'), enemy]);
    }
    return variants
      .filter((triggers) =>
        triggers.every((t) =>
          client.combatTriggerConditionDetailMap?.[t.conditionHrid]?.allowedComparatorHrids?.includes(
            t.comparatorHrid,
          ),
        ),
      )
      .map((triggers) => {
        const abilities = player.abilities.slice();
        abilities[0] = { ...abilities[0], triggers };
        const condition = triggers
          .map((t) =>
            t.value
              ? 'My missing HP ≥ 1'
              : (keyName(t.dependencyHrid) === 'self' ? 'My ' : 'Target enemy’s ') +
                nice(keyName(t.conditionHrid)) +
                ' active',
          )
          .join(' AND ');
        return {
          ...option,
          profile: { ...option.profile, player: { ...player, abilities } },
          condition,
          control: option,
        };
      });
  }

  async function screenTriggers(job, row, candidates, level, trials) {
    const invincible = candidates.filter(
      (o) => o.profile.player.abilities[0]?.hrid === '/abilities/invincible',
    );
    const withToughness = invincible.filter((o) =>
      o.profile.player.abilities.some((a) => a?.hrid === '/abilities/toughness'),
    );
    const bars = new Set(invincible.slice(0, 2));
    if (row.key === 'mimic') {
      if (withToughness.length) bars.add(withToughness[0]);
      const trained = withToughness.find((o) => o.trained);
      if (trained) bars.add(trained);
    }
    if (!bars.size) return;
    for (const bar of bars) {
      for (const variant of triggerTests(bar, job.inventory.client)) {
        const odds = await planChance(job, variant.profile, level, trials);
        variant.screen = odds.p;
        const order = bar.profile.player.abilities
          .map((a) => nice(keyName(a.hrid)) + ' ' + a.level)
          .join(' → ');
        job.triggerChecks.push({
          key: row.key,
          level,
          condition: variant.condition,
          bar: order,
          before: bar.screen,
          after: odds.p,
          trials,
        });
        if (variant.screen > bar.screen) candidates.push(variant);
      }
    }
    candidates.sort((a, b) => b.screen - a.screen || a.cost - b.cost);
  }

  function bookPurchase(inventory, abilityHrid, level) {
    const item = inventory.client.itemDetailMap['/items/' + keyName(abilityHrid)];
    const current = inventory.learned.get(abilityHrid) || 0;
    if (level <= current) return null;
    const table = inventory.client.levelExperienceTable;
    const needed =
      Math.ceil((table[level] - table[current]) / item.abilityBookDetail.experienceGain) + Number(!current);
    const count = needed - (inventory.counts.get(item.hrid) || 0);
    return count > 0 ? { ...inventory.quote(item, 0, count), abilityHrid, targetLevel: level } : null;
  }

  function raiseBar(anchor, inventory, targets) {
    const profile = anchor.profile;
    const items = (anchor.items || []).filter(
      (i) => !inventory.client.itemDetailMap[i.hrid].abilityBookDetail,
    );
    const abilities = profile.player.abilities.map((a) => {
      if (!a) return a;
      const level = Math.max(a.level, targets.get(a.hrid) || 0);
      const purchase = bookPurchase(inventory, a.hrid, level);
      if (purchase) items.push(purchase);
      return { ...a, level };
    });
    const updated = { ...profile, player: { ...profile.player, abilities } };
    const option = {
      profile: updated,
      items,
      cost: totalPrice(combinePurchases([], items)),
      kit: anchor.kit,
      name: anchor.name || 'Ability levels',
    };
    if (anchor.control) {
      option.condition = anchor.condition;
      option.control = raiseBar(anchor.control, inventory, targets);
    }
    return option;
  }

  // Try a small step, a larger step and a budget-based level for each slot.
  // Level costs are cumulative from the character's learned level.
  function bookCandidates(anchor, inventory, budget) {
    const targets = new Map();
    const options = new Map();
    const max = inventory.client.levelExperienceTable.length - 1;
    const tryLevels = (levels) => {
      const option = raiseBar(anchor, inventory, levels);
      if (budget != null && option.cost > budget) return;
      options.set(gearIdentity(option.profile), option);
    };
    for (const a of anchor.profile.player.abilities.filter(Boolean)) {
      if (a.level >= max) continue;
      const first = bookPurchase(inventory, a.hrid, a.level + 1);
      if (budget != null && first && (!first.price || first.price * first.quantity > budget)) continue;
      const base = a.level < 20 ? 30 : a.level + 5;
      const high = Math.min(max, Math.max(50, a.level + 15));
      targets.set(a.hrid, Math.min(max, base));
      const levels = new Set([Math.min(base, max), high]);
      if (budget != null) {
        let low = a.level,
          top = max;
        const allowance = Math.max(0, budget - (anchor.cost || 0)) * 0.2;
        const original = bookPurchase(inventory, a.hrid, a.level);
        while (low < top) {
          const mid = Math.ceil((low + top) / 2);
          const item = bookPurchase(inventory, a.hrid, mid);
          if (
            !item ||
            (item.price && item.price * item.quantity <= allowance + (original?.quantity || 0) * item.price)
          )
            low = mid;
          else top = mid - 1;
        }
        if (low > a.level) levels.add(low);
      }
      for (const level of levels) tryLevels(new Map([[a.hrid, level]]));
    }
    if (targets.size > 1) tryLevels(targets);
    return [...options.values()];
  }

  async function compareBooks(job, row, anchor, level, trials) {
    const upgrades = bookCandidates(anchor, job.inventory, job.budget);
    await plannerBatch(job, upgrades, async (option) => {
      option.screen = (await planChance(job, option.profile, level, trials)).p;
      job.bookTests++;
    });
    const winning = upgrades
      .filter((o) => o.screen > anchor.screen)
      .sort((a, b) => b.screen - a.screen || a.cost - b.cost);
    if (!winning.length) return;
    const value = (o) => (o.screen - anchor.screen) / Math.max(1, o.cost - (anchor.cost || 0));
    const bestValue = [...winning].sort((a, b) => value(b) - value(a))[0];
    await plannerBatch(job, [...new Set([winning[0], bestValue])], (o) => evaluateGear(job, row, o));
  }

  // A newly learned level-one ability is a poor proxy for a trained bar. Give
  // each distinct group of low-level abilities a priced second comparison.
  function trainedBars(candidates, inventory, budget) {
    const seen = new Set();
    const result = [];
    for (const option of candidates) {
      const low = option.profile.player.abilities.filter((a) => a && a.level < 20);
      if (!low.length) continue;
      const group = low
        .map((a) => a.hrid)
        .sort()
        .join(',');
      if (seen.has(group)) continue;
      for (const target of [50, 30, 10]) {
        const levels = new Map(
          low.map((a) => [
            a.hrid,
            inventory.client.abilityDetailMap[a.hrid].isSpecialAbility ? Math.min(target, 30) : target,
          ]),
        );
        const upgraded = raiseBar(option, inventory, levels);
        if (budget != null && upgraded.cost > budget) continue;
        if (gearIdentity(upgraded.profile) === gearIdentity(option.profile)) continue;
        seen.add(group);
        upgraded.trained = true;
        result.push(upgraded);
        break;
      }
    }
    return result;
  }

  async function compareAbilities(job, row, anchor) {
    const key = row.key + '|' + gearIdentity({ ...anchor.profile, player: null });
    if (job.checkedSets.has(key)) {
      job.screened.add(anchor.profile.equipment);
      return;
    }
    job.checkedSets.add(key);
    job.screened.add(anchor.profile.equipment);
    const candidates = abilityCandidates(anchor, job.inventory, job.budget);
    const level = anchor.level + 1;
    const trials = Math.min(job.trials, 60);
    await plannerBatch(job, candidates, async (option) => {
      option.screen = (await planChance(job, option.profile, level, trials)).p;
      job.barTests++;
    });
    const rank = (a, b) => b.screen - a.screen || a.cost - b.cost;
    candidates.sort(rank);
    const trained = trainedBars(candidates, job.inventory, job.budget);
    await plannerBatch(job, trained, async (option) => {
      option.screen = (await planChance(job, option.profile, level, trials)).p;
      job.bookTests++;
    });
    candidates.push(...trained);
    candidates.sort(rank);
    const check = Math.min(job.trials, 120);
    const leaders = new Set(candidates.slice(0, 4));
    const special = candidates.filter((o) => o.profile.player.abilities[0]?.hrid === '/abilities/invincible');
    for (const o of special.slice(0, 2)) leaders.add(o);
    const tough = special.find((o) =>
      o.profile.player.abilities.some((a) => a?.hrid === '/abilities/toughness'),
    );
    if (tough) leaders.add(tough);
    const trainedTough = special.find(
      (o) => o.trained && o.profile.player.abilities.some((a) => a?.hrid === '/abilities/toughness'),
    );
    if (trainedTough) leaders.add(trainedTough);
    await plannerBatch(job, [...leaders], async (o) => {
      o.screen = (await planChance(job, o.profile, level, check)).p;
    });
    const shortlist = [...leaders].sort(rank);
    await screenTriggers(job, row, shortlist, level, check);
    const finalists = shortlist.slice(0, 2);
    const affordable = candidates.sort(rank).find((o) => o.cost <= (anchor.cost || 0));
    if (affordable) finalists.push(affordable);
    const current = { ...anchor, screen: (await planChance(job, anchor.profile, level, check)).p };
    const best = [current, ...shortlist].sort(rank)[0];
    await plannerBatch(
      job,
      [...new Set([...finalists, ...finalists.map((o) => o.control).filter(Boolean)])],
      (o) => evaluateGear(job, row, o),
    );
    if (best.profile.player.abilities?.some(Boolean)) await compareBooks(job, row, best, level, check);
  }

  function gearIdentity(profile) {
    const worn = Object.values(profile.equipment)
      .filter(Boolean)
      .map((i) => i.hrid + ':' + i.enhancementLevel)
      .sort();
    return JSON.stringify([worn, profile.player?.abilities]);
  }

  function recordGearTest(job, row, option) {
    job.gearTests++;
    const purchases = option.items.filter((i) => i.hrid.endsWith('_refined'));
    if (purchases.length) job.refinedTests++;
    for (const item of purchases) row.refines.add(item.hrid);
  }

  function sharedBuilds(row, donor, source, inventory) {
    const { client } = inventory;
    const equipment = { ...source.profile.equipment };
    const style = weaponStyle(equipment, client);
    if (!style) return [];
    const base = (source.items || []).filter((i) => client.itemDetailMap[i.hrid].equipmentDetail);
    const name = nice(donor.key) + ' gear';
    const saved = source.profile.player.abilities || [];
    const options = [];
    function add(abilities, items, kit) {
      if (!abilities?.some(Boolean)) return;
      const player = { ...row.profile.player, equipment, abilities };
      const profile = { ...row.profile, equipment, player };
      options.push({ name, profile, items, kit, cost: totalPrice(combinePurchases([], items)) });
    }
    // Test the actual shared bar with default timing. Never copy a trigger for
    // another enemy into the recommended loadout.
    add(
      saved.map((a) => a && { ...a, triggers: null }),
      source.items || [],
      true,
    );
    if (style === weaponStyle(row.profile.equipment, client)) add(row.profile.player.abilities, base, false);
    if (style === kitStyle(row.key, client)) {
      const bar = combatSets[row.key][1];
      const items = [...base];
      add(trialBar(inventory, bar, items, true), items, true);
      const borrowed = bar.split(' ').map((key) => saved.find((a) => a?.hrid === '/abilities/' + key));
      if (borrowed.length === saved.length && borrowed.every(Boolean))
        add(
          borrowed.map((a) => ({ ...a, triggers: null })),
          source.items || [],
          true,
        );
    }
    return options;
  }

  async function compareShared(job, plan) {
    const selected = new Set(plan.best.choices);
    const tasks = [];
    for (const row of job.rows) {
      const group = Object.values(roomGroups).find((g) => g.includes(row.key));
      if (!group) continue;
      for (const donor of job.field) {
        if (donor.key === row.key || !group.includes(donor.key)) continue;
        const source = recommendedOption(donor, selected) || donor;
        for (const option of sharedBuilds(row, donor, source, job.inventory)) {
          if (job.budget != null && option.cost > job.budget) continue;
          const id = gearIdentity(option.profile);
          if (row.shared.has(id) || row.original === id) continue;
          row.shared.add(id);
          const style = weaponStyle(option.profile.equipment, job.inventory.client);
          const key = nice(donor.key) + ' · ' + nice(style);
          tasks.push({ row, option, key });
        }
      }
    }
    await plannerBatch(job, tasks, async ({ row, option, key }) => {
      await evaluateGear(job, row, option);
      recordGearTest(job, row, option);
      row.borrowed.set(key, Math.max(row.borrowed.get(key) || 0, option.level || 0));
    });
    return tasks.some(({ row, option }) => option.level > row.level);
  }

  // A swap replaces its old purchases, including when it displaces a two-handed
  // weapon. Keep the exact bar, book costs and any trigger control for rechecks.
  function replaceGear(anchor, inventory, changes) {
    const additions = [];
    const profile = previewEquipment(anchor.profile, inventory, changes, additions);
    if (!profile) return null;
    const items = [...(anchor.items || []), ...additions].filter((item) => {
      const slot = inventory.client.itemDetailMap[item.hrid].equipmentDetail?.type;
      const worn = profile.equipment[slot];
      return !slot || (worn?.hrid === item.hrid && worn.enhancementLevel === item.level);
    });
    const cost = totalPrice(combinePurchases([], items));
    const option = { profile, cost, items, name: 'Gear upgrades', kit: anchor.kit, changes };
    if (anchor.control) {
      const player = { ...profile.player, abilities: anchor.control.profile.player.abilities };
      option.control = { ...option, profile: { ...profile, player } };
      option.condition = anchor.condition;
    }
    return option;
  }

  function armorPairs(anchor, inventory, limit) {
    const groups = (slot) => {
      const keys = ['anchorbound', 'maelstrom'].flatMap((name) =>
        ['', '_refined'].map((suffix) => name + '_plate_' + slot + suffix),
      );
      const level = anchor.profile.equipment['/equipment_types/' + slot]?.enhancementLevel ?? 8;
      return inventory.catalog
        .filter((entry) => keys.includes(entry.key))
        .map(({ key, levels }) => {
          const sorted = [...levels].sort(
            (a, b) => Math.abs(a.level - level) - Math.abs(b.level - level) || a.cost - b.cost,
          );
          return {
            key,
            preferred: sorted[0],
            cheap: sorted.sort((a, b) => a.cost - b.cost || b.level - a.level)[0],
          };
        });
    };
    const bodies = groups('body'),
      legs = groups('legs');
    const pairs = [];
    for (const top of bodies)
      for (const bottom of legs) {
        for (const tier of ['preferred', 'cheap']) {
          const option = replaceGear(anchor, inventory, [
            [top.key, top[tier].level],
            [bottom.key, bottom[tier].level],
          ]);
          if (!option || option.cost > limit) continue;
          option.pair = top.key + '+' + bottom.key;
          pairs.push(option);
          break;
        }
      }
    return pairs;
  }

  // For screening, allow a shared item to move to a higher enhancement.
  // Final carts still require matching simulations for every room using it.
  function upgradePrice(fixed, items) {
    const replacements = new Set(items.filter((i) => !i.abilityHrid).map(purchaseFamily));
    const remaining = [...fixed].filter(([, i]) => !replacements.has(purchaseFamily(i)));
    return totalPrice(combinePurchases(remaining, items));
  }

  function slotUpgrades(anchor, inventory, fixed, budget) {
    const { profile } = anchor;
    const style = profile.combat && weaponStyle(profile.equipment, inventory.client);
    const options = [];
    for (const { key, detail, levels, refined } of inventory.catalog) {
      const slot = detail.type;
      const current = profile.equipment[slot];
      const sameFamily =
        current && keyName(current.hrid).replace(/_refined$/, '') === key.replace(/_refined$/, '');
      if (!sameFamily && !refined) continue;
      if (slot.endsWith('_tool') && slot !== '/equipment_types/' + profile.key + '_tool') continue;
      const stats = (profile.combat ? detail.combatStats : detail.noncombatStats) || {};
      const bonus =
        (profile.combat ? detail.combatEnhancementBonuses : detail.noncombatEnhancementBonuses) || {};
      const skill = profile.combat ? null : profile.key;
      if (stats.combatStyleHrids && !stats.combatStyleHrids.includes('/combat_styles/' + style)) continue;
      if (slot.endsWith('/off_hand') && profile.equipment['/equipment_types/two_hand']) continue;
      if (
        gearScore(stats, style, skill) <= 0 &&
        gearScore(bonus, style, skill) <= 0 &&
        !(sameFamily && profile.combat)
      )
        continue;
      const candidates = [];
      for (const { level } of levels) {
        if (current?.hrid === '/items/' + key && level <= current.enhancementLevel) continue;
        const option = replaceGear(anchor, inventory, [[key, level]]);
        if (!option || (budget != null && option.cost > budget)) continue;
        option.total = upgradePrice(fixed, option.items);
        option.slot = slot;
        candidates.push(option);
      }
      // Screen individual enhancements within the remaining spend. For other
      // item families test a representative tier without relying on gearScore rank.
      if (sameFamily) options.push(...candidates.filter((o) => budget == null || o.total <= budget));
      const best = candidates.filter((o) => budget == null || o.total <= budget).at(-1);
      const near = candidates.sort(
        (a, b) =>
          Math.abs(a.changes[0][1] - (current?.enhancementLevel ?? 8)) -
          Math.abs(b.changes[0][1] - (current?.enhancementLevel ?? 8)),
      )[0];
      if (best) options.push(best);
      if (near) options.push(near);
    }
    return options;
  }

  function combineUpgrades(anchor, inventory, singles, fixed, budget) {
    const bundles = [];
    const slots = new Set();
    const changes = [];
    for (const option of singles) {
      if (!option.slot || slots.has(option.slot)) continue;
      const two = '/equipment_types/two_hand';
      const one = ['/equipment_types/main_hand', '/equipment_types/off_hand'];
      if (option.slot === two && one.some((slot) => slots.has(slot))) continue;
      if (one.includes(option.slot) && slots.has(two)) continue;
      const next = replaceGear(anchor, inventory, [...changes, ...option.changes]);
      if (!next || (budget != null && upgradePrice(fixed, next.items) > budget)) continue;
      slots.add(option.slot);
      changes.push(...option.changes);
      if (changes.length > 1) bundles.push(next);
    }
    return bundles;
  }

  async function improveGear(job, plan) {
    const selected = new Set(plan.best.choices);
    let changed = false;
    await plannerBatch(
      job,
      job.rows,
      async (row) => {
        const anchor = recommendedOption(row, selected) || row;
        const fixed = plan.best.choices
          .filter((o) => o !== anchor)
          .reduce((cart, o) => combinePurchases(cart, o.items), new Map());
        const seen = new Set([gearIdentity(anchor.profile), row.original]);
        const level = Math.max(20, anchor.level + 1);
        const trials = Math.min(job.trials, 48);
        const screens = [];
        const test = async (option) => {
          if (option.pair) row.pairs.add(option.pair);
          const id = gearIdentity(option.profile);
          if (seen.has(id)) return;
          seen.add(id);
          option.total = upgradePrice(fixed, option.items);
          const odds = await planChance(job, option.profile, level, trials);
          option.screen = odds.p;
          screens.push(option);
          recordGearTest(job, row, option);
          row.swaps++;
        };
        const upgrades = slotUpgrades(anchor, job.inventory, fixed, job.budget);
        if (row.profile.combat) {
          const isMelee = (o) =>
            ['stab', 'slash', 'smash'].includes(weaponStyle(o.profile.equipment, job.inventory.client));
          const melee = isMelee(anchor)
            ? anchor
            : row.options.find((o) => !o.uncertain && isMelee(o)) || row.melee;
          if (melee && (roomGroups.melee.includes(row.key) || row.key === 'mimic' || isMelee(anchor)))
            upgrades.push(...armorPairs(melee, job.inventory, job.budget ?? Infinity));
        }
        await plannerBatch(job, upgrades, test);
        const byOdds = (a, b) => b.screen - a.screen || a.total - b.total || a.cost - b.cost;
        screens.sort(byOdds);
        const affordable = screens.filter((o) => job.budget == null || o.total <= job.budget);
        const baseline = anchor.level < 20 ? 0 : anchor.chance;
        const useful = affordable.filter((o) => o.slot && o.screen >= Math.min(job.target, baseline));
        await plannerBatch(job, combineUpgrades(anchor, job.inventory, useful, fixed, job.budget), test);
        screens.sort(byOdds);
        const finalists = new Set([...screens.slice(0, 3), ...affordable.slice(0, 2)]);
        const pair = screens.find((o) => o.pair);
        if (pair) finalists.add(pair);
        const bestBundle = screens.find((o) => o.changes.length > 1 && !o.pair);
        if (bestBundle) finalists.add(bestBundle);
        for (const option of finalists) {
          if (!option.screen || option.screen + 0.15 < job.target) continue;
          put('planProgress', nice(row.key) + ' · Checking upgrade finalists');
          await evaluateGear(job, row, option);
          if (option.level > row.level) changed = true;
        }
      },
      [72, 86, 'Checking swaps'],
    );
    return changed;
  }

  async function expandPlan(job, plan) {
    job.incumbent = plan.best;
    plannerProgress(job, 64, 'Shared loadouts');
    const initialShared = await compareShared(job, plan);
    const initialProjected = await compareInventory(job, plan.best);
    if (initialShared || initialProjected) {
      plan = await verifyRecommendations(job);
      job.incumbent = plan.best;
    }
    plannerProgress(job, 72, 'Equipment and armor swaps');
    if (await improveGear(job, plan)) {
      plan = await verifyRecommendations(job);
      job.incumbent = plan.best;
    }
    plannerProgress(job, 89, 'Verifying shared upgrades');
    while (true) {
      const shared = await compareShared(job, plan);
      const projected = await compareInventory(job, plan.best);
      if (!shared && !projected) return plan;
      plan = await verifyRecommendations(job);
      job.incumbent = plan.best;
    }
  }

  const commonGear = [
    'guzzling_pouch',
    'philosophers_necklace',
    'philosophers_earrings',
    'philosophers_ring',
  ];

  function commonSets(inventory, budget) {
    const groups = inventory.catalog.filter((e) => commonGear.includes(e.key));
    const sets = [];
    for (const fraction of [0.04, 0.15]) {
      const bundle = [];
      for (const entry of groups) {
        const levels = entry.levels;
        const limit = budget == null ? Infinity : budget * fraction;
        const closest =
          levels.filter((l) => l.cost <= limit).at(-1) || [...levels].sort((a, b) => a.cost - b.cost)[0];
        const part = [entry.key, closest.level];
        sets.push([part]);
        bundle.push(part);
      }
      if (bundle.length > 1) sets.push(bundle);
    }
    return sets;
  }

  function relevantAccessory(row, key, client) {
    if (row.profile.combat) return true;
    const stats = client.itemDetailMap['/items/' + key].equipmentDetail.noncombatStats;
    return stats && gearScore(stats, null, row.key) > 0;
  }

  async function seedSharedItems(job) {
    const sets = commonSets(job.inventory, job.budget);
    const tasks = [];
    for (const row of job.rows) {
      const seen = new Set([row.original]);
      for (const set of sets) {
        const changes = set.filter(([key]) => relevantAccessory(row, key, job.inventory.client));
        if (!changes.length) continue;
        const option = replaceGear(row, job.inventory, changes);
        if (!option || (job.budget != null && option.cost > job.budget)) continue;
        const id = gearIdentity(option.profile);
        if (seen.has(id)) continue;
        seen.add(id);
        option.name = 'Shared accessories';
        tasks.push({ row, option });
      }
    }
    await plannerBatch(
      job,
      tasks,
      async ({ row, option }) => {
        await evaluateGear(job, row, option);
        job.universalTests++;
        recordGearTest(job, row, option);
      },
      [49, 57, 'Pouch and jewelry'],
    );
  }

  function inventoryTargets(plan) {
    const books = new Map();
    for (const choice of plan.choices) {
      for (const a of choice.profile.player?.abilities || []) {
        if (a) books.set(a.hrid, Math.max(books.get(a.hrid) || 0, a.level));
      }
    }
    return books;
  }

  function projectedInventory(job, row, anchor, plan, books) {
    const swaps = [],
      shared = [];
    const { client } = job.inventory;
    for (const item of plan.cart.values()) {
      const slot = client.itemDetailMap[item.hrid].equipmentDetail?.type;
      if (!slot) continue;
      const current = anchor.profile.equipment[slot];
      if (current?.hrid === item.hrid && current.enhancementLevel >= item.level) continue;
      const key = keyName(item.hrid);
      if (current && purchaseFamily(current) === purchaseFamily(item)) swaps.push([key, item.level]);
      else if (commonGear.includes(key) && relevantAccessory(row, key, client))
        shared.push([key, item.level]);
    }
    const combinations = [];
    if (swaps.length) combinations.push(swaps);
    if (shared.length) combinations.push([...swaps, ...shared]);
    if (row.profile.combat && anchor.profile.player.abilities?.some((a) => a && books.get(a.hrid) > a.level))
      combinations.push([]);
    const options = [];
    for (const changes of combinations) {
      let option = replaceGear(anchor, job.inventory, changes);
      if (!option) continue;
      if (row.profile.combat) option = raiseBar(option, job.inventory, books);
      if (!canSupply(plan.cart, option.items)) continue;
      option.name = 'Shared inventory';
      options.push(option);
    }
    return options;
  }

  // Re-test substitutions before they can count toward a plan. Revisit only
  // rooms whose equipment or ability levels would actually change.
  async function compareInventory(job, plan) {
    const selected = new Set(plan.choices);
    const books = inventoryTargets(plan);
    const tasks = [];
    for (const row of job.rows) {
      const winner = recommendedOption(row, selected) || row;
      const anchors = new Set([winner, row]);
      const families = new Set([...plan.cart.values()].map(purchaseFamily));
      for (const o of row.options) {
        if (o.uncertain || o.level <= winner.level) continue;
        if (o.items.some((i) => families.has(purchaseFamily(i)) && !plan.cart.has(i.id))) anchors.add(o);
        if (anchors.size >= 4) break;
      }
      for (const anchor of anchors)
        for (const option of projectedInventory(job, row, anchor, plan, books)) {
          const id = gearIdentity(option.profile);
          if (
            row.original === id ||
            row.projected.has(id) ||
            row.options.some((o) => gearIdentity(o.profile) === id)
          )
            continue;
          row.projected.add(id);
          tasks.push({ row, option });
        }
    }
    await plannerBatch(job, tasks, async ({ row, option }) => {
      await evaluateGear(job, row, option);
      recordGearTest(job, row, option);
    });
    return tasks.some(({ row, option }) => option.level > row.level);
  }

  // Books permanently raise an ability across loadouts. Lower-level screens
  // can help find a plan, but they cannot be its final forecast.
  async function reconcileBooks(job, plan) {
    const selected = new Set(plan.choices);
    const targets = inventoryTargets(plan);
    let rejected = false;
    await plannerBatch(job, job.rows, async (row) => {
      if (!row.profile.combat) return;
      const winner = recommendedOption(row, selected);
      if (!winner || !winner.profile.player.abilities?.some((a) => a && targets.get(a.hrid) > a.level))
        return;
      const exact = raiseBar(winner, job.inventory, targets);
      const cutoff = await planCutoff(job, exact.profile, job.trials);
      Object.assign(exact, { level: cutoff.level, curve: cutoff.curve, chance: cutoff.p });
      if (exact.level > row.level) await recheckCombatGain(job, row, exact);
      if (!exact.check || exact.uncertain || !canSupply(plan.cart, exact.items)) {
        winner.uncertain = true;
        rejected = true;
        return;
      }
      row.options.push(exact);
      plan.choices[plan.choices.indexOf(winner)] = exact;
    });
    return !rejected;
  }

  function verifyCart(job, plan) {
    const cart = plan.cart;
    const families = new Set();
    for (const item of cart.values()) {
      const family = purchaseFamily(item);
      if (families.has(family)) throw new Error('Conflicting equipment purchases. Run again.');
      families.add(family);
    }
    if (job.budget != null && !(totalPrice(cart) <= job.budget)) throw new Error('Plan exceeded the budget.');
    for (const choice of plan.choices) {
      if (choice.provisional || choice.uncertain) throw new Error('Incomplete loadout verification.');
      if (!canSupply(cart, choice.items)) throw new Error('Incomplete purchase list.');
    }
  }

  let plannerJob = null;
  const planChannel = id + '-planner';
  const resultBox = ui('planResults');
  const money = (value) =>
    Number.isFinite(value) ? value.toLocaleString('en-US', { maximumFractionDigits: 0 }) : 'No price';
  const counted = (n, noun) => money(n) + ' ' + noun + (n === 1 ? '' : 's');
  const signed = (value) => (value > 0 ? '+' : '') + Number(value.toFixed(2));
  for (const key of skipOrder) ui('planScope').add(new Option(nice(key), key));

  function planElement(parent, tag, text) {
    const el = document.createElement(tag);
    if (text != null) el.textContent = text;
    parent.append(el);
    return el;
  }
  function planDetails(parent, title) {
    const details = planElement(parent, 'details');
    planElement(details, 'summary', title);
    return details;
  }
  function planTable(parent, labels, values) {
    const table = planElement(parent, 'table');
    const head = table.createTHead().insertRow();
    for (const label of labels) planElement(head, 'th', label);
    const body = table.createTBody();
    for (const row of values) {
      const tr = body.insertRow();
      for (const value of row) tr.insertCell().textContent = value;
    }
    return body;
  }
  const roomGroups = {
    ranged: ['siren', 'salamander', 'dryad'],
    melee: ['frost_sniper', 'shadow_archer', 'pyre_hunter'],
    magic: ['giant_mantis', 'giant_scorpion', 'cyclops'],
  };
  const runSupplies = [
    ['Torch', 'Torches', 100, 400],
    ['Shroud', 'Shrouds', 4, 12],
    ['Beacon', 'Beacons', 5, 15],
  ];
  for (const [name, plural, , max] of runSupplies) {
    const row = planElement(ui('planRoute'), 'div');
    row.className = 'row controls';
    const amount = planElement(planElement(row, 'label', plural), 'input');
    Object.assign(amount, { id: 'plan' + plural, type: 'number', min: name === 'Torch' ? 1 : 0, max });
    const tier = planElement(planElement(row, 'label', 'Tier'), 'select');
    tier.id = 'plan' + name + 'Tier';
    for (const key of ['auto', 'basic', 'advanced', 'expert']) tier.add(new Option(nice(key), key));
  }

  function runSettings(sim) {
    const { characterInfo: info, characterSetting: settings } = sim.data.characterData;
    const objective = ui('planObjective').value;
    const rule = { objective };
    if (objective === 'target') rule.floor = Number(ui('planFloor').value);
    const tries = ui('planTries');
    tries.placeholder = ui('tries').value;
    rule.tries = Number(tries.value || tries.placeholder);
    for (const [name, plural, base] of runSupplies) {
      const tier = ui('plan' + name + 'Tier');
      const amount = ui('plan' + plural);
      const fallback = name === 'Torch' ? 'basic' : null;
      const preset =
        settings['labyrinth' + name + 'Hrid']?.match(/\/(basic|advanced|expert)_/)?.[1] || fallback;
      const chosen = tier.value === 'auto' ? preset : tier.value;
      const automatic = 'Auto · ' + (preset ? nice(preset) : 'None');
      if (tier.options[0].text !== automatic) tier.options[0].text = automatic;
      amount.placeholder = String(chosen ? info?.['labyrinth' + name + 'Cap'] || base : 0);
      rule[name.toLowerCase() + 'Tier'] = chosen || 'basic';
      rule[plural.toLowerCase()] = Number(amount.value || amount.placeholder);
    }
    put('runSummary', 'Run settings · ' + rule.tries + ' attempts per room');
    return rule;
  }

  function clearPlanner(message = '') {
    plannerJob?.controller.abort();
    plannerJob = null;
    ui('planTiming').hidden = true;
    resultBox.replaceChildren();
    put('planProgress', message);
    put('planInputs', 'Run a comparison to see the character data used.');
    const gear = ui('planMode').value === 'gear';
    const objective = ui('planObjective').value;
    const focus = gear && objective === 'focus';
    const target = gear && objective === 'target';
    ui('planMoney').hidden = ui('planBudgetLabel').hidden = ui('objectiveLabel').hidden = !gear;
    ui('planChoice').hidden = gear && !target && !focus;
    ui('scopeLabel').hidden = gear && !focus;
    ui('floorLabel').hidden = !target;
    ui('planScope').options[0].disabled = focus;
    if (focus && ui('planScope').value === 'all') ui('planScope').value = 'ranged';
    const hints = {
      optimal: 'Maximize average exit tokens across the full run.',
      target: 'Maximize the chance of clearing this floor’s exit.',
      spread: 'Favor improvements across many room types.',
      focus: 'Maximize level gains for the selected rooms.',
    };
    put('planStart', gear ? 'Find upgrades' : 'Compare next levels');
    put(
      'planHint',
      gear ? hints[objective] : 'Rank each next level by the odds gained per 100 Labyrinth Tokens.',
    );
  }
  function updatePlanner(sim) {
    ui('planStart').disabled = !!sim.error;
    if (
      plannerJob &&
      (sim.error ||
        plannerJob.character !== sim.data.characterData.character?.id ||
        sim.trials !== plannerJob.sim.trials)
    )
      clearPlanner('Character or settings changed. Run again.');
    if (!sim.error) runSettings(sim);
  }
  for (const el of ui('planner').querySelectorAll('input, select'))
    el.oninput = () => {
      if (el === ui('planMode')) ui('planScope').value = 'all';
      clearPlanner();
      updatePlanner(connectToolasha());
    };
  clearPlanner();

  function plannerProfiles(sim, scope) {
    const keys = skipOrder.filter(
      (key) =>
        scope === 'all' ||
        scope === key ||
        roomGroups[scope]?.includes(key) ||
        scope === (plans.monsters.includes(key) ? 'combat' : 'skill'),
    );
    return keys.map((key) => {
      let profile;
      try {
        profile = roomProfile(sim, key);
      } catch {
        throw new Error('Check the ' + nice(key) + ' loadout in Automation, then retry.');
      }
      profile.equipment = profile.combat ? profile.player.equipment : skillEquipment(profile);
      return { key, profile, options: [] };
    });
  }
  function inputSummary(job) {
    const { sim, inventory, rows } = job;
    const character = sim.data.characterData;
    const player = rows.find((row) => row.profile.combat)?.profile.player ?? sim.adapter.buildPlayerDTO();
    const count = (o) => Object.values(o || {}).filter((v) => v > 0).length;
    const worn = (character.characterTalismans || []).filter((t) => t.slotIndex > 0).length;
    const lines = [
      counted(rows.filter((r) => r.profile.loadoutId).length, 'saved assignment') +
        ' · ' +
        counted(rows.length, 'room'),
      counted(inventory.owned.size, 'gear type') +
        ' owned · ' +
        counted(inventory.counts.get('/items/labyrinth_token') || 0, 'token'),
      counted(count(player?.houseRooms), 'house room') +
        ' · ' +
        counted(count(player?.shrineLevels), 'combat shrine'),
      counted(
        (player?.characterAchievements || []).filter((a) => a.isCompleted).length,
        'completed achievement',
      ),
      counted(worn, 'slotted talisman') +
        (rows.some((r) => r.profile.combat) ? ' · ' + job.talismans + ' seen in combat kernel (max)' : ''),
      sim.crates.map((c) => nice(keyName(c))).join(' · ') || 'No crates',
      labBoosts.map((b) => b.name + ' ' + (character.characterInfo?.[b.key] || 0)).join(' · '),
      [...job.engines].join(' · '),
    ];
    if (job.gear)
      lines.push(
        counted(job.gearTests, 'gear test') + ' · ' + counted(job.barTests, 'ability bar test'),
        counted(job.bookTests, 'book upgrade test') +
          ' · ' +
          counted(job.universalTests, 'shared accessory test'),
        counted(job.simulations, 'combat simulation') +
          ' · ' +
          counted(job.hits, 'cache hit') +
          ' · ' +
          Math.round((performance.now() - job.started) / 1000) +
          's',
        counted(job.refinedTests, 'test') +
          ' with a refined purchase · ' +
          counted(job.triggerChecks.length, 'trigger test'),
        inventory.timestamp
          ? 'Ask cache · ' + new Date(inventory.timestamp).toLocaleString()
          : 'Ask cache time unavailable',
      );
    put('planInputs', lines.filter(Boolean).join('\n'));
    if (job.unconfirmed)
      planElement(
        resultBox,
        'p',
        'Some combat tests could not confirm the worn talismans in the kernel.',
      ).className = 'warn';
    if (
      worn &&
      sim.version !== 'Toolasha 3.42.6' &&
      rows.some((r) => !r.profile.combat && r.profile.loadoutId)
    )
      planElement(
        resultBox,
        'p',
        'Saved skilling talisman bonuses depend on this Toolasha version.',
      ).className = 'warn';
  }
  function observeOdds(job, profile, odds) {
    job.engines.add(odds.source);
    job.talismans = Math.max(job.talismans, odds.talismans || 0);
    if (
      profile.combat &&
      profile.player.equipment['/equipment_types/belt'] &&
      (profile.sim.data.characterData.characterTalismans || []).some((t) => t.slotIndex > 0) &&
      !odds.talismans
    )
      job.unconfirmed = true;
  }

  async function planCutoff(job, profile, trials, low = 20) {
    const samples = new Map();
    const result = await estimateCutoff(profile, job.target, job.controller.signal, {
      low,
      trials,
      test: (level) => planChance(job, profile, level, trials),
      observe: (p, odds, level) => samples.set(level, odds.p),
    });
    const best = result.best ?? { level: 19 };
    if (job.gear && (result.best || low === 20)) {
      const probes = profile.combat
        ? [20, best.level - 60, best.level - 20]
        : Array.from({ length: Math.floor(best.level / 10) }, (_, i) => 20 + i * 10);
      for (const level of probes) {
        if (level < 20 || level > best.level || samples.has(level)) continue;
        const odds = await planChance(job, profile, level, Math.min(100, trials));
        samples.set(level, odds.p);
      }
      best.curve = chanceCurve(best.level, samples, job.target);
      best.curve.id = ++job.curveId;
    }
    return best;
  }
  async function baseline(job) {
    await plannerBatch(
      job,
      job.field,
      async (row) => {
        const cutoff = await planCutoff(job, row.profile, job.trials);
        row.level = cutoff.level;
        row.chance = cutoff.p;
        row.curve = cutoff.curve;
      },
      [1, 12, 'Current loadouts'],
    );
  }
  function variance(odds) {
    return odds.n ? (odds.p * (1 - odds.p)) / odds.n : 0;
  }
  async function compareBoosts(job) {
    const info = job.sim.data.characterData.characterInfo || {};
    const upgrades = labBoosts
      .filter((b) => job.rows.some((r) => r.profile.combat === b.combat))
      .map((b) => {
        const current = Number(info[b.key]) || 0;
        return { ...b, current, price: 40 * (current + 1), results: [] };
      });
    const active = upgrades.filter((b) => b.current < 12);
    if (!active.length) {
      planElement(resultBox, 'strong', 'All relevant room boosts are at level 12.');
      return;
    }
    await baseline(job);
    await plannerBatch(
      job,
      job.rows,
      async (row) => {
        const matching = active.filter((b) => b.combat === row.profile.combat);
        if (!matching.length) return;
        const level = row.level + 1;
        const before = await planChance(job, row.profile, level);
        for (const boost of matching) {
          put('planProgress', boost.name + ' · ' + nice(row.key) + ' ' + level);
          const after = await planChance(job, previewBoost(row.profile, boost), level);
          boost.results.push({ row, level, before, after });
        }
      },
      [12, 98, 'Comparing Lab boosts'],
    );
    for (const boost of active) {
      boost.gain =
        (100 * boost.results.reduce((sum, r) => sum + r.after.p - r.before.p, 0)) / job.rows.length;
      boost.margin =
        (196 * Math.sqrt(boost.results.reduce((sum, r) => sum + variance(r.after) + variance(r.before), 0))) /
        job.rows.length;
      boost.efficiency = (100 * boost.gain) / boost.price;
    }
    active.sort((a, b) => b.efficiency - a.efficiency);
    const first = active.find((b) => b.gain > b.margin);
    const tokens = job.inventory.counts.get('/items/labyrinth_token') || 0;
    const affordable = active.filter((b) => b.price <= tokens);
    const available = affordable.find((b) => b.gain > b.margin);
    planElement(
      resultBox,
      'strong',
      first
        ? 'Best gain per token · ' + first.name + ' ' + (first.current + 1)
        : 'No clear gain at this target and trial count.',
    );
    planElement(
      resultBox,
      'p',
      counted(tokens, 'token') + ' · ' + affordable.length + ' of ' + active.length + ' affordable',
    );
    if (first && first.price > tokens) {
      planElement(
        resultBox,
        'small',
        counted(first.price - tokens, 'more token') +
          ' for ' +
          first.name +
          (available ? ' · Best affordable gain from ' + available.name : ''),
      );
    }
    planElement(
      resultBox,
      'small',
      'Average gain in percentage points per 100 tokens at the next room level. * Within sampling noise.',
    );
    planTable(
      resultBox,
      ['Boost', 'Next', 'Cost', 'pp / 100'],
      active.map((b) => [
        b.name,
        b.current + 1,
        b.price,
        signed(b.efficiency) + (b.combat && Math.abs(b.gain) <= b.margin ? '*' : ''),
      ]),
    );
    for (const b of active) {
      const detail = planDetails(resultBox, b.name + ' · ' + signed(b.gain) + ' pp · ' + b.price + ' tokens');
      planTable(
        detail,
        ['Room', 'Level', 'Now', 'After'],
        b.results.map(({ row, level, before, after }) => [
          nice(row.key),
          level,
          percent(before.p),
          percent(after.p),
        ]),
      );
    }
    const capped = upgrades.filter((b) => b.current >= 12);
    if (capped.length) planElement(resultBox, 'small', 'Maxed · ' + capped.map((b) => b.name).join(', '));
  }

  function showCart(parent, items) {
    const rows = [...items].sort((a, b) => b.price * b.quantity - a.price * a.quantity);
    if (!rows.length) return planElement(parent, 'small', 'Uses owned items.');
    planTable(
      parent,
      ['Buy', 'Qty', 'Coins'],
      rows.map((item) => [
        item.name + (item.targetLevel ? ' → Lv. ' + item.targetLevel : '') + (item.estimate ? ' ≈' : ''),
        item.quantity,
        money(item.price ? item.price * item.quantity : Infinity),
      ]),
    );
  }
  function showLoadout(parent, row, winner, client) {
    const { profile, level, chance } = winner || row;
    const title = winner ? winner.name : 'Current loadout';
    planElement(parent, 'strong', title);
    planElement(
      parent,
      'small',
      (winner ? 'Replaces ' : '') +
        row.profile.loadout +
        (chance != null ? ' · ' + percent(chance) + ' at level ' + level : ''),
    );
    if (profile.combat) {
      const bar = profile.player.abilities.filter(Boolean).map((a) => nice(keyName(a.hrid)) + ' ' + a.level);
      if (bar.length) planElement(parent, 'p', bar.join(' → '));
      planElement(
        parent,
        'small',
        winner?.condition
          ? 'Invincible · ' + winner.condition
          : winner?.kit
            ? 'Default triggers'
            : 'Current triggers',
      );
      if (winner?.triggerResult) {
        const { before, after, level } = winner.triggerResult;
        planElement(
          parent,
          'small',
          'Default → custom at level ' + level + ' · ' + percent(before.p) + ' → ' + percent(after.p),
        );
      }
    }
    const gear = planElement(parent, 'ul');
    for (const [slot, item] of Object.entries(profile.equipment)) {
      if (!item || (slot.endsWith('_tool') && slot !== '/equipment_types/' + profile.key + '_tool')) continue;
      const current = row.profile.equipment[slot];
      const name = client.itemDetailMap[item.hrid]?.name || nice(keyName(item.hrid));
      const li = planElement(gear, 'li', name + (item.enhancementLevel ? ' +' + item.enhancementLevel : ''));
      if (item.hrid !== current?.hrid || item.enhancementLevel !== current?.enhancementLevel)
        li.className = 'changed';
    }
    if (!winner) return;
    if (winner.items.length) {
      planElement(
        parent,
        'small',
        Number.isFinite(winner.cost)
          ? 'For this room · ' + money(winner.cost) + ' coins'
          : 'Some prices unavailable',
      );
      showCart(parent, winner.items);
    } else planElement(parent, 'small', 'Uses owned gear and abilities.');
    if (winner.check) {
      const { level, before, after } = winner.check;
      planElement(
        parent,
        'small',
        'Recheck at level ' +
          level +
          ' · ' +
          percent(before.p) +
          ' → ' +
          percent(after.p) +
          ' (' +
          after.n +
          ' trials each)',
      );
    }
  }

  function showRecommendations(job, best) {
    const selected = best ? new Set(best.choices) : null;
    const winners = job.rows.map((row) => recommendedOption(row, selected));
    if (job.rows.length > 1) planElement(resultBox, 'small', 'Select a room to see its recommended loadout.');
    const summary = job.rows.map((row, i) => {
      const level = winners[i]?.level ?? row.level;
      return ['', levelText(row.level), levelText(level), signed(level - row.level)];
    });
    const body = planTable(resultBox, ['Room', 'Now', 'Plan', 'Gain'], summary);
    body.className = 'recommendations';
    [...body.rows].forEach((tr, i) => {
      const row = job.rows[i];
      const button = planElement(tr.cells[0], 'button', nice(row.key));
      button.type = 'button';
      const info = document.createElement('tr');
      tr.after(info);
      info.id = 'recommend-' + row.key;
      info.className = 'loadout';
      const cell = info.insertCell();
      cell.colSpan = 4;
      showLoadout(cell, row, winners[i], job.inventory.client);
      if (winners[i]) tr.cells[3].className = 'changed';
      button.setAttribute('aria-controls', info.id);
      const expand = (open) => {
        info.hidden = !open;
        button.setAttribute('aria-expanded', String(open));
      };
      tr.onclick = () => expand(info.hidden);
      expand(job.rows.length === 1);
    });
  }
  function showForecast(job, plan) {
    const { before, after } = plan;
    const { rule } = job;
    const metric = (field, digits) =>
      [before, after].map((r) => (r[field] / r.count).toFixed(digits)).join(' → ');
    const chance = (r, f) => percent((r.exits[f] ?? 0) / r.count);
    const remaining = (r, f) => {
      const arrivals = f === 1 ? r.count : r.exits[f - 1];
      return arrivals ? (r.shrouds[f] / arrivals).toFixed(1) : '—';
    };
    const heading =
      rule.objective === 'target'
        ? 'F' + rule.floor + ' exit · ' + chance(before, rule.floor) + ' → ' + chance(after, rule.floor)
        : 'Avg. exit tokens · ' + metric('tokens', 1);
    planElement(resultBox, 'p', heading).className = 'changed';
    if (rule.objective === 'target')
      planElement(resultBox, 'small', 'Avg. exit tokens · ' + metric('tokens', 1));
    planElement(resultBox, 'small', 'Modeled exits per run · ' + metric('depth', 2));
    const detail = planDetails(resultBox, 'Exit odds and supplies · ' + money(after.count) + ' runs');
    planElement(
      detail,
      'small',
      rule.tries +
        ' attempts · ' +
        rule.torches +
        ' ' +
        nice(rule.torchTier) +
        ' torches · ' +
        rule.shrouds +
        ' ' +
        nice(rule.shroudTier) +
        ' shrouds · ' +
        rule.beacons +
        ' ' +
        nice(rule.beaconTier) +
        ' beacons',
    );
    planElement(
      detail,
      'small',
      'Exit odds from Floor 1. Shrouds show the average left on arrival, among runs reaching that floor.',
    );
    const last = Math.max(before.exits.length, after.exits.length) - 1;
    const floors = Array.from({ length: last }, (_, i) => i + 1);
    if (rule.objective === 'target' && rule.floor > last) floors.push(rule.floor);
    planTable(
      detail,
      ['Exit', 'Now', 'Plan', 'Shrouds'],
      floors.map((floor) => [
        'F' + floor,
        chance(before, floor),
        chance(after, floor),
        remaining(before, floor) + ' → ' + remaining(after, floor),
      ]),
    );
    planElement(detail, 'small', 'Estimates use fresh maps. Small differences can be sampling noise.');
  }

  function showTriggerChecks(job) {
    if (!job.triggerChecks.length) {
      if (job.rows.some((r) => r.profile.combat))
        planElement(
          resultBox,
          'small',
          'No eligible Invincible trigger comparison at these prices and ability levels.',
        );
      return;
    }
    const details = planDetails(resultBox, 'Invincible trigger tests · ' + job.triggerChecks.length);
    planElement(
      details,
      'small',
      'Default → custom with identical gear and bar. Each condition shows the highest level screened. Only verified changes appear in the recommended loadout.',
    );
    const sorted = job.triggerChecks
      .slice()
      .sort((a, b) => Number(b.condition.includes(' AND ')) - Number(a.condition.includes(' AND ')));
    const examples = new Map();
    for (const t of sorted) {
      const key = t.key + t.condition;
      const old = examples.get(key);
      if (!old || t.level > old.level || (t.level === old.level && t.after > old.after)) examples.set(key, t);
    }
    for (const t of examples.values()) {
      const entry = planDetails(details, nice(t.key) + ' ' + t.level + ' · ' + t.condition);
      planElement(
        entry,
        'small',
        t.bar + '\n' + percent(t.before) + ' → ' + percent(t.after) + ' · ' + t.trials + ' trials each',
      );
    }
  }

  function showGear(job, plan) {
    const best = plan.best;
    if (job.budget != null) {
      planElement(
        resultBox,
        'strong',
        best.choices.length
          ? 'Tested plan · ' + money(best.cost) + ' coins'
          : job.unpriced
            ? 'No confirmed upgrade within budget. Check missing prices or clear Budget.'
            : 'No confirmed upgrade within budget.',
      );
      planElement(resultBox, 'small', money(job.budget - best.cost) + ' coins left in budget');
      if (best.cart.size) {
        const shopping = planDetails(resultBox, 'Shopping list · ' + counted(best.cart.size, 'item'));
        showCart(shopping, best.cart.values());
        if ([...best.cart.values()].some((i) => i.estimate)) {
          planElement(
            resultBox,
            'p',
            '≈ Includes reference values without an asking price. Check availability.',
          ).className = 'warn';
        }
      }
    } else {
      planElement(resultBox, 'strong', 'Recommended upgrades · no budget');
    }
    showForecast(job, plan);
    showRecommendations(job, best);
    const coverage = planDetails(resultBox, 'Gear tests by room');
    planElement(
      coverage,
      'small',
      'Includes short screening tests. Shared sets show the highest level found in the initial comparison. Final recommendations also check the budget and objective.',
    );
    for (const row of job.rows) {
      const detail = planDetails(coverage, nice(row.key) + ' · ' + row.refines.size + ' refined items');
      if (row.refines.size)
        planElement(
          detail,
          'small',
          [...row.refines]
            .map((hrid) => job.inventory.client.itemDetailMap[hrid].name)
            .sort()
            .join(', '),
        );
      planElement(
        detail,
        'small',
        row.swaps + ' extra gear tests · ' + (row.shared.size + row.projected.size) + ' shared builds',
      );
      if (row.pairs.size)
        planElement(
          detail,
          'small',
          row.pairs.size + ' Anchorbound / Maelstrom body and leg combinations including eligible refines.',
        );
      for (const [name, level] of row.borrowed)
        planElement(detail, 'small', name + ' · ' + (level ? levelText(level) : 'below screening target'));
    }
    showTriggerChecks(job);
    if (job.unpriced)
      planElement(
        resultBox,
        'small',
        counted(job.unpriced, 'option') +
          (job.budget != null ? ' skipped for missing prices.' : ' with incomplete prices.'),
      );
    if (job.over) planElement(resultBox, 'small', counted(job.over, 'option') + ' above the spending limit.');
    if (job.budget != null && job.unpriced && !ui('planEstimates').checked)
      planElement(
        resultBox,
        'small',
        'Missing listings can limit upgrades. Enable market values to include estimates.',
      );
  }

  async function recheckCombatGain(job, row, option) {
    const trials = Math.max(300, job.trials);
    const level = Math.ceil((row.level + option.level) / 2);
    const [before, after] = await Promise.all(
      [row.profile, option.profile].map((profile) => planChance(job, profile, level, trials, 'verify')),
    );
    option.check = { level, before, after };
    if (option.control) {
      const testLevel = option.level;
      const [standard, custom] = await Promise.all(
        [option.control.profile, option.profile].map((profile) =>
          planChance(job, profile, testLevel, trials, 'verify'),
        ),
      );
      option.triggerResult = { level: testLevel, before: standard, after: custom };
      if (
        custom.p < job.target ||
        custom.p - standard.p <= 1.96 * Math.sqrt(variance(standard) + variance(custom))
      ) {
        option.uncertain = true;
        return;
      }
    }
    option.uncertain =
      before.p >= job.target ||
      after.p < job.target ||
      after.p - before.p <= 1.96 * Math.sqrt(variance(before) + variance(after));
  }

  // Bracket the cutoff for ranking only. A selected combat loadout must go
  // through the full level search before its odds are shown or used in forecasts.
  async function screenCombat(job, row, profile) {
    const target = job.target;
    const trials = Math.min(job.trials, 48);
    const entry = row.level + 1;
    let odds = await planChance(job, profile, entry, trials);
    if (odds.p < target) {
      if (odds.p + 2.58 * Math.sqrt(variance(odds)) + 4 / odds.n < target) return null;
      odds = await planChance(job, profile, entry, Math.min(job.trials, 100));
      if (odds.p < target) return null;
    }
    const points = new Map([[entry, odds.p]]);
    if (entry > 20) points.set(20, Math.max(odds.p, row.curve[20]));
    let low = entry,
      high = Infinity;
    for (let i = 0; i < 4 && low < high; i++) {
      const next =
        i === 0
          ? low + (odds.p > 0.85 ? 50 : odds.p > 0.55 ? 24 : 8)
          : high === Infinity
            ? low + Math.max(16, low - entry)
            : Math.ceil((low + high) / 2);
      const test = await planChance(job, profile, next, trials);
      points.set(next, test.p);
      if (test.p >= target) low = next;
      else high = next - 1;
      if (high - low <= 3) break;
    }
    const curve = chanceCurve(low, points, target);
    curve.id = ++job.curveId;
    return { level: low, p: points.get(low), curve };
  }

  async function evaluateGear(job, row, option) {
    const combat = row.profile.combat;
    const cutoff = combat
      ? await screenCombat(job, row, option.profile)
      : await planCutoff(job, option.profile, job.trials, row.level + 1);
    if (!cutoff) return;
    option.level = cutoff.level;
    option.chance = cutoff.p;
    option.curve = cutoff.curve;
    option.provisional = combat;
    if (option.level > row.level) row.options.push(option);
  }

  async function verifyRecommendations(job) {
    // A failed recheck releases its share of the budget to other rooms.
    while (true) {
      job.controller.signal.throwIfAborted();
      for (const row of job.rows) row.options.sort((a, b) => b.level - a.level || a.cost - b.cost);
      const plan = choosePurchases(job.rows, job.budget, job.rule, job.incumbent);
      await rankCarts(job, plan);
      const chosen = new Set(plan.best.choices);
      let changed = false;
      await plannerBatch(job, job.rows, async (row) => {
        if (!row.profile.combat) return;
        const winner = recommendedOption(row, chosen);
        if (!winner || winner.check) return;
        if (!job.screened.has(winner.profile.equipment)) {
          await compareAbilities(job, row, winner);
          changed = true;
          return;
        }
        put('planProgress', 'Verifying · ' + nice(row.key));
        if (winner.provisional || job.trials > 100) {
          const result = await planCutoff(job, winner.profile, job.trials);
          changed = true;
          winner.provisional = false;
          winner.level = result.level;
          winner.chance = result.p;
          winner.curve = result.curve;
          if (winner.level <= row.level) return;
        }
        await recheckCombatGain(job, row, winner);
        if (winner.uncertain) changed = true;
      });
      if (!changed) return plan;
    }
  }

  async function compareGear(job) {
    job.inventory.catalog = equipmentCatalog(job.inventory, job.budget);
    job.inventory.byRole = new Map();
    const tasks = [];
    for (const row of job.rows) {
      row.original = gearIdentity(row.profile);
      row.refines = new Set();
      row.shared = new Set();
      row.projected = new Set();
      row.borrowed = new Map();
      row.pairs = new Set();
      row.swaps = 0;
      for (const option of gearCandidates(row.profile, job.inventory, job.rows.length === 1, job.budget)) {
        if (!Number.isFinite(option.cost)) {
          job.unpriced++;
          if (job.budget != null) continue;
        } else if (job.budget != null && option.cost > job.budget) {
          job.over++;
          continue;
        }
        if (
          row.profile.combat &&
          ['stab', 'slash', 'smash'].includes(weaponStyle(option.profile.equipment, job.inventory.client)) &&
          (!row.melee || option.cost < row.melee.cost)
        )
          row.melee = option;
        tasks.push({ row, option });
      }
    }
    await baseline(job);
    await plannerBatch(
      job,
      job.rows.filter((r) => r.profile.combat),
      (row) => compareAbilities(job, row, row),
      [12, 25, 'Ability combinations'],
    );
    await plannerBatch(
      job,
      tasks,
      async ({ row, option }) => {
        await evaluateGear(job, row, option);
        recordGearTest(job, row, option);
      },
      [25, 49, 'Equipment'],
    );
    plannerProgress(job, 49, 'Sharing equipment and books');
    await seedSharedItems(job);
    plannerProgress(job, 57, 'Ranking inventories');
    let plan = await expandPlan(job, await verifyRecommendations(job));
    plannerProgress(job, 93, 'Checking shared ability levels');
    while (!(await reconcileBooks(job, plan.best))) {
      job.incumbent = null;
      plan = await verifyRecommendations(job);
    }
    verifyCart(job, plan.best);
    plannerProgress(job, 96, 'Checking the plan on fresh maps');
    plan.before = await simulateRuns(job, [], 1024, true);
    plan.after = await simulateRuns(job, plan.best.choices, 1024, true);
    job.controller.signal.throwIfAborted();
    showGear(job, plan);
  }

  async function runPlanner() {
    if (plannerJob?.running) return clearPlanner('Stopped.');
    const sim = connectToolasha();
    if (sim.error) return clearPlanner(sim.error);
    updatePlanner(sim);
    for (const input of ui('planner').querySelectorAll('input')) {
      if (input.closest('[hidden]') || input.validity.valid) continue;
      const settings = input.closest('details');
      if (settings) settings.open = true;
      input.reportValidity();
      return;
    }
    clearPlanner();
    const gear = ui('planMode').value === 'gear';
    const limited = gear && ui('planBudget').value !== '';
    const budget = limited ? Math.round(Number(ui('planBudget').value) * 1e6) : null;
    const job = {
      sim,
      gear,
      budget,
      target: Number(ui('planTarget').value) / 100,
      character: sim.data.characterData.character?.id,
      controller: new AbortController(),
      running: true,
      trials: sim.trials,
      rule: runSettings(sim),
      ...plannerRuntime(),
      runs: new Map(),
      curveId: 0,
      triggerChecks: [],
      unpriced: 0,
      over: 0,
      gearTests: 0,
      screened: new WeakSet(),
      barTests: 0,
      refinedTests: 0,
      engines: new Set(),
      talismans: 0,
    };
    plannerJob = job;
    put('planStart', 'Stop');
    try {
      job.inventory = plannerInventory(sim, ui('planEstimates').checked);
      const scope = gear && job.rule.objective !== 'focus' ? 'all' : ui('planScope').value;
      job.rows = plannerProfiles(sim, scope);
      job.field = job.rows;
      if (gear && scope !== 'all') {
        const selected = new Map(job.rows.map((row) => [row.key, row]));
        job.field = plannerProfiles(sim, 'all').map((row) => selected.get(row.key) || row);
      }
      if (gear) await compareGear(job);
      else await compareBoosts(job);
      if (job !== plannerJob) return;
      const latest = connectToolasha();
      if (latest.error || job.field.some((r) => roomProfile(latest, r.key).signature !== r.profile.signature))
        return clearPlanner('Loadout or bonuses changed. Run again.');
      inputSummary(job);
      job.running = false;
      job.cache.clear();
      job.runs.clear();
      ui('planTiming').hidden = true;
      put('planStart', 'Run again');
      put(
        'planProgress',
        percent(job.target) +
          ' target · ' +
          (job.rows.some((r) => r.profile.combat)
            ? job.trials + (job.gear ? ' trials on finalists · ' : ' trials per combat test · ')
            : '') +
          'Snapshot ' +
          new Date().toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit', hour12: false }),
      );
    } catch (error) {
      job.controller.abort();
      if (job === plannerJob) clearPlanner(error.message || 'Comparison failed. Check Toolasha.');
    }
  }
  ui('planStart').onclick = runPlanner;

  const labelClass = 'mwi-exit-guide-odds';
  const mapStyle = document.createElement('style');
  mapStyle.textContent = `
  ${gridSelector} [data-pathfinder-outline="path"] {
    outline:2px solid #98a7e9; outline-offset:-2px;
  }
  :is(${gridSelector}, [class*="LabyrinthPanel_suppliesGrid"]) [data-pathfinder-outline="beacon"] {
    outline:3px solid #69e2ff; outline-offset:-2px;
  }
  :is(${gridSelector}, [class*="LabyrinthPanel_suppliesGrid"]) [data-pathfinder-outline="shroud"] {
    outline:3px solid #fbb54b; outline-offset:-2px;
  }
  [class*="LabyrinthPanel_suppliesGrid"] [data-pathfinder-outline] {
    outline-width:2px; outline-offset:0; border-radius:4px;
  }
  :where(${gridSelector} [data-room-x][data-room-y], ${gridSelector} [class*="LabyrinthPanel_roomCell"]):where(:has(> .mwi-exit-guide-odds)) {
    position:relative;
  }
  .mwi-exit-guide-odds {
    position:absolute; z-index:10; bottom:1px; left:50%; transform:translateX(-50%);
    box-sizing:border-box; width:max-content; max-width:calc(100% - 2px);
    padding:0 4px; border-radius:3px; background:#38445d; color:#fff;
    text-align:center; font:700 10px/12px system-ui,sans-serif; font-variant-numeric:tabular-nums;
    white-space:nowrap; pointer-events:none; user-select:none;
  }
  .mwi-exit-guide-odds[data-tone="high"] {background:#076952}
  .mwi-exit-guide-odds[data-tone="medium"] {background:#835106}
  .mwi-exit-guide-odds[data-tone="low"] {background:#9d3349}
  ${gridSelector} :has(> .mwi-exit-guide-odds) > :is(.mwi-labyrinth-grid-clear, .mwi-lab-clear-rate-badge) {
    display:none !important;
  }
`;

  function tilePercent(p) {
    if (p == null) return '…';
    if (p > 0 && p < 0.01) return '<1%';
    return Math.floor(p * 100 + 1e-8) + '%';
  }

  function labelTone(p) {
    if (p == null) return 'pending';
    if (p < 0.3) return 'low';
    return p < 0.7 ? 'medium' : 'high';
  }

  let outlinedRooms = new Map();
  function updateRoomOutlines() {
    const next = new Map();
    if (lastView && !lastView.route.hold) {
      const { nodes, controls, route: r } = lastView;
      if (ui('pathOutline').checked) {
        for (const i of r.path) next.set(nodes[i], 'path');
      }
      if (ui('targetOutline').checked) {
        const shroud = r.costs[r.first].shroud;
        if (shroud) next.set(nodes[r.first], 'shroud');
        if (r.scout) next.set(nodes[r.scout.center], 'beacon');
        const supply = r.scout ? 'beacon' : shroud ? 'shroud' : null;
        if (supply && controls[supply]) next.set(controls[supply], supply);
      }
    }
    for (const node of outlinedRooms.keys()) {
      if (!next.has(node)) delete node.dataset.pathfinderOutline;
    }
    for (const [node, kind] of next) {
      if (node.dataset.pathfinderOutline !== kind) node.dataset.pathfinderOutline = kind;
    }
    outlinedRooms = next;
  }

  function clearMap() {
    if (!lastView) return;
    lastView = null;
    updateRoomOutlines();
    clearRoomLabels();
    mapStyle.remove();
  }

  const roomLabels = new Map();
  function clearRoomLabels() {
    for (const label of roomLabels.values()) label.remove();
    roomLabels.clear();
  }

  function updateRoomLabels(nodes, cells) {
    const active = new Set();
    cells.forEach((cell, i) => {
      if (cell.kind !== 'room') return;
      const node = nodes[i];
      active.add(node);
      let label = roomLabels.get(node);
      if (!label) {
        label = document.createElement('span');
        label.className = labelClass;
        roomLabels.set(node, label);
      }
      const text = cell.p == null && !cell.pending ? '—' : tilePercent(cell.p);
      const tone = labelTone(cell.p);
      const description = nice(cell.key) + ' ' + cell.level + ' · ' + cell.source + ' · ' + percent(cell.p);
      if (label.textContent !== text) label.textContent = text;
      if (label.dataset.tone !== tone) label.dataset.tone = tone;
      if (label.title !== description) label.title = description;
      // A React redraw may replace the children even when the odds haven't changed.
      if (label.parentElement !== node) node.append(label);
    });
    for (const [node, label] of roomLabels) {
      if (active.has(node)) continue;
      label.remove();
      roomLabels.delete(node);
    }
  }

  const runLog = (() => {
    const storageKey = 'pathfinder.run.v1';
    const items = ['torch', 'shroud', 'beacon'];
    const cap = 2500;
    let log,
      owner,
      started,
      hook,
      timer,
      pending,
      warning = '',
      url;
    const active = () => log?.status === 'recording';
    const core = () => window.Toolasha?.Core;
    const character = () => core()?.dataManager?.characterData;
    const count = (n) => (Number.isSafeInteger(n) && n >= 0 ? n : null);
    const elapsed = () => Math.max(0, Math.round((Date.now() - started) / 1000));
    const roomKey = (s) => (plans.keys.includes(s) ? s : undefined);
    const tier = (s) =>
      typeof s === 'string' ? s.match(/(?:^|\/)(basic|advanced|expert)(?:_|$)/)?.[1] : undefined;
    const storage = () => {
      return window.sessionStorage;
    };

    function flush() {
      clearTimeout(timer);
      timer = null;
      try {
        if (!log) storage().removeItem(storageKey);
        else storage().setItem(storageKey, JSON.stringify({ owner, started, log }));
      } catch {
        warning = 'Tab storage unavailable. Export before reloading.';
        render();
      }
    }
    function schedule() {
      if (!timer) timer = setTimeout(flush, 600);
    }
    function boostLevels() {
      const info = character()?.characterInfo || {};
      const levels = {};
      const keys = labBoosts
        .map((b) => b.key)
        .concat(['Torch', 'Shroud', 'Beacon', 'Automation'].map((k) => 'labyrinth' + k + 'Level'));
      for (const k of keys) if (count(info[k]) != null) levels[k] = info[k];
      return levels;
    }
    function settings() {
      const data = character();
      const levels = boostLevels();
      const lab = window.Toolasha?.Combat?.labyrinthClearRate;
      const skip = {};
      const assigned = [];
      for (const key of plans.keys) {
        const combat = plans.monsters.includes(key);
        const hrid = (combat ? '/monsters/' : '/skills/') + key;
        if (!data?.characterSetting) break;
        try {
          const value = combat ? lab?.getCombatSkipThreshold?.(hrid) : lab?.getSkipThreshold?.(hrid);
          if (Number.isSafeInteger(value)) skip[key] = value;
          if (combat ? lab?.getLabyrinthLoadoutId?.(hrid) : lab?.getSkillingLoadoutId?.(hrid))
            assigned.push(key);
        } catch {
          continue;
        }
      }
      const sim = connectToolasha();
      const crates = (sim.crates || []).filter(
        (k) => typeof k === 'string' && /^\/items\/(basic|advanced|expert)_(tea|coffee|food)_crate$/.test(k),
      );
      return { levels, skip, assigned, crates };
    }
    function skips(cutoffs) {
      if (!active()) return;
      log.skipSimulation = { ...cutoffs, seconds: elapsed() };
      schedule();
    }
    function render() {
      const floors = log?.floors || [],
        floor = floors.at(-1);
      ui('recordDot').hidden = !active();
      put(
        'logStatus',
        !log
          ? 'Run log · Off'
          : active()
            ? floor
              ? 'Recording · Floor ' + floor.floor
              : 'Recording · Waiting for entry'
            : 'Run log · ' + log.status,
      );
      put(
        'logHint',
        warning ||
          (active()
            ? hook
              ? 'Listening for Labyrinth updates in this game tab.'
              : 'Map only. Keep the Labyrinth grid visible.'
            : 'One run in this tab. Export before closing. No uploads.'),
      );
      put('logToggle', active() ? 'Stop log' : log ? 'New log' : 'Start log');
      ui('logExport').hidden = !floor;
      ui('logClear').hidden = !log || active();
      ui('logTable').hidden = !floor;
      const body = ui('logFloors');
      body.replaceChildren();
      if (!floor) {
        put('logStats', '');
        return;
      }
      let total = 0;
      const repeats = new Map();
      for (const f of floors) {
        let entries = 0;
        for (const r of Object.values(f.rooms)) {
          const n = (r.entries || 0) - (r.initial || 0);
          entries += n;
          if (n > 1 && r.key) repeats.set(r.key, (repeats.get(r.key) || 0) + n - 1);
        }
        total += entries;
        const row = body.insertRow();
        for (const v of [f.floor, entries, ...items.map((k) => f.stock[k])])
          row.insertCell().textContent = v ?? '—';
      }
      const top = [...repeats]
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .map(([key, n]) => nice(key) + ' ×' + n);
      put(
        'logStats',
        total + ' observed entries' + (top.length ? ' · Retries by room · ' + top.join(', ') : ''),
      );
    }
    function detach() {
      hook?.off('labyrinth_updated', onUpdate);
      hook = null;
      clearTimeout(pending);
    }
    function stop(reason) {
      detach();
      if (reason !== 'Character changed') log.latestSettings = settings();
      log.status = reason;
      log.durationSeconds = elapsed();
      flush();
      render();
    }
    function add(f, detail) {
      if (!active()) return;
      log.events.push({ seconds: elapsed(), floor: f.floor, ...detail });
      if (log.events.length >= cap) {
        stop('Limit reached · export now');
        return;
      }
      render();
      schedule();
    }

    function floorFor(n) {
      if (!active() || !Number.isInteger(n) || n < 1 || n > 1000) return;
      const current = character()?.character?.id;
      if (current != null) {
        if (owner != null && owner !== current) {
          stop('Character changed');
          return;
        }
        owner = current;
      }
      let f = log.floors.at(-1);
      if (f?.floor === n) return f;
      if (f && f.floor > n) return;
      if (log.floors.length >= 100) {
        stop('Floor limit reached');
        return;
      }
      f = {
        floor: n,
        firstSeen: elapsed(),
        stock: {},
        rooms: {},
        receivedCounts: !!f || log.waitingForEntry,
      };
      if (!log.floors.length) log.entrySettings = settings();
      log.floors.push(f);
      return f;
    }

    function record(f, via, stock, rooms, route) {
      if (!f) return;
      const changes = [];
      const supplies = {};
      const event = { via };
      const previous = log.observedLevels ?? log.entrySettings?.levels ?? {};
      for (const [key, value] of Object.entries(boostLevels())) {
        if (previous[key] !== value) (event.levels ??= {})[key] = value;
      }
      if (event.levels) log.observedLevels = { ...previous, ...event.levels };
      for (const item of items) {
        const val = stock[item];
        if (val?.tier) log.tiers[item] = val.tier;
        const amount = count(val?.count);
        if (amount == null || amount === f.stock[item]) continue;
        if (f.stock[item] == null) (f.firstStock ??= {})[item] = amount;
        supplies[item] = f.stock[item] = amount;
      }
      for (const [at, info] of rooms) {
        const prev = f.rooms[at] || {};
        const next = { ...prev };
        for (const [key, value] of Object.entries(info)) if (value != null) next[key] = value;
        // Cleared challenges can arrive with recommendedLevel reset to zero.
        if (!next.level && prev.level) next.level = prev.level;
        if (next.entries != null) {
          next.entries = Math.max(prev.entries || 0, next.entries);
          next.initial = prev.initial ?? (f.receivedCounts ? 0 : next.entries);
        }
        if (prev.cleared) next.cleared = true;
        if (JSON.stringify(prev) === JSON.stringify(next)) continue;
        f.rooms[at] = next;
        changes.push({ at, ...next });
        if (next.cleared && next.kind === 'exit' && !f.exit) {
          f.exit = { seconds: elapsed(), stock: { ...f.stock } };
        }
      }
      if (via === 'update' || via === 'map') f.receivedCounts = true;
      if (via === 'update' && supplies.shroud != null && f.lastShrouds > supplies.shroud) {
        const cleared = changes.filter((c) => c.cleared && c.key);
        if (cleared.length === 1) event.possibleShroud = cleared[0].at;
      }
      if (supplies.shroud != null) f.lastShrouds = supplies.shroud;
      if (Object.keys(supplies).length) event.stock = supplies;
      if (changes.length) event.rooms = changes;
      if (route && JSON.stringify(route) !== JSON.stringify(f.lastAdvice)) {
        event.advice = route;
        f.lastAdvice = route;
      }
      if (Object.keys(event).length > 1 || !f.observed) {
        f.observed = true;
        add(f, event);
      }
    }

    function observe(run) {
      if (!active() || !run) return;
      if (run.isActive === false && !log.floors.length) return;
      const floor = run.currentFloor;
      if (!Number.isInteger(floor) || floor < 1) {
        if (run.isActive === false) stop('Run ended');
        return;
      }
      const n = Math.min(floor + 3, 8);
      const stamp = run.startedAt ?? run.startTime;
      const at = typeof stamp === 'number' ? stamp : Date.parse(stamp);
      if (Number.isFinite(at) && at > 0) {
        if (log.runStart && at !== log.runStart) {
          stop('Run changed');
          return;
        }
        log.runStart = at;
      }
      if (floor === 1 && log.floors.at(-1)?.floor > 1) {
        stop('Run changed');
        return;
      }
      const f = floorFor(floor);
      if (!f) return;
      const stock = {};
      for (const k of items) stock[k] = { count: run[k + 'Count'], tier: tier(run[k + 'ItemHrid']) };
      const rooms = [];
      for (let i = 1; i < n * n; i++) {
        const r = run.roomData?.[Math.floor(i / n)]?.[i % n];
        if (!r || (!r.isCleared && !count(r.entryCount))) continue;
        const kind = r.roomType?.split('/').pop();
        const info = { cleared: r.isCleared === true };
        if (kind === 'treasure' || i === n * n - 1) info.kind = kind === 'treasure' ? 'chest' : 'exit';
        else {
          info.key = roomKey(keyName(r.monsterHrid || r.skillHrid));
          info.level = count(r.recommendedLevel);
          info.entries = count(r.entryCount);
        }
        rooms.push([coord(i, n), info]);
      }
      // Inactive updates reset supplies even when the player left with torches.
      record(f, 'update', run.isActive === false ? {} : stock, rooms);
      if (active() && run.isActive === false) stop('Run ended');
    }
    function onUpdate(data) {
      try {
        observe(data?.labyrinth);
      } catch {
        warning = 'An update was incomplete. Check the log before exporting.';
        render();
      }
    }
    function attach() {
      if (!active() || hook) return;
      const listener = core()?.webSocketHook;
      if (listener?.on && listener?.off) {
        hook = listener;
        hook.on('labyrinth_updated', onUpdate);
      } else pending = setTimeout(attach, 3000);
      render();
    }
    function map(board, r) {
      if (!active()) return;
      const f = floorFor(board.floor);
      if (!f) return;
      const rooms = [];
      let counts;
      try {
        counts = window.Toolasha?.Combat?.labyrinthClearRate?.getRoomDataGrid?.();
      } catch {
        // Visible map observations still work without a Toolasha grid.
      }
      const at = (i) => coord(i, board.n);
      for (const [i, c] of board.cells.entries()) {
        if (!i || c.kind === 'fog') continue;
        const info = c.kind === 'done' ? { cleared: true } : { kind: c.kind };
        if (c.kind === 'room') {
          info.key = roomKey(c.key);
          info.level = count(c.level);
          const raw = counts?.[Math.floor(i / board.n)]?.[i % board.n];
          if (
            raw &&
            raw.recommendedLevel === c.level &&
            keyName(raw.monsterHrid || raw.skillHrid) === info.key
          ) {
            info.entries = count(raw.entryCount);
          }
          info.skipWarning = !!c.warning;
          if (Number.isFinite(c.p)) {
            info.p = c.p;
            info.source = native.mode;
            if (native.mode === 'sim')
              info.engine =
                c.source === 'Metz kernel'
                  ? 'Metz'
                  : c.source === 'Toolasha · skilling'
                    ? 'skilling'
                    : 'other';
            info.trials = count(c.n);
            info.wins = count(c.wins);
          }
        }
        rooms.push([at(i), info]);
      }
      const action = r.hold ? 'hold' : r.scout ? 'beacon' : r.costs?.[r.first]?.shroud ? 'shroud' : 'enter';
      const advice = {
        action,
        target: action === 'hold' ? null : at(r.scout?.center ?? r.first),
        path: r.path.map(at),
        minimum: native.min,
        effectiveMin: r.min,
        tries: native.limit,
        collect: native.collect,
        knownShrouds: r.shrouds,
        unknown: r.unknown,
        remainingTreasure: board.treasure.known ? board.treasure.visible + board.treasure.hidden : undefined,
        avoided: exhausted.size ? [...exhausted].map(at) : undefined,
        hold: r.hold || undefined,
      };
      if (r.scout) {
        advice.beacon = {
          tiles: r.scout.covered.map(at),
          hiddenAfter: r.scout.left,
          paths: r.scout.paths,
          length: r.scout.length,
          fallback: at(r.first),
        };
      }
      record(f, 'map', board.stock, rooms, advice);
    }

    function inferCenter(n, tier, visible, revealed) {
      if (!tier) return;
      let match;
      for (const at of revealed) {
        const i = (Number(at.slice(1)) - 1) * n + at.charCodeAt(0) - 65;
        const area = beaconArea(n, i, tier)
          .map((j) => coord(j, n))
          .filter((tile) => !visible.has(tile));
        if (area.length !== revealed.length || !area.every((tile) => revealed.includes(tile))) continue;
        if (match) return;
        match = at;
      }
      return match;
    }
    // Derive use from stock changes, never from the suggested target. A clear
    // between observations can also reveal neighbors, so skip those matches.
    function beaconUses(events, tier) {
      const uses = [];
      let floor, n, visible, cleared, stock, pendingUse, advice, hasMap;
      for (const event of events) {
        if (event.floor !== floor) {
          floor = event.floor;
          n = Math.min(floor + 3, 8);
          visible = new Set(['A1', coord(n * n - 1, n)]);
          cleared = new Set();
          stock = pendingUse = advice = undefined;
          hasMap = false;
        }
        const amount = event.stock?.beacon;
        if (amount != null && stock != null && amount < stock) {
          const use = { floor, seconds: event.seconds, spent: stock - amount };
          if (advice?.action === 'beacon') use.suggested = advice.target;
          uses.push(use);
          pendingUse = !pendingUse && hasMap && use.spent === 1 ? use : null;
        }
        if (amount != null) stock = amount;
        const newlyVisible = [];
        for (const room of event.rooms || []) {
          if (room.cleared && !cleared.has(room.at)) {
            cleared.add(room.at);
            pendingUse = null;
          }
          if (!visible.has(room.at)) newlyVisible.push(room.at);
        }
        if (event.via === 'map') {
          hasMap = true;
          if (pendingUse && newlyVisible.length) {
            pendingUse.newTiles = newlyVisible;
            pendingUse.inferredCenter = inferCenter(n, tier, visible, newlyVisible);
            pendingUse = null;
          }
        }
        for (const at of newlyVisible) visible.add(at);
        if (event.advice) advice = event.advice;
      }
      return uses;
    }
    function clear() {
      detach();
      log = owner = started = null;
      warning = '';
      if (url) URL.revokeObjectURL(url);
      ui('logExport').removeAttribute('href');
      flush();
      render();
    }
    ui('logToggle').onclick = () => {
      if (active()) return stop('Stopped');
      if (
        log?.floors.length &&
        !window.confirm('Replace this run log? Export it first if you want to keep it.')
      )
        return;
      clear();
      started = Date.now();
      owner = character()?.character?.id;
      log = {
        format: 1,
        version: guideVersion,
        status: 'recording',
        tiers: {},
        floors: [],
        events: [],
        waitingForEntry: !visible(gridSelector) && !character()?.labyrinth?.isActive,
      };
      log.settings = settings();
      if (analysis && !analysis.running) skips(analysis.cutoffs);
      attach();
      refresh(true);
      flush();
    };
    ui('logClear').onclick = () => {
      if (!log.floors.length || window.confirm('Delete this tab’s run log?')) clear();
    };
    ui('logExport').onclick = () => {
      if (url) URL.revokeObjectURL(url);
      const { runStart, observedLevels, ...data } = log;
      const report = {
        ...data,
        beaconUses: beaconUses(log.events, log.tiers.beacon),
        durationSeconds: log.durationSeconds ?? elapsed(),
        latestSettings: log.latestSettings ?? settings(),
      };
      url = URL.createObjectURL(new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' }));
      ui('logExport').href = url;
    };
    try {
      const saved = JSON.parse(storage().getItem(storageKey));
      if (saved?.log?.format === 1 && Array.isArray(saved.log.floors) && Array.isArray(saved.log.events)) {
        ({ owner, started, log } = saved);
        if (active()) attach();
      }
    } catch {
      warning = 'Tab storage unavailable. Export before reloading.';
    }
    window.addEventListener('pagehide', () => {
      if (active()) flush();
    });
    render();
    return { map, skips };
  })();

  skipOrder.forEach((k) => {
    const i = plans.keys.indexOf(k);
    const tr = ui('limits').insertRow();
    tr.dataset.room = k;
    for (const text of [nice(k), plans.cuts[0][i], plans.cuts[1][i]]) tr.insertCell().textContent = text;
  });
  function range(c) {
    if (!c.n) return '';
    const z = 1.96,
      q = (z * z) / c.n,
      mid = (c.p + q / 2) / (1 + q);
    const half = (z * Math.sqrt((c.p * (1 - c.p) + q / 4) / c.n)) / (1 + q);
    return (
      '\n' +
      c.wins +
      '/' +
      c.n +
      ' wins\n95% CI · ' +
      percent(Math.max(0, mid - half)) +
      '–' +
      percent(Math.min(1, mid + half))
    );
  }
  function detail(board, i) {
    const c = board.cells[i];
    if (!c) return 'Select a preview tile.';
    let text = coord(i, board.n) + ' · ';
    const floor = board.floor;
    if (c.kind === 'chest') {
      const tokens = Math.min(10, floor);
      return (
        text +
        'Treasure · 1 entry\n' +
        tokens +
        (tokens === 1 ? ' token' : ' tokens') +
        ' · ' +
        Math.min(50, floor * 5) +
        '% chance of each box type'
      );
    }
    if (c.kind === 'exit') {
      const bonus = floor >= 6 ? (5 * (floor - 5) * (floor - 4)) / 2 : 0;
      const rewards = [5 * floor + bonus + ' tokens'];
      if (floor >= 4) rewards.push('both box types');
      if (floor >= 6) rewards.push('refinement chest');
      if (floor >= 8) rewards.push((floor - 7) * 2 + '% purity rune');
      return text + 'Exit · 1 entry\n' + rewards.join(' · ');
    }
    if (c.kind !== 'room') return text + (c.kind === 'fog' ? 'Hidden' : 'Cleared');
    text += nice(c.key) + ' ' + (c.level || '') + (c.warning ? ' · Game skip warning' : '');
    text += '\n' + c.source + '\n' + percent(c.p);
    if (c.p != null) {
      text += ' per try · ' + percent(1 - (1 - c.p) ** native.limit) + ' in ' + native.limit;
      text += range(c);
      if (Number.isFinite(c.seconds)) {
        const seconds = Math.round(c.seconds);
        const duration =
          seconds >= 60 ? Math.floor(seconds / 60) + 'm ' + (seconds % 60) + 's' : seconds + 's';
        text += '\nAvg. with retries · ' + duration;
      }
    }
    if (c.loadout) text += '\n' + c.loadout;
    if (c.rates) text += '\n3.904B plan · ' + percent(c.rates[0]) + ' now / ' + percent(c.rates[1]) + ' max';
    if (native.mode !== 'live' && c.live.p != null)
      text += '\n' + c.live.source + ' badge · ' + percent(c.live.p);
    return text;
  }
  function advice(board, r) {
    const { cells, n } = board;
    if (r.hold) return r.hold;
    const c = cells[r.first],
      at = coord(r.first, n);
    if (c.kind === 'exit') return 'Take the exit · ' + at;
    if (c.kind === 'chest') return 'Take treasure · ' + at + (r.bonus ? ' · +1 room' : ' · on route');
    const chance = r.costs[r.first].shroud;
    if (chance) {
      if (r.scout)
        return (
          'Beacon ' + coord(r.scout.center, n) + ' first · Or shroud ' + at + ' (' + percent(chance) + ')'
        );
      return 'Shroud ' + at + ' · ' + percent(chance) + ' shroud success';
    }
    return 'Try ' + at + ' · ' + percent(c.p) + ' per attempt' + (c.warning ? ' · game skip warning' : '');
  }
  function draw(board, r) {
    const { n, floor, cells, stock } = board;
    const label = (k) => stock[k]?.count ?? '?';
    put('heading', 'Floor ' + floor);
    put(
      'supply',
      label('torch') + ' torches · ' + label('shroud') + ' shrouds · ' + label('beacon') + ' beacons',
    );
    put('status', advice(board, r));
    const scout = !r.hold && cells[r.first]?.kind === 'room' ? beacon(board, r) : '';
    put(
      'scout',
      r.funding < 1
        ? 'Torch preservation · ' + percent(r.funding) + ' to cover the path before retries. ' + scout
        : scout,
    );
    const { visible, hidden, known } = board.treasure;
    put(
      'treasure',
      '◇ Treasure · ' +
        visible +
        ' visible · ' +
        (known ? '' : 'up to ') +
        hidden +
        ' hidden' +
        (hidden && r.reveals && !r.bonus ? ' · ' + r.reveals + ' tiles to reveal' : ''),
    );
    put(
      'path',
      r.path.length
        ? r.path.length +
            ' to exit · ' +
            r.shrouds +
            (r.shrouds === 1 ? ' shroud · ' : ' shrouds · ') +
            r.unknown +
            ' unknown · ' +
            percent(r.min) +
            ' min.'
        : '',
    );
    put(
      'note',
      native.mode === 'sim'
        ? ''
        : native.mode === 'live'
          ? 'Live estimates only. Click preview tiles to inspect. Recalculate stale badges.'
          : 'Hypothetical 3.904B kit · ' +
            (native.mode === 'max' ? 'all Lab upgrades maxed' : 'original Lab upgrades') +
            '. Supply counts are live.',
    );
    if (selected < 0 || selected >= cells.length) selected = r.first ?? 0;
    const map = ui('map');
    ui('preview').classList.toggle('compact', n <= 4);
    map.style.maxWidth = n * 2.25 + 'rem';
    map.style.gridTemplateColumns = 'repeat(' + n + ', minmax(0,1fr))';
    if (map.children.length !== cells.length) {
      map.replaceChildren();
      cells.forEach((_, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.onclick = () => {
          selected = i;
          refresh(true);
        };
        map.append(b);
      });
    }
    cells.forEach((c, i) => {
      const b = map.children[i];
      const kind =
        c.kind === 'room'
          ? exhausted.has(i)
            ? 'skip'
            : c.p == null
              ? 'fog'
              : c.p < r.min
                ? 'skip'
                : c.p < 0.3
                  ? 'risk'
                  : 'pass'
          : c.kind === 'exit'
            ? 'free'
            : c.kind;
      b.dataset.state = kind;
      b.className = (r.path.includes(i) ? 'route ' : '') + (i === r.first && !r.hold ? 'first' : '');
      if (r.scout?.covered.includes(i)) b.classList.add('reveal');
      if (r.scout?.center === i) b.classList.add('beacon');
      b.textContent =
        c.kind === 'room'
          ? exhausted.has(i)
            ? '×'
            : tilePercent(c.p)
          : { done: '✓', fog: '?', chest: '◇', exit: 'Exit' }[c.kind];
      b.setAttribute('aria-pressed', String(i === selected));
      b.title = detail(board, i) + (r.scout?.center === i ? ' · Beacon center' : '');
      b.setAttribute('aria-label', b.title);
    });
    put('focus', detail(board, selected));
    ui('avoid').disabled = cells[selected]?.kind !== 'room';
    put('avoid', exhausted.has(selected) ? 'Restore selected' : 'Avoid selected');
    ui('reset').disabled = !exhausted.size;
  }
  function visible(selector) {
    return [...document.querySelectorAll(selector)].find(
      (el) => el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden',
    );
  }
  const views = [...root.querySelectorAll('nav button')];
  const routeButton = views.find((button) => button.dataset.view === 'run');
  function showView(name) {
    for (const button of views) {
      const current = button.dataset.view === name;
      button.setAttribute('aria-pressed', String(current));
      ui(button.dataset.view).hidden = !current;
    }
    ui('content').scrollTop = 0;
  }
  for (const button of views) button.onclick = () => showView(button.dataset.view);

  let anchor = null;
  let mountedGrid = null;
  let automationPane = null;
  let context = '';
  const paneSelector = '[class*="TabsComponent_tabPanelsContainer"]';
  const automationTabSelector =
    '[class*="LabyrinthPanel_automationTab"]:not([class*="LabyrinthPanel_automationTable"])';
  const controlsSelector = '[class*="LabyrinthPanel_chargeDisplay"]';
  const minSidebar = 288;
  const automationStyle = document.createElement('style');
  automationStyle.textContent = `
  #${id}[data-split] + * [class*="LabyrinthPanel_automationContent"],
  #${id}[data-split] + [class*="LabyrinthPanel_automationContent"] {
    margin-left: calc(${minSidebar}px + 8px + var(--spacing-xs, .25rem)) !important;
  }
`;
  host.append(automationStyle);
  function fitAutomationPanel(dock) {
    if (!anchor.isConnected) return;
    const tab = anchor.parentElement;
    // If both margins together fit the drawer, borrow from the right margin.
    // The game keeps its original width and the rule disappears with the guide.
    const spare = Math.min(host.clientWidth, tab.clientWidth - 16) - anchor.offsetWidth;
    host.toggleAttribute('data-split', spare >= minSidebar + 8 && spare < 2 * (minSidebar + 8));
    const space = Math.floor(anchor.getBoundingClientRect().left - host.getBoundingClientRect().left) - 8;
    // On phones reserve only the toggle row, whether the drawer is open or closed.
    host.toggleAttribute('data-compact', space < ui('fold').offsetWidth);
    dock.style.maxWidth = space >= minSidebar ? space + 'px' : '';
    dock.style.setProperty('--pf-tab-height', Math.min(automationPane.clientHeight, tab.clientHeight) + 'px');
  }
  function fitPanel() {
    if (!host.isConnected) return;
    const dock = ui('dock');
    if (!mountedGrid) {
      fitAutomationPanel(dock);
      return;
    }
    const tab = mountedGrid.closest(tabSelector) || host.parentElement;
    const run = mountedGrid.closest('[class*="LabyrinthPanel_activeRun"]');
    // Use the left margin only if it fits the entire panel. Otherwise the
    // panel takes its own row and the scrollable game map stays below it.
    const gridRect = mountedGrid.getBoundingClientRect();
    const beside = !!run && gridRect.left - host.getBoundingClientRect().left >= dock.offsetWidth + 12;
    dock.classList.toggle('beside', beside);
    const toolbarHeight = run?.querySelector('.mwi-lab-clear-rate-control')?.offsetHeight || 0;
    dock.style.top = beside && toolbarHeight ? toolbarHeight + 12 + 'px' : '';
    if (!run) {
      ui('main').style.maxHeight = '';
      return;
    }
    if (ui('main').hidden) return;
    const bottom = tab.querySelector('[class*="LabyrinthPanel_bottomArea"]');
    const edge = bottom?.getBoundingClientRect().top ?? tab.getBoundingClientRect().bottom;
    const room = edge - ui('fold').getBoundingClientRect().bottom - 8;
    const limit = beside ? room : Math.min(room * 0.58, room - gridRect.height - toolbarHeight - 12);
    ui('main').style.maxHeight = Math.max(144, Math.floor(limit)) + 'px';
  }
  const sizing = new ResizeObserver(() => requestAnimationFrame(fitPanel));
  function stopSizing() {
    sizing.disconnect();
    window.removeEventListener('resize', fitPanel);
  }
  function mount(grid, automation) {
    const next = grid
      ? grid.closest('[class*="LabyrinthPanel_activeRun"]') ||
        grid.closest('[class*="LabyrinthPanel_gridContainer"]') ||
        grid
      : automation.closest('[class*="LabyrinthPanel_automationContent"]') ||
        automation.closest('[class*="LabyrinthPanel_automationSection"]') ||
        automation.closest('table') ||
        automation;
    // The entry controls can be inside the active run or directly above it.
    const controls = grid?.closest(tabSelector)?.querySelector(controlsSelector);
    // A sibling of the tab pane stays still even when Chrome scrolls either list between JS frames.
    const pane = grid
      ? null
      : automation.closest(paneSelector) || automation.closest(automationTabSelector) || next;
    const slot = pane || next;
    if (
      host.isConnected &&
      next === anchor &&
      grid === mountedGrid &&
      pane === automationPane &&
      (controls ? host.previousElementSibling === controls : host.parentElement === slot.parentElement)
    ) {
      fitPanel();
      return;
    }
    stopSizing();
    anchor = next;
    mountedGrid = grid;
    automationPane = pane;
    host.toggleAttribute('data-automation', !grid);
    host.removeAttribute('data-split');
    host.removeAttribute('data-compact');
    ui('dock').classList.remove('beside');
    ui('dock').style.removeProperty('top');
    ui('dock').style.removeProperty('max-width');
    ui('dock').style.removeProperty('--pf-tab-height');
    ui('main').style.removeProperty('max-height');
    if (controls) controls.after(host);
    else slot.before(host);
    sizing.observe(next);
    if (grid) {
      sizing.observe(host.parentElement);
      sizing.observe(grid);
      const container = grid.closest('[class*="LabyrinthPanel_gridContainer"]');
      if (container) sizing.observe(container);
    } else {
      sizing.observe(pane);
      sizing.observe(next.parentElement);
      window.addEventListener('resize', fitPanel);
    }
    fitPanel();
  }
  function expand(open) {
    ui('main').hidden = !open;
    ui('fold').setAttribute('aria-expanded', String(open));
    if (open) fitPanel();
    else ui('fold').focus({ preventScroll: true });
  }
  ui('fold').onclick = () => expand(ui('main').hidden);
  host.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !ui('main').hidden) expand(false);
  });
  let connectionRetry;
  function refresh(force = false) {
    clearTimeout(connectionRetry);
    const grid = visible(gridSelector);
    const automation = !grid && visible(automationSelector);
    if (!lastGrid?.isConnected) lastGrid = null;
    if (!grid && !automation) {
      context = '';
      pauseMapJobs();
      clearMap();
      if (analysis) clearAnalysis();
      if (plannerJob) clearPlanner();
      stopSizing();
      host.remove();
      anchor = mountedGrid = automationPane = null;
      return;
    }
    const sim = connectToolasha();
    if (sim.error && (native.mode === 'sim' || automation))
      connectionRetry = setTimeout(() => refresh(), 1500);
    if (ui('source').value !== native.mode) ui('source').value = native.mode;
    const { nodes, controls, board } = (grid && snapshot(grid, sim.lab)) || {};
    if (analysis && (sim.error || analysisKey(automationInputs(sim)) !== analysis.key))
      clearAnalysis('Inputs changed. Recalculate skips.');
    mount(grid, automation);
    if (automation) matchAutomationOrder(automation);
    routeButton.hidden = !board;
    ui('sourceControl').hidden = !board;
    ui('mapControls').hidden = !board || native.mode !== 'sim' || !!sim.error;
    ui('simControls').hidden = !!sim.error;
    ui('analyze').disabled = !!sim.error;
    updatePlanner(sim);
    const connection =
      sim.error ||
      sim.version + ' · ' + (sim.enabled ? 'Metz enabled' : 'Metz off') + ' · ' + sim.trials + ' trials';
    put('connection', connection);
    put('notice', sim.error || '');
    ui('notice').hidden = !sim.error;
    put(
      'sourceHint',
      !board
        ? 'Combat trials also apply to skip estimates.'
        : native.mode === 'sim'
          ? 'Select a room under Route to see its loadout and engine.'
          : native.mode === 'live'
            ? 'Reads existing room badges. Recalculate them if your gear changes.'
            : 'These estimates use a fixed example build. Select Toolasha sim for your own loadouts.',
    );
    const crates = sim.error
      ? ''
      : sim.crates.map((hrid) => nice(keyName(hrid)).replace(/ Crate$/, '')).join(' · ') || 'No crates';
    put('crates', crates);
    const nextContext = board ? 'run' : automation ? 'automation' : 'simulation';
    if (context !== nextContext) showView(nextContext);
    context = nextContext;
    if (!board) {
      pauseMapJobs();
      clearMap();
      put('heading', automation ? 'Automation' : 'Waiting for map');
      return;
    }
    const mapId = board.floor + '-' + board.n;
    if (mapId !== lastMap) clearJobs();
    if (mapId !== lastMap || grid !== lastGrid) {
      selected = -1;
      exhausted.clear();
      lastMap = mapId;
      lastGrid = grid;
      force = true;
    }
    const simulating = native.mode === 'sim' && !sim.error;
    if (simulating) simulateBoard(board, sim);
    else pauseMapJobs();
    if (!mapStyle.isConnected) document.head.append(mapStyle);
    if (simulating && ui('labels').checked) updateRoomLabels(nodes, board.cells);
    else clearRoomLabels();
    for (const i of exhausted) if (board.cells[i]?.kind !== 'room') exhausted.delete(i);
    const signature = JSON.stringify(board);
    if (force || signature !== lastView?.signature) {
      lastView = { signature, route: route(board) };
      draw(board, lastView.route);
      runLog.map(board, lastView.route);
    }
    // The game can replace tiles without changing the board or the recommendation.
    lastView.nodes = nodes;
    lastView.controls = controls;
    updateRoomOutlines();
  }
  ui('targetOutline').onchange = updateRoomOutlines;
  ui('pathOutline').onchange = updateRoomOutlines;
  ui('source').onchange = (e) => {
    native.mode = e.target.value;
    refresh(true);
  };
  ui('labels').onchange = () => refresh(true);
  ui('goal').onchange = (e) => {
    native.collect = e.target.value === 'collect';
    refresh(true);
  };
  ui('trials').onchange = () => refresh(true);
  ui('recalc').onclick = () => {
    clearJobs();
    refresh(true);
  };
  ui('min').onchange = (e) => {
    native.min = Number(e.target.value);
    refresh(true);
  };
  ui('tries').onchange = (e) => {
    native.limit = Number(e.target.value);
    refresh(true);
  };
  ui('avoid').onclick = () => {
    if (exhausted.has(selected)) exhausted.delete(selected);
    else exhausted.add(selected);
    refresh(true);
  };
  ui('reset').onclick = () => {
    exhausted.clear();
    refresh(true);
  };
  for (const event of ['click', 'pointerdown', 'mousedown', 'keydown', 'keyup', 'change', 'input'])
    host.addEventListener(event, (e) => e.stopPropagation());
  let scheduled = false;
  function addedGrid({ addedNodes }) {
    for (const node of addedNodes)
      if (node.nodeType === 1 && (node.matches(gridSelector) || node.querySelector(gridSelector)))
        return true;
    return false;
  }
  function tabVisibilityChanged({ type, target }) {
    if (type !== 'attributes') return false;
    if (target.matches(tabSelector) || target.matches(automationTabSelector)) return true;
    return (
      target.matches(paneSelector) &&
      (target === automationPane || target.querySelector(tabSelector + ',' + automationTabSelector))
    );
  }
  const observer = new MutationObserver((changes) => {
    // Automation lives outside the scrolling pane, so hiding that pane alone won't hide the guide.
    if (
      (automationPane && !anchor.isConnected) ||
      (mountedGrid && !mountedGrid.isConnected) ||
      (!mountedGrid && changes.some(addedGrid)) ||
      changes.some(tabVisibilityChanged)
    ) {
      refresh();
      return;
    }
    if (
      scheduled ||
      !changes.some(
        (m) =>
          m.target !== host &&
          !m.target.classList?.contains(labelClass) &&
          (m.type === 'childList' ||
            m.target.parentElement?.closest(tabSelector) ||
            m.target.closest?.(gridSelector)),
      )
    )
      return;
    scheduled = true;
    setTimeout(() => {
      scheduled = false;
      refresh();
    }, 180);
  });
  observer.observe(document.body, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: [
      'title',
      'class',
      'href',
      'aria-label',
      'hidden',
      'style',
      'data-room-x',
      'data-room-y',
    ],
  });
  refresh();
})();
