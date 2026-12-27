// ==UserScript==
// @name         MWI • Labyrinth exit guide
// @namespace    local.mwi.exitguide
// @version      1.3.5
// @description  Pathfinder shows room odds on the Labyrinth map using Toolasha's Lab Sim engine and suggests routes and skips.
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
  const guideVersion = '1.3.5';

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
  const distance = (a, b, n) => Math.abs((a % n) - (b % n)) + Math.abs(Math.floor(a / n) - Math.floor(b / n));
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
    const profile = { key, hrid, loadout, combat, sim };
    const inputs = [sim.version, sim.gameVersion, sim.generation, loadoutId, crates];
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
      inputs.push(metrics, base);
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
    if (enabled) {
      const prepared = await kernel.prepareKernelRuns(shared, [run]);
      signal.throwIfAborted();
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
    return { p: wins / n, n, wins, source, seconds: wins ? result.simulatedTime / 1e9 / wins : Infinity };
  }

  const mapJobs = new Map();
  let activeJob;
  function clearJobs() {
    activeJob?.controller.abort();
    activeJob = null;
    mapJobs.clear();
  }

  async function runMapJob(job) {
    activeJob = job;
    const { profile, level, controller } = job;
    try {
      job.result = await combatOdds(profile, level, profile.sim.trials, controller.signal, id + '-map');
    } catch {
      job.result = { p: null, source: 'Lab Sim failed. Try Recalculate.' };
    } finally {
      if (activeJob === job) {
        activeJob = null;
        refresh();
      }
    }
  }

  function simulateBoard(board, sim) {
    const visible = new Set();
    const profiles = new Map();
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
        visible.add(room);
        let job = mapJobs.get(room);
        if (job?.profile.signature !== profile.signature) {
          job = profile.combat
            ? { profile, level, controller: new AbortController() }
            : { profile, level, result: skillOdds(profile, level) };
          mapJobs.set(room, job);
        }
        Object.assign(cell, job.result || { pending: true, source: 'Simulating…' });
      } catch (error) {
        cell.source = error instanceof TypeError ? 'Incompatible Toolasha data' : error.message;
      }
    }
    for (const key of mapJobs.keys()) if (!visible.has(key)) mapJobs.delete(key);
    const jobs = [...mapJobs.values()];
    if (activeJob && !jobs.includes(activeJob)) {
      activeJob.controller.abort();
      activeJob = null;
    }
    const next = jobs.find((job) => !job.result);
    if (next && !activeJob) runMapJob(next);
  }

  const exhausted = new Set();
  let lastMap = '',
    lastView = '',
    lastGrid = null,
    selected = -1,
    beaconReserve = 0;
  function supplies(tab) {
    const values = {};
    for (const item of tab.querySelectorAll(
      '[class*="LabyrinthPanel_suppliesGrid"] [class*="Item_item__"]',
    )) {
      const match = icon(item.querySelector('use')).match(/#(basic|advanced|expert)_(torch|shroud|beacon)$/);
      const value = item.querySelector('[class*="Item_count"]')?.textContent.trim();
      if (match && /^\d+$/.test(value)) values[match[2]] = { tier: match[1], count: Number(value) };
    }
    return values;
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
    if (node.className.includes('LabyrinthPanel_fogRoom')) return { kind: 'fog' };
    const lvl = node.querySelector('[class*="LabyrinthPanel_roomLevel"]');
    const icons = [...node.querySelectorAll('use')].map(icon);
    let key = [
      ...icons,
      ...Array.from(node.querySelectorAll('svg[aria-label]'), (s) => s.getAttribute('aria-label')),
    ]
      .map(keyName)
      .find((k) => plans.keys.includes(k));
    if (!lvl) {
      if (icons.some((s) => s.endsWith('#loot') || s.endsWith('#treasure'))) return { kind: 'chest' };
      if (node.className.includes('LabyrinthPanel_visibleRoom')) {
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
    return { nodes, board: { n, floor, stock: supplies(tab), cells, treasure } };
  }
  function shroudChance(tier, level) {
    const cap = { basic: 50, advanced: 100, expert: Infinity }[tier];
    if (!cap || !Number.isFinite(level)) return 0;
    return Math.max(0, 100 - 2 * Math.max(0, level - cap)) / 100;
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
    return exits.filter((path) => compareRoutes(path, exits[0]) === 0);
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

  function route(board) {
    const { cells, n, stock, floor } = board;
    const adj = neighbors(n);
    const torches = stock.torch?.count;
    const stage = Math.min(4, Math.max(0, floor - 10));
    const price = (0.49 * [5, 5.2, 5.1, 4.2, 2][stage]) / Math.max(1, torches ?? 1);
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
    if (cells.some((c, i) => c.kind === 'done' && !cleared.has(i)))
      return stop('Waiting for connected map tiles.');
    if (cleared.has(cells.length - 1)) return stop('Exit cleared.');
    if (torches === 0) return stop('No torches remaining.');
    const costs = roomCosts(board, min);
    const paths = exitPaths(board, adj, frontier, costs, torches ?? cells.length);
    if (!paths.length) return stop('No route with these shrouds. Check minimum odds and avoided rooms.');
    const funding = torchChance(stock.torch, paths[0].length);
    if (funding === 0) return stop('Too few torches to reach the exit.');
    const { path, reveals } = bestCoverage(paths, adj, cells);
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
    const hold =
      missing.length && !['exit', 'chest'].includes(cells[first].kind)
        ? missing.some((i) => cells[i].pending)
          ? 'Simulating nearby rooms…'
          : 'Missing odds or visibility at ' +
            missing.map((i) => coord(i, n)).join(', ') +
            '. Select a tile for details.'
        : '';
    const { shrouds, unknown } = paths[0];
    return { first, path, min, hold, costs, reveals, bonus: first !== path[0], shrouds, unknown, funding };
  }

  function beacon(board, path) {
    const { floor, stock, n, cells } = board;
    const b = stock.beacon;
    if (!b || !b.count) return 'No beacon count available.';
    if (floor < 12) return 'Save beacons for Floors 12–14.';
    if (b.count <= beaconReserve) return 'Hold ' + b.count + ' for later floors.';
    const hidden = path.filter((i) => cells[i].kind === 'fog');
    if (!hidden.length) return 'Keep beacons. The projected path is visible.';
    let best = null;
    for (let i = 0; i < cells.length; i++) {
      if (cells[i].kind === 'done' || cells[i].kind === 'exit') continue;
      const cover = cells
        .map((c, j) => (c.kind === 'fog' ? j : -1))
        .filter((j) => {
          if (j < 0) return false;
          if (b.tier === 'advanced')
            return (
              Math.max(Math.abs((i % n) - (j % n)), Math.abs(Math.floor(i / n) - Math.floor(j / n))) <= 1
            );
          return distance(i, j, n) <= (b.tier === 'expert' ? 2 : 1);
        });
      const onPath = hidden.filter((j) => cover.includes(j));
      if (!onPath.length) continue;
      const score = cover.length + onPath.length * 3 + (cover.includes(hidden[0]) ? 4 : 0);
      if (!best || score > best.score) best = { i, score, count: cover.length, route: onPath.length };
    }
    if (!best || best.count < 3) return 'Save this beacon. Little new visibility.';
    return (
      'Scout near ' +
      coord(best.i, n) +
      ' · up to ' +
      best.count +
      ' hidden tiles, ' +
      best.route +
      ' on route. Recheck after reveal.'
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
  flex: none;
  align-items: center;
  gap: var(--spacing-xxs, 2px);
  border-bottom: 2px solid var(--pf-line);
  background: var(--color-midnight-900, #131419);
  padding-top: var(--pf-gap);
}
nav button {
  flex: 0 1 auto;
  padding: 0 var(--pf-pad);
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
#labelControl {
  display: flex;
  align-items: center;
  cursor: pointer;
}
#goalControl {
  flex: 1.6;
}
#labels {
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
    Pathfinder
  </button>
  <section id="main" hidden aria-label="Labyrinth guide">
    <nav aria-label="Pathfinder views">
      <button type="button" data-view="run" aria-controls="run">Route</button>
      <button type="button" data-view="simulation" aria-controls="simulation">Simulation</button>
      <button type="button" data-view="automation" aria-controls="automation">Skips</button>
      <span id="heading"></span>
    </nav>
    <div id="content">
        <div id="notice" role="status" hidden></div>
      <div id="run">
        <div id="status" aria-live="polite"></div>
        <div id="path"></div><div id="treasure"></div><div id="scout"></div>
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
          <p>Pathfinder checks levels 20–300 with your saved loadouts. Hover a row for its loadout and engine. Now is your current setting. Level is the highest passing level found. Apply the suggested Skip value manually in Automation.</p>
        </details>
        <details><summary>Planned automation levels</summary>
          <p>Room levels near 30% for the 3.904B plan. To convert to the relative skip setting, subtract your effective level including crates and add 1.</p>
          <table><thead><tr><th>Room</th><th>Now</th><th>Max</th></tr></thead><tbody id="limits"></tbody></table>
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

  async function estimateCutoff(profile, target, signal) {
    // Search the same range as Lab Sim's Max Level tab.
    let low = 20,
      high = 300,
      best = null;
    const sources = new Set();
    while (low <= high) {
      signal.throwIfAborted();
      const level = Math.floor((low + high) / 2);
      const odds = profile.combat
        ? await combatOdds(profile, level, profile.sim.trials, signal, id + '-skips')
        : skillOdds(profile, level);
      sources.add(odds.source);
      if (odds.p >= target) {
        best = { ...odds, level };
        low = level + 1;
      } else high = level - 1;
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
    const job = { key: analysisKey(rows), controller: new AbortController(), running: true };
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
      count++;
    }
    job.running = false;
    put('analyze', 'Recalculate skips');
    put('progress', 'Target ' + percent(target) + ' · ' + ([...sources].join(' / ') || 'No combat results'));
    refresh();
  }

  ui('analyze').onclick = analyze;
  ui('target').oninput = () => clearAnalysis();

  const labelClass = 'mwi-exit-guide-odds';
  const labelStyle = document.createElement('style');
  labelStyle.textContent = `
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

  const roomLabels = new Map();
  function clearRoomLabels() {
    for (const label of roomLabels.values()) label.remove();
    roomLabels.clear();
    labelStyle.remove();
  }

  function updateRoomLabels(nodes, cells) {
    if (!labelStyle.isConnected) document.head.append(labelStyle);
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
    const { stock, cells, n } = board;
    if (r.hold) return r.hold;
    const c = cells[r.first],
      at = coord(r.first, n);
    if (c.kind === 'exit') return 'Take the exit · ' + at;
    if (c.kind === 'chest') return 'Take treasure · ' + at + (r.bonus ? ' · +1 room' : ' · on route');
    if (!stock.torch) return 'Check supplies. Torch count missing.';
    const chance = r.costs[r.first].shroud;
    if (chance) {
      if (c.n && c.wins === 0 && 3 / c.n >= r.min)
        return 'Check ' + at + ' with more trials before spending a shroud.';
      return 'Consider a shroud · ' + at + ' · ' + percent(chance) + ' shroud success';
    }
    return 'Try ' + at + ' · ' + percent(c.p) + ' per attempt' + (c.warning ? ' · game skip warning' : '');
  }
  function draw(board) {
    const { n, floor, cells, stock } = board,
      r = route(board);
    const label = (k) => stock[k]?.count ?? '?';
    put('heading', 'Floor ' + floor);
    put(
      'supply',
      label('torch') + ' torches · ' + label('shroud') + ' shrouds · ' + label('beacon') + ' beacons',
    );
    put('status', advice(board, r));
    const scout = !r.hold && cells[r.first]?.kind === 'room' ? beacon(board, r.path) : '';
    put(
      'scout',
      r.funding < 1
        ? 'Torch preservation · ' + percent(r.funding) + ' to cover the path before retries.'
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
            ' shrouds · ' +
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
      b.textContent =
        c.kind === 'room'
          ? exhausted.has(i)
            ? '×'
            : tilePercent(c.p)
          : { done: '✓', fog: '?', chest: '◇', exit: 'Exit' }[c.kind];
      b.setAttribute('aria-pressed', String(i === selected));
      b.title = detail(board, i);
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
  const automationTabSelector = '[class*="LabyrinthPanel_automationTab"]';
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
    if (!grid && !automation) {
      context = '';
      clearJobs();
      clearRoomLabels();
      if (analysis) clearAnalysis();
      stopSizing();
      host.remove();
      anchor = mountedGrid = automationPane = null;
      lastView = '';
      return;
    }
    const sim = connectToolasha();
    if (sim.error && (native.mode === 'sim' || automation))
      connectionRetry = setTimeout(() => refresh(), 1500);
    if (ui('source').value !== native.mode) ui('source').value = native.mode;
    const { nodes, board } = (grid && snapshot(grid, sim.lab)) || {};
    if (analysis && (sim.error || analysisKey(automationInputs(sim)) !== analysis.key))
      clearAnalysis('Inputs changed. Recalculate skips.');
    mount(grid, automation);
    if (automation) matchAutomationOrder(automation);
    routeButton.hidden = !board;
    ui('sourceControl').hidden = !board;
    ui('mapControls').hidden = !board || native.mode !== 'sim' || !!sim.error;
    ui('simControls').hidden = !!sim.error;
    ui('analyze').disabled = !!sim.error;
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
      clearJobs();
      clearRoomLabels();
      lastView = '';
      put('heading', automation ? 'Automation' : 'Waiting for map');
      return;
    }
    const mapId = board.floor + '-' + board.n;
    if (mapId !== lastMap || grid !== lastGrid) {
      clearJobs();
      selected = -1;
      exhausted.clear();
      lastMap = mapId;
      lastGrid = grid;
      force = true;
      const count = board.stock.beacon?.count ?? 0;
      const remaining = Math.max(1, 15 - board.floor);
      beaconReserve = count - Math.floor(count / remaining);
    }
    const simulating = native.mode === 'sim' && !sim.error;
    if (simulating) simulateBoard(board, sim);
    else clearJobs();
    if (simulating && ui('labels').checked) updateRoomLabels(nodes, board.cells);
    else clearRoomLabels();
    for (const i of exhausted) if (board.cells[i]?.kind !== 'room') exhausted.delete(i);
    const signature = JSON.stringify(board);
    if (!force && signature === lastView) return;
    lastView = signature;
    draw(board);
  }
  ui('source').onchange = (e) => {
    native.mode = e.target.value;
    refresh(true);
  };
  ui('labels').onchange = () => refresh(true);
  ui('goal').onchange = (e) => {
    native.collect = e.target.value === 'collect';
    refresh(true);
  };
  ui('trials').onchange = ui('recalc').onclick = () => {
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
    if ((automationPane && !anchor.isConnected) || changes.some(tabVisibilityChanged)) {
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
