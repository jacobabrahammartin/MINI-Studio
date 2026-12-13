// Generated from verified extracted source. No donor startup or browser storage adapters.
const modules={
"assets/vehicle/manifest.json":[{},function(require,module,exports){
module.exports={"rig":{"Door_L":{"pivot":[0.77,0.605,0.586],"axis":[0,-1,0],"limit":65,"node":99},"Door_R":{"pivot":[-0.77,0.605,0.586],"axis":[0,1,0],"limit":65,"node":100},"SideWindow_L":{"parent":"Door_L","pivot":[0.77,0.605,0.586],"axis":[0.26066585229076455,-0.9654290825583872,0],"limit":0.3,"kind":"translation","node":101},"SideWindow_R":{"parent":"Door_R","pivot":[-0.77,0.605,0.586],"axis":[-0.26066585229076455,-0.9654290825583872,0],"limit":0.3,"kind":"translation","node":102},"Mirror_L":{"parent":"Door_L","pivot":[0.796,0.914,0.412],"axis":[0,1,0],"limit":65,"node":103},"Mirror_R":{"parent":"Door_R","pivot":[-0.796,0.914,0.412],"axis":[0,-1,0],"limit":65,"node":104},"Accelerator":{"pivot":[0.22,0.245,0.697],"axis":[1,0,0],"limit":18,"node":105},"Brake":{"pivot":[0.405,0.579,0.735],"axis":[-1,0,0],"limit":15,"node":106},"Hood":{"pivot":[0,0.887,0.765],"axis":[-1,0,0],"limit":55,"node":107},"Hatch":{"pivot":[0,1.325,-1.31],"axis":[1,0,0],"limit":65,"node":108},"SteeringWheel":{"pivot":[0.3345,0.8625,0.157],"axis":[-0.016604862786520777,-0.3150477791414249,0.9489305429745092],"limit":420,"node":109},"Handle_L":{"node":158,"pivot":[0.842,0.817,-0.324],"axis":[0,-1,0],"limit":10,"parent":"Door_L"},"Handle_R":{"node":160,"pivot":[-0.842,0.817,-0.324],"axis":[0,1,0],"limit":10,"parent":"Door_R"},"InteriorRelease_L":{"node":162,"pivot":[0.639,0.849,0.108],"axis":[0,0,1],"limit":15,"parent":"Door_L"},"InteriorRelease_R":{"node":164,"pivot":[-0.639,0.849,0.108],"axis":[0,0,-1],"limit":15,"parent":"Door_R"},"LockCylinder":{"node":168,"pivot":[0.882,0.823,-0.523],"axis":[1,0,0],"limit":35,"parent":"Door_L"},"LockCover":{"node":170,"pivot":[0.887,0.823,-0.523],"axis":[0,1,0],"limit":0.045,"parent":"Door_L","kind":"translation"},"EmergencyKey":{"node":172,"pivot":[0.935,0.823,-0.523],"axis":[-1,0,0],"limit":0.066,"parent":"LockCylinder","kind":"translation"},"KeyFob":{"node":175,"pivot":[1.012,0.823,-0.523],"axis":[1,0,0],"limit":0.025,"parent":"Door_L","kind":"translation"}},"wheelRig":{"Front_L":{"suspension":146,"steering":147,"spin":148,"pivot":[0.741,0.3066,1.1578999],"axis":[0.9996573,0.026177,0]},"Front_R":{"suspension":149,"steering":150,"spin":151,"pivot":[-0.741,0.3066,1.1578999],"axis":[-0.9996573,0.0261772,-1e-7]},"Rear_L":{"suspension":152,"steering":153,"spin":154,"pivot":[0.741,0.3072,-1.3341],"axis":[0.9993909,0.0348986,0]},"Rear_R":{"suspension":155,"steering":156,"spin":157,"pivot":[-0.741,0.3072,-1.3341],"axis":[-0.9993909,0.0348987,-1e-7]}},"mechanical":{"Wheel_Front_L":{"node":6,"name":"3DWheel Front L","pivot":[0.741,0.3066,1.1578999],"axleAxis":[0.9996573,0.026177,0],"status":"named-source-node","bounds":[[0.618597,-0.003287,0.849776],[0.869914,0.617044,1.466024]],"radiusEstimate":0.3101658909711195},"Wheel_Front_R":{"node":9,"name":"3DWheel Front R","pivot":[-0.741,0.3066,1.1578999],"axleAxis":[-0.9996573,0.0261772,-1e-7],"status":"named-source-node","bounds":[[-0.869914,-0.003287,0.849776],[-0.618597,0.617044,1.466024]],"radiusEstimate":0.3101659105095127},"Wheel_Rear_L":{"node":12,"name":"3DWheel Rear L","pivot":[0.741,0.3072,-1.3341],"axleAxis":[0.9993909,0.0348986,0],"status":"named-source-node","bounds":[[0.61651,-0.003075,-1.642071],[0.872093,0.618218,-1.026129]],"radiusEstimate":0.31064637556899855},"Wheel_Rear_R":{"node":15,"name":"3DWheel Rear R","pivot":[-0.741,0.3072,-1.3341],"axleAxis":[-0.9993909,0.0348987,-1e-7],"status":"named-source-node","bounds":[[-0.872093,-0.003075,-1.642071],[-0.61651,0.618218,-1.026129]],"radiusEstimate":0.3106463792449072}}};
}],
"assets/vehicle/profile.json":[{},function(require,module,exports){
module.exports={"schemaVersion":2,"assetSha256":"93871953d8bef96245d978323ad6d32f091f091001bd140003dee65f92b30c8d","regions":[{"id":"access.Door_L","label":"Lock housing","category":"Exterior","projection":"Side","graphics":false},{"id":"access.EmergencyKey","label":"Emergency key blade","category":"Exterior","projection":"Side","graphics":false},{"id":"access.KeyFob","label":"Remote fob body","category":"Exterior","projection":"Side","graphics":false},{"id":"access.LockCover","label":"Concealed lock cover","category":"Exterior","projection":"Side","graphics":false},{"id":"access.LockCylinder","label":"Recessed lock cylinder","category":"Exterior","projection":"Side","graphics":false},{"id":"caliper.Caliper_Front_L","label":"caliper / Caliper Front L","category":"Exterior","projection":"Side","graphics":false},{"id":"caliper.Caliper_Front_R","label":"caliper / Caliper Front R","category":"Exterior","projection":"SideRight","graphics":false},{"id":"caliper.Caliper_Rear_L","label":"caliper / Caliper Rear L","category":"Exterior","projection":"SideRight","graphics":false},{"id":"caliper.Caliper_Rear_R","label":"caliper / Caliper Rear R","category":"Exterior","projection":"SideRight","graphics":false},{"id":"glass.Body","label":"glass / Body","category":"Exterior","projection":"Side","graphics":false},{"id":"glass.Hatch","label":"glass / Hatch","category":"Exterior","projection":"Side","graphics":false},{"id":"glass.SideWindow_L","label":"glass / SideWindow L","category":"Exterior","projection":"Side","graphics":false},{"id":"glass.SideWindow_R","label":"glass / SideWindow R","category":"Exterior","projection":"SideRight","graphics":false},{"id":"interior.AcceleratorPedal","label":"interior / AcceleratorPedal","category":"Interior","projection":"Side","graphics":false},{"id":"interior.BrakePedal","label":"interior / BrakePedal","category":"Interior","projection":"Side","graphics":false},{"id":"interior.Cabin","label":"interior / Cabin","category":"Interior","projection":"Side","graphics":false},{"id":"interior.CenterConsole","label":"interior / CenterConsole","category":"Interior","projection":"Side","graphics":false},{"id":"interior.DashboardInset","label":"interior / DashboardInset","category":"Interior","projection":"Side","graphics":false},{"id":"interior.Door_L","label":"interior / Door L","category":"Interior","projection":"Side","graphics":false},{"id":"interior.Door_R","label":"interior / Door R","category":"Interior","projection":"SideRight","graphics":false},{"id":"interior.Footwell_L","label":"interior / Footwell L","category":"Interior","projection":"Side","graphics":false},{"id":"interior.Footwell_R","label":"interior / Footwell R","category":"Interior","projection":"SideRight","graphics":false},{"id":"interior.HatchTrim","label":"interior / HatchTrim","category":"Interior","projection":"Side","graphics":false},{"id":"interior.InstrumentAccent","label":"interior / InstrumentAccent","category":"Interior","projection":"Side","graphics":false},{"id":"interior.Instruments","label":"interior / Instruments","category":"Interior","projection":"Side","graphics":false},{"id":"interior.InteriorRelease_L","label":"InteriorRelease L","category":"Interior","projection":"Side","graphics":false},{"id":"interior.InteriorRelease_R","label":"InteriorRelease R","category":"Interior","projection":"SideRight","graphics":false},{"id":"interior.SeatAccent_L","label":"interior / SeatAccent L","category":"Interior","projection":"Side","graphics":true},{"id":"interior.SeatAccent_R","label":"interior / SeatAccent R","category":"Interior","projection":"SideRight","graphics":true},{"id":"interior.SeatBelts","label":"interior / SeatBelts","category":"Interior","projection":"Side","graphics":true},{"id":"interior.SeatInsert_L","label":"interior / SeatInsert L","category":"Interior","projection":"Side","graphics":true},{"id":"interior.SeatInsert_R","label":"interior / SeatInsert R","category":"Interior","projection":"SideRight","graphics":true},{"id":"interior.Seat_L","label":"interior / Seat L","category":"Interior","projection":"Side","graphics":true},{"id":"interior.Seat_R","label":"interior / Seat R","category":"Interior","projection":"SideRight","graphics":true},{"id":"interior.SteeringWheel","label":"interior / SteeringWheel","category":"Interior","projection":"Side","graphics":false},{"id":"paint.Body","label":"paint / Body","category":"Exterior","projection":"Side","graphics":true},{"id":"paint.BodySecondary","label":"paint / BodySecondary","category":"Exterior","projection":"Side","graphics":true},{"id":"paint.Door_L","label":"paint / Door L","category":"Exterior","projection":"Side","graphics":true},{"id":"paint.Door_L_Secondary","label":"paint / Door L Secondary","category":"Exterior","projection":"Side","graphics":true},{"id":"paint.Door_R","label":"paint / Door R","category":"Exterior","projection":"SideRight","graphics":true},{"id":"paint.Door_R_Secondary","label":"paint / Door R Secondary","category":"Exterior","projection":"SideRight","graphics":true},{"id":"paint.FrontBumper","label":"paint / FrontBumper","category":"Exterior","projection":"Front","graphics":true},{"id":"paint.FrontLower","label":"paint / FrontLower","category":"Exterior","projection":"Front","graphics":true},{"id":"paint.FrontUpper","label":"paint / FrontUpper","category":"Exterior","projection":"Front","graphics":true},{"id":"paint.Hatch","label":"paint / Hatch","category":"Exterior","projection":"Rear","graphics":true},{"id":"paint.HatchSecondary","label":"paint / HatchSecondary","category":"Exterior","projection":"Rear","graphics":true},{"id":"paint.Hood","label":"paint / Hood","category":"Exterior","projection":"Top","graphics":true},{"id":"paint.Mirror_L","label":"paint / Mirror L","category":"Exterior","projection":"Side","graphics":true},{"id":"paint.Mirror_L_Secondary","label":"paint / Mirror L Secondary","category":"Exterior","projection":"Side","graphics":true},{"id":"paint.Mirror_R","label":"paint / Mirror R","category":"Exterior","projection":"SideRight","graphics":true},{"id":"paint.Mirror_R_Secondary","label":"paint / Mirror R Secondary","category":"Exterior","projection":"SideRight","graphics":true},{"id":"paint.Roof","label":"paint / Roof","category":"Exterior","projection":"Top","graphics":true},{"id":"tire.Wheel_Front_L","label":"Wheel Front L rubber","category":"Exterior","projection":"Side","graphics":false},{"id":"tire.Wheel_Front_R","label":"Wheel Front R rubber","category":"Exterior","projection":"Side","graphics":false},{"id":"tire.Wheel_Rear_L","label":"Wheel Rear L rubber","category":"Exterior","projection":"Side","graphics":false},{"id":"tire.Wheel_Rear_R","label":"Wheel Rear R rubber","category":"Exterior","projection":"Side","graphics":false},{"id":"trim.Body","label":"trim / Body","category":"Exterior","projection":"Side","graphics":false},{"id":"trim.Door_L","label":"trim / Door L","category":"Exterior","projection":"Side","graphics":false},{"id":"trim.Door_R","label":"trim / Door R","category":"Exterior","projection":"SideRight","graphics":false},{"id":"trim.Handle_L","label":"trim / Handle L","category":"Exterior","projection":"Side","graphics":false},{"id":"trim.Handle_R","label":"trim / Handle R","category":"Exterior","projection":"SideRight","graphics":false},{"id":"trim.Hatch","label":"trim / Hatch","category":"Exterior","projection":"Side","graphics":false},{"id":"trim.Hood","label":"trim / Hood","category":"Exterior","projection":"Top","graphics":false},{"id":"trim.Mirror_L","label":"trim / Mirror L","category":"Exterior","projection":"Side","graphics":false},{"id":"trim.Mirror_R","label":"trim / Mirror R","category":"Exterior","projection":"SideRight","graphics":false},{"id":"trim.SteeringWheel","label":"trim / SteeringWheel","category":"Exterior","projection":"Side","graphics":false},{"id":"wheel.Wheel_Front_L","label":"Wheel Front L rim and hardware","category":"Exterior","projection":"Side","graphics":false},{"id":"wheel.Wheel_Front_R","label":"Wheel Front R rim and hardware","category":"Exterior","projection":"SideRight","graphics":false},{"id":"wheel.Wheel_Rear_L","label":"Wheel Rear L rim and hardware","category":"Exterior","projection":"SideRight","graphics":false},{"id":"wheel.Wheel_Rear_R","label":"Wheel Rear R rim and hardware","category":"Exterior","projection":"SideRight","graphics":false}],"bindings":[{"node":46,"primitive":0,"material":4,"region":"trim.Body","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":56,"primitive":0,"material":9,"region":"glass.Body","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":60,"primitive":0,"material":8,"region":"trim.Body","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":62,"primitive":0,"material":11,"region":"trim.Body","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":64,"primitive":0,"material":12,"region":"trim.Body","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":66,"primitive":0,"material":13,"region":"trim.Body","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":68,"primitive":0,"material":14,"region":"glass.Body","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":70,"primitive":0,"material":15,"region":"trim.Body","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":79,"primitive":0,"material":21,"region":"trim.Body","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":87,"primitive":0,"material":25,"region":"trim.Body","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":89,"primitive":0,"material":26,"region":"trim.Body","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":91,"primitive":0,"material":27,"region":"trim.Body","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":95,"primitive":0,"material":9,"region":"glass.Body","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":96,"primitive":0,"material":8,"region":"trim.Body","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":112,"primitive":0,"material":9,"region":"glass.SideWindow_L","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":144,"primitive":0,"material":9,"region":"glass.SideWindow_L","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":120,"primitive":0,"material":8,"region":"trim.Mirror_L","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":136,"primitive":0,"material":20,"region":"paint.Mirror_L","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":117,"primitive":0,"material":8,"region":"trim.Door_L","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":126,"primitive":0,"material":16,"region":"interior.Door_L","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":135,"primitive":0,"material":20,"region":"paint.Door_L","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":159,"primitive":0,"material":8,"region":"trim.Handle_L","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,5.551115123125783e-17,1]},{"node":113,"primitive":0,"material":9,"region":"glass.SideWindow_R","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":145,"primitive":0,"material":9,"region":"glass.SideWindow_R","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":121,"primitive":0,"material":8,"region":"trim.Mirror_R","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":138,"primitive":0,"material":20,"region":"paint.Mirror_R","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":118,"primitive":0,"material":8,"region":"trim.Door_R","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":127,"primitive":0,"material":16,"region":"interior.Door_R","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":137,"primitive":0,"material":20,"region":"paint.Door_R","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":161,"primitive":0,"material":8,"region":"trim.Handle_R","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,5.551115123125783e-17,1]},{"node":119,"primitive":0,"material":8,"region":"trim.Hood","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":111,"primitive":0,"material":9,"region":"glass.Hatch","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":115,"primitive":0,"material":8,"region":"trim.Hatch","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":134,"primitive":0,"material":20,"region":"paint.Hatch","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":143,"primitive":0,"material":9,"region":"glass.Hatch","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":114,"primitive":0,"material":10,"region":"trim.SteeringWheel","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":116,"primitive":0,"material":8,"region":"trim.SteeringWheel","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":122,"primitive":0,"material":16,"region":"interior.SteeringWheel","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":8,"primitive":0,"material":0,"region":"wheel.Wheel_Front_L","restMatrix":[0.9996573025770114,0.02617694980265435,5.8124504770727616e-18,0,-0.02617694980265435,0.9996573025770114,2.2196851081113497e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0.7409999800994993,0.30659999758154116,1.157899949895591,1]},{"node":25,"primitive":0,"material":2,"region":"caliper.Caliper_Front_L","restMatrix":[0.8497087276520853,0.022250536729822443,4.940611637543322e-18,0,-0.026177100474808358,0.9996572670652923,9.950382961293501e-17,0,3.2044881110546775e-18,9.958204282015962e-17,-0.9996000048846003,0,0.7463191053069795,0.3059390103956742,1.3052999532528227,1]},{"node":26,"primitive":0,"material":3,"region":"caliper.Caliper_Front_L","restMatrix":[0.8497087276520853,0.022250536729822443,4.940611637543322e-18,0,-0.026177100474808358,0.9996572670652923,9.950382961293501e-17,0,3.2044881110546775e-18,9.958204282015962e-17,-0.9996000048846003,0,0.7463191053069795,0.3059390103956742,1.3052999532528227,1]},{"node":11,"primitive":0,"material":0,"region":"wheel.Wheel_Front_R","restMatrix":[-0.9996572956600928,0.0261772139476149,-8.739281290550597e-8,0,0.026177213947614998,0.9996572956600965,3.444331854020816e-16,0,8.73628649709754e-8,-2.2877000677302536e-9,-0.9999999776482544,0,-0.7409999800994993,0.30659999758154116,1.157899949895591,1]},{"node":33,"primitive":0,"material":2,"region":"caliper.Caliper_Front_R","restMatrix":[-0.8497087251655985,0.022250631684034832,-7.428389429772445e-8,0,0.026177212185639905,0.9996572641400177,4.2825393852326337e-16,0,8.732792367094197e-8,-2.286784922780078e-9,-0.9996000048845961,0,-0.7463400599406486,0.30513928550865627,1.304299950785434,1]},{"node":34,"primitive":0,"material":3,"region":"caliper.Caliper_Front_R","restMatrix":[-0.8497087251655985,0.022250631684034832,-7.428389429772445e-8,0,0.026177212185639905,0.9996572641400177,4.2825393852326337e-16,0,8.732792367094197e-8,-2.286784922780078e-9,-0.9996000048845961,0,-0.7463400599406486,0.30513928550865627,1.304299950785434,1]},{"node":14,"primitive":0,"material":0,"region":"wheel.Wheel_Rear_L","restMatrix":[0.9993908343787946,0.034898645477634535,7.749055947500091e-18,0,-0.034898645477634535,0.9993908343787946,2.2190934298533685e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0.7409999800994993,0.3072000077247619,-1.3340999781914054,1]},{"node":38,"primitive":0,"material":3,"region":"caliper.Caliper_Rear_L","restMatrix":[0.9992138206873022,0.03553684156473442,0.004718932613960678,0,-0.03520529690490891,0.9991755524779603,-0.06991497907902099,0,-0.004646972530622655,0.044983828451112304,0.6452170949215011,0,0.7219592068883227,0.30803601974926165,-1.4377999729409812,1]},{"node":39,"primitive":0,"material":2,"region":"caliper.Caliper_Rear_L","restMatrix":[0.9992138206873022,0.03553684156473442,0.004718932613960678,0,-0.03520529690490891,0.9991755524779603,-0.06991497907902099,0,-0.004646972530622655,0.044983828451112304,0.6452170949215011,0,0.7219592068883227,0.30803601974926165,-1.4377999729409812,1]},{"node":17,"primitive":0,"material":0,"region":"wheel.Wheel_Rear_R","restMatrix":[-0.9993908325635413,0.034898697460813866,-8.7369518282982e-8,0,0.034898697460814004,0.9993908325635449,3.4437402125891845e-16,0,8.73162975811948e-8,-3.049082109842903e-9,-0.9999999776482547,0,-0.7409999800994993,0.3072000077247619,-1.3340999781914054,1]},{"node":43,"primitive":0,"material":3,"region":"caliper.Caliper_Rear_R","restMatrix":[-0.9992138184221487,0.03553689365547036,-0.00471901996996684,0,0.03520534290332073,0.9991755508553157,0.06991497910645345,0,-0.004647031214322736,-0.04498382624147092,0.6452170946529014,0,-0.7219591977900284,0.30803601844016937,-1.4377999712809602,1]},{"node":44,"primitive":0,"material":2,"region":"caliper.Caliper_Rear_R","restMatrix":[-0.9992138184221487,0.03553689365547036,-0.00471901996996684,0,0.03520534290332073,0.9991755508553157,0.06991497910645345,0,-0.004647031214322736,-0.04498382624147092,0.6452170946529014,0,-0.7219591977900284,0.30803601844016937,-1.4377999712809602,1]},{"node":163,"primitive":0,"material":16,"region":"interior.InteriorRelease_L","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,-1.3877787807814457e-17,1]},{"node":165,"primitive":0,"material":16,"region":"interior.InteriorRelease_R","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,-1.3877787807814457e-17,1]},{"node":166,"primitive":0,"material":31,"region":"access.Door_L","restMatrix":[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]},{"node":167,"primitive":0,"material":31,"region":"access.Door_L","restMatrix":[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]},{"node":169,"primitive":0,"material":30,"region":"access.LockCylinder","restMatrix":[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]},{"node":171,"primitive":0,"material":32,"region":"access.LockCover","restMatrix":[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]},{"node":173,"primitive":0,"material":33,"region":"access.EmergencyKey","restMatrix":[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]},{"node":174,"primitive":0,"material":31,"region":"access.EmergencyKey","restMatrix":[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]},{"node":176,"primitive":0,"material":31,"region":"access.KeyFob","restMatrix":[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]},{"node":177,"primitive":0,"material":30,"region":"access.KeyFob","restMatrix":[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]},{"node":178,"primitive":0,"material":30,"region":"access.KeyFob","restMatrix":[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]},{"node":179,"primitive":0,"material":31,"region":"access.KeyFob","restMatrix":[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]},{"node":180,"primitive":0,"material":31,"region":"access.KeyFob","restMatrix":[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]},{"node":181,"primitive":0,"material":31,"region":"access.KeyFob","restMatrix":[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]},{"node":182,"primitive":0,"material":31,"region":"access.KeyFob","restMatrix":[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]},{"node":77,"primitive":0,"material":20,"region":"paint.Body","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":77,"primitive":1,"material":20,"region":"paint.FrontLower","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":77,"primitive":2,"material":20,"region":"paint.FrontUpper","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":77,"primitive":3,"material":20,"region":"paint.Roof","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":72,"primitive":0,"material":16,"region":"interior.Cabin","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":72,"primitive":1,"material":16,"region":"interior.CenterConsole","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":72,"primitive":2,"material":16,"region":"interior.DashboardInset","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":72,"primitive":3,"material":16,"region":"interior.Instruments","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":72,"primitive":4,"material":16,"region":"interior.Seat_L","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":72,"primitive":5,"material":16,"region":"interior.Seat_R","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":73,"primitive":0,"material":17,"region":"interior.Cabin","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":73,"primitive":1,"material":17,"region":"interior.Footwell_L","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":73,"primitive":2,"material":17,"region":"interior.Footwell_R","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":73,"primitive":3,"material":17,"region":"interior.InstrumentAccent","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":73,"primitive":4,"material":17,"region":"interior.SeatAccent_L","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":73,"primitive":5,"material":17,"region":"interior.SeatAccent_R","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":48,"primitive":0,"material":5,"region":"interior.SeatInsert_L","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":48,"primitive":1,"material":5,"region":"interior.SeatInsert_R","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":76,"primitive":0,"material":19,"region":"paint.BodySecondary","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":76,"primitive":1,"material":19,"region":"paint.FrontBumper","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":54,"primitive":0,"material":8,"region":"interior.SeatBelts","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":123,"primitive":0,"material":16,"region":"interior.BrakePedal","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":124,"primitive":0,"material":16,"region":"interior.AcceleratorPedal","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":125,"primitive":0,"material":16,"region":"interior.HatchTrim","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":128,"primitive":0,"material":19,"region":"paint.HatchSecondary","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":129,"primitive":0,"material":19,"region":"paint.Hood","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":130,"primitive":0,"material":19,"region":"paint.Door_L_Secondary","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":131,"primitive":0,"material":19,"region":"paint.Mirror_L_Secondary","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":132,"primitive":0,"material":19,"region":"paint.Door_R_Secondary","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":133,"primitive":0,"material":19,"region":"paint.Mirror_R_Secondary","restMatrix":[0.9999999776482582,0,0,0,0,0.9999999776482582,2.2204459996194763e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0,0,0,1]},{"node":8,"primitive":1,"material":0,"region":"tire.Wheel_Front_L","restMatrix":[0.9996573025770114,0.02617694980265435,5.8124504770727616e-18,0,-0.02617694980265435,0.9996573025770114,2.2196851081113497e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0.7409999800994993,0.30659999758154116,1.157899949895591,1]},{"node":11,"primitive":1,"material":0,"region":"tire.Wheel_Front_R","restMatrix":[-0.9996572956600928,0.0261772139476149,-8.739281290550597e-8,0,0.026177213947614998,0.9996572956600965,3.444331854020816e-16,0,8.73628649709754e-8,-2.2877000677302536e-9,-0.9999999776482544,0,-0.7409999800994993,0.30659999758154116,1.157899949895591,1]},{"node":14,"primitive":1,"material":0,"region":"tire.Wheel_Rear_L","restMatrix":[0.9993908343787946,0.034898645477634535,7.749055947500091e-18,0,-0.034898645477634535,0.9993908343787946,2.2190934298533685e-16,0,0,-2.2204459996194763e-16,0.9999999776482582,0,0.7409999800994993,0.3072000077247619,-1.3340999781914054,1]},{"node":17,"primitive":1,"material":0,"region":"tire.Wheel_Rear_R","restMatrix":[-0.9993908325635413,0.034898697460813866,-8.7369518282982e-8,0,0.034898697460814004,0.9993908325635449,3.4437402125891845e-16,0,8.73162975811948e-8,-3.049082109842903e-9,-0.9999999776482547,0,-0.7409999800994993,0.3072000077247619,-1.3340999781914054,1]}],"diagnosticBindings":{"0|Wheel_Front_L":"wheel.Wheel_Front_L","0|Wheel_Front_R":"wheel.Wheel_Front_R","0|Wheel_Rear_L":"wheel.Wheel_Rear_L","0|Wheel_Rear_R":"wheel.Wheel_Rear_R","2|Caliper_Front_L":"caliper.Caliper_Front_L","3|Caliper_Front_L":"caliper.Caliper_Front_L","2|Caliper_Front_R":"caliper.Caliper_Front_R","3|Caliper_Front_R":"caliper.Caliper_Front_R","3|Caliper_Rear_L":"caliper.Caliper_Rear_L","2|Caliper_Rear_L":"caliper.Caliper_Rear_L","3|Caliper_Rear_R":"caliper.Caliper_Rear_R","2|Caliper_Rear_R":"caliper.Caliper_Rear_R","5|Static":"interior.Cabin","9|SideWindow_R":"glass.SideWindow_R","9|SideWindow_L":"glass.SideWindow_L","9|Hatch":"glass.Hatch","10|SteeringWheel":"trim.SteeringWheel","8|Handle_R":"trim.Handle_R","8|Handle_L":"trim.Handle_L","8|SteeringWheel":"trim.SteeringWheel","8|Door_L":"trim.Door_L","8|Mirror_L":"trim.Mirror_L","8|Mirror_R":"trim.Mirror_R","8|Door_R":"trim.Door_R","8|Hood":"trim.Hood","8|Hatch":"trim.Hatch","16|Accelerator":"interior.Cabin","16|Static":"interior.Cabin","16|Brake":"interior.Cabin","16|SteeringWheel":"interior.SteeringWheel","16|Door_L":"interior.Door_L","16|Door_R":"interior.Door_R","16|Hatch":"interior.Cabin","17|Static":"interior.Cabin","20|Static":"paint.Body","20|Door_L":"paint.Door_L","20|Mirror_L":"paint.Mirror_L","20|Mirror_R":"paint.Mirror_R","20|Door_R":"paint.Door_R","20|Hatch":"paint.Hatch","16|InteriorRelease_L":"interior.InteriorRelease_L","16|InteriorRelease_R":"interior.InteriorRelease_R","31|Door_L":"access.Door_L","30|LockCylinder":"access.LockCylinder","32|LockCover":"access.LockCover","33|EmergencyKey":"access.EmergencyKey","31|EmergencyKey":"access.EmergencyKey","31|KeyFob":"access.KeyFob","30|KeyFob":"access.KeyFob"},"powertrain":{"idle":850,"redline":6500,"ratios":[5.25,3.03,1.95,1.46,1.22,1,0.81,0.67],"reverse":4,"finalDrive":2.8,"efficiency":0.84,"wheelInertia":1.8,"torqueCurve":[[850,140],[1500,260],[2000,350],[3000,450],[4500,450],[5500,390],[6500,300],[6800,0]]},"handleCandidates":[{"id":"n60p0f17341","assembly":"Static","triangles":42,"bounds":[[0.716386,0.956425,-0.544764],[0.737961,0.972327,-0.526239]]},{"id":"n60p0f19356","assembly":"Static","triangles":42,"bounds":[[-0.737961,0.956425,-0.544764],[-0.716386,0.972327,-0.526239]]},{"id":"n60p0f28786","assembly":"Static","triangles":6,"bounds":[[0.71336,0.956425,-0.538124],[0.736184,0.969502,-0.527821]]},{"id":"n60p0f28792","assembly":"Static","triangles":6,"bounds":[[-0.73632,0.956425,-0.539358],[-0.71336,0.969502,-0.527821]]},{"id":"n60p0f36300","assembly":"Handle_L","triangles":272,"bounds":[[0.827038,0.798217,-0.558365],[0.865968,0.836262,-0.311764]]},{"id":"n60p0f36685","assembly":"Door_L","triangles":29,"bounds":[[0.722213,0.956215,-0.535766],[0.738156,0.972432,-0.520349]]},{"id":"n60p0f36795","assembly":"Door_L","triangles":52,"bounds":[[0.842913,0.811395,-0.541386],[0.859709,0.834352,-0.504508]]},{"id":"n60p0f36847","assembly":"Door_L","triangles":52,"bounds":[[0.843616,0.811815,-0.540834],[0.859571,0.834144,-0.504999]]},{"id":"n60p0f38103","assembly":"Door_L","triangles":154,"bounds":[[0.703491,0.845171,-0.602944],[0.814902,0.972432,-0.48412]]},{"id":"n60p0f38571","assembly":"Handle_R","triangles":272,"bounds":[[-0.865968,0.798217,-0.558365],[-0.827038,0.836262,-0.311764]]},{"id":"n60p0f38896","assembly":"Door_R","triangles":52,"bounds":[[-0.859709,0.811395,-0.541386],[-0.842913,0.834352,-0.504508]]},{"id":"n60p0f38948","assembly":"Door_R","triangles":52,"bounds":[[-0.859571,0.811815,-0.540834],[-0.843616,0.834144,-0.504999]]},{"id":"n60p0f39111","assembly":"Door_R","triangles":29,"bounds":[[-0.738156,0.956215,-0.535766],[-0.722213,0.972432,-0.520349]]},{"id":"n60p0f40498","assembly":"Door_R","triangles":154,"bounds":[[-0.814902,0.845171,-0.602944],[-0.703491,0.972432,-0.48412]]},{"id":"n76p0f24319","assembly":"Door_L","triangles":188,"bounds":[[0.80642,0.747848,-0.564052],[0.841399,0.877403,-0.30473]]},{"id":"n76p0f26092","assembly":"Door_R","triangles":188,"bounds":[[-0.841399,0.747848,-0.564052],[-0.80642,0.877403,-0.30473]]}],"interactionAnchors":{"driverLock":{"role":"LockCylinder","point":[0.882,0.823,-0.523],"axis":[1,0,0]},"keyTip":{"role":"EmergencyKey","point":[0.935,0.823,-0.523],"axis":[-1,0,0]},"remoteGrip":{"role":"KeyFob","point":[1.012,0.823,-0.523]},"driverExteriorGrip":{"role":"Handle_L","point":[0.85,0.817,-0.43]},"passengerExteriorGrip":{"role":"Handle_R","point":[-0.85,0.817,-0.43]},"driverInteriorGrip":{"role":"InteriorRelease_L","point":[0.638,0.816,0.108]},"passengerInteriorGrip":{"role":"InteriorRelease_R","point":[-0.638,0.816,0.108]}},"islandRegions":{"n77p0f0":"paint.FrontUpper","n77p0f623":"paint.FrontUpper","n77p0f637":"paint.FrontUpper","n77p0f651":"paint.FrontUpper","n77p0f655":"paint.FrontLower","n77p0f1369":"paint.Body","n77p0f1420":"paint.Body","n77p0f2251":"paint.Body","n77p0f2253":"paint.Body","n77p0f2255":"paint.Roof","n77p0f3423":"paint.Body","n77p0f3504":"paint.Body","n72p0f0":"interior.Cabin","n72p0f1":"interior.Cabin","n72p0f12":"interior.Cabin","n72p0f24":"interior.Cabin","n72p0f86":"interior.Cabin","n72p0f146":"interior.Cabin","n72p0f158":"interior.Cabin","n72p0f170":"interior.Cabin","n72p0f232":"interior.Cabin","n72p0f292":"interior.Cabin","n72p0f293":"interior.Cabin","n72p0f339":"interior.Cabin","n72p0f387":"interior.Cabin","n72p0f433":"interior.Cabin","n72p0f463":"interior.Cabin","n72p0f519":"interior.Cabin","n72p0f537":"interior.Cabin","n72p0f567":"interior.Cabin","n72p0f585":"interior.Cabin","n72p0f601":"interior.Cabin","n72p0f625":"interior.Cabin","n72p0f627":"interior.Cabin","n72p0f649":"interior.Cabin","n72p0f651":"interior.Cabin","n72p0f675":"interior.Cabin","n72p0f677":"interior.Cabin","n72p0f745":"interior.Cabin","n72p0f771":"interior.Cabin","n72p0f797":"interior.Cabin","n72p0f825":"interior.Cabin","n72p0f853":"interior.Cabin","n72p0f877":"interior.Cabin","n72p0f901":"interior.Seat_L","n72p0f909":"interior.Seat_L","n72p0f917":"interior.Seat_L","n72p0f969":"interior.Seat_L","n72p0f985":"interior.Seat_L","n72p0f1001":"interior.Seat_L","n72p0f1107":"interior.Seat_L","n72p0f1253":"interior.Seat_L","n72p0f1309":"interior.Seat_L","n72p0f1377":"interior.Cabin","n72p0f1484":"interior.Cabin","n72p0f1543":"interior.Cabin","n72p0f1579":"interior.Seat_L","n72p0f1616":"interior.Seat_L","n72p0f1639":"interior.Seat_L","n72p0f1645":"interior.Cabin","n72p0f1693":"interior.Cabin","n72p0f1701":"interior.Seat_L","n72p0f1719":"interior.Cabin","n72p0f1738":"interior.Seat_L","n72p0f1758":"interior.Seat_L","n72p0f1778":"interior.Seat_L","n72p0f1991":"interior.Seat_L","n72p0f1992":"interior.Seat_L","n72p0f1993":"interior.Seat_L","n72p0f2007":"interior.Seat_L","n72p0f2216":"interior.Seat_L","n72p0f2248":"interior.Seat_L","n72p0f2301":"interior.Seat_L","n72p0f2333":"interior.Seat_L","n72p0f2388":"interior.Seat_L","n72p0f2396":"interior.Seat_L","n72p0f2406":"interior.Seat_L","n72p0f2423":"interior.Seat_L","n72p0f2440":"interior.Seat_L","n72p0f2466":"interior.Seat_L","n72p0f2492":"interior.Seat_L","n72p0f2518":"interior.Seat_L","n72p0f2544":"interior.Seat_L","n72p0f2974":"interior.Seat_L","n72p0f2990":"interior.Seat_L","n72p0f3006":"interior.Seat_L","n72p0f3120":"interior.Seat_L","n72p0f3172":"interior.Seat_L","n72p0f3230":"interior.Seat_L","n72p0f3356":"interior.Seat_L","n72p0f3432":"interior.Seat_L","n72p0f3456":"interior.Seat_L","n72p0f3466":"interior.Seat_L","n72p0f3476":"interior.Seat_L","n72p0f3485":"interior.Seat_L","n72p0f3515":"interior.Seat_L","n72p0f3545":"interior.Seat_L","n72p0f3569":"interior.Seat_L","n72p0f3593":"interior.Seat_L","n72p0f3604":"interior.Seat_L","n72p0f3726":"interior.Seat_L","n72p0f3918":"interior.Cabin","n72p0f3919":"interior.Cabin","n72p0f3938":"interior.Cabin","n72p0f3962":"interior.Cabin","n72p0f4032":"interior.Cabin","n72p0f4058":"interior.Cabin","n72p0f4086":"interior.Cabin","n72p0f4112":"interior.Cabin","n72p0f4140":"interior.Cabin","n72p0f4170":"interior.Cabin","n72p0f4260":"interior.Cabin","n72p0f4306":"interior.Cabin","n72p0f4354":"interior.Cabin","n72p0f4386":"interior.Cabin","n72p0f4432":"interior.Seat_R","n72p0f4448":"interior.Seat_R","n72p0f4509":"interior.Seat_R","n72p0f4531":"interior.Seat_R","n72p0f4628":"interior.Seat_R","n72p0f4652":"interior.Seat_R","n72p0f4660":"interior.Seat_R","n72p0f4668":"interior.Seat_R","n72p0f4677":"interior.Seat_R","n72p0f4707":"interior.Seat_R","n72p0f4737":"interior.Seat_R","n72p0f4746":"interior.Seat_R","n72p0f4752":"interior.Cabin","n72p0f4800":"interior.Cabin","n72p0f4837":"interior.Seat_R","n72p0f4858":"interior.Seat_R","n72p0f5071":"interior.Seat_R","n72p0f5072":"interior.Seat_R","n72p0f5073":"interior.Seat_R","n72p0f5087":"interior.Seat_R","n72p0f5107":"interior.Seat_R","n72p0f5127":"interior.Cabin","n72p0f5143":"interior.Seat_R","n72p0f5161":"interior.Seat_R","n72p0f5297":"interior.Seat_R","n72p0f5329":"interior.Seat_R","n72p0f5382":"interior.Seat_R","n72p0f5414":"interior.Seat_R","n72p0f5532":"interior.Seat_R","n72p0f5540":"interior.Seat_R","n72p0f5548":"interior.Seat_R","n72p0f5565":"interior.Seat_R","n72p0f5582":"interior.Seat_R","n72p0f5608":"interior.Seat_R","n72p0f5634":"interior.Seat_R","n72p0f5660":"interior.Seat_R","n72p0f5686":"interior.Cabin","n72p0f5798":"interior.Cabin","n72p0f5852":"interior.Cabin","n72p0f5888":"interior.Cabin","n72p0f5912":"interior.Cabin","n72p0f5936":"interior.Cabin","n72p0f5938":"interior.Cabin","n72p0f5940":"interior.Cabin","n72p0f5962":"interior.Cabin","n72p0f5986":"interior.Cabin","n72p0f5988":"interior.Seat_R","n72p0f6094":"interior.Seat_R","n72p0f6239":"interior.Seat_R","n72p0f6295":"interior.Seat_R","n72p0f6361":"interior.Seat_R","n72p0f6369":"interior.Seat_R","n72p0f6377":"interior.Seat_R","n72p0f6429":"interior.Seat_R","n72p0f6445":"interior.Seat_R","n72p0f6464":"interior.Seat_R","n72p0f6480":"interior.Seat_R","n72p0f6504":"interior.Seat_R","n72p0f6520":"interior.Seat_R","n72p0f6544":"interior.Seat_R","n72p0f6974":"interior.Seat_R","n72p0f7061":"interior.Seat_R","n72p0f7087":"interior.Seat_R","n72p0f7113":"interior.Seat_R","n72p0f7119":"interior.Seat_R","n72p0f7125":"interior.Seat_R","n72p0f7169":"interior.Seat_R","n72p0f7185":"interior.Seat_R","n72p0f7202":"interior.Seat_R","n72p0f7325":"interior.Seat_R","n72p0f7452":"interior.Seat_R","n72p0f7458":"interior.Seat_R","n72p0f7464":"interior.Seat_R","n72p0f7490":"interior.Seat_R","n72p0f7516":"interior.Cabin","n72p0f7535":"interior.Cabin","n72p0f7577":"interior.Cabin","n72p0f7579":"interior.Cabin","n72p0f7581":"interior.Cabin","n72p0f7583":"interior.Cabin","n72p0f7585":"interior.Cabin","n72p0f7587":"interior.Cabin","n72p0f7589":"interior.Cabin","n72p0f7591":"interior.Cabin","n72p0f7625":"interior.Cabin","n72p0f7649":"interior.Cabin","n72p0f7659":"interior.Cabin","n72p0f7661":"interior.Cabin","n72p0f7663":"interior.Cabin","n72p0f7692":"interior.Cabin","n72p0f7696":"interior.Cabin","n72p0f7700":"interior.Cabin","n72p0f7768":"interior.Cabin","n72p0f7770":"interior.Cabin","n72p0f7772":"interior.Cabin","n72p0f7792":"interior.Cabin","n72p0f7812":"interior.Cabin","n72p0f7832":"interior.Cabin","n72p0f7852":"interior.Cabin","n72p0f7872":"interior.Cabin","n72p0f7892":"interior.Cabin","n72p0f7912":"interior.Cabin","n72p0f7932":"interior.Cabin","n72p0f7952":"interior.Cabin","n72p0f7972":"interior.Cabin","n72p0f7992":"interior.Cabin","n72p0f8012":"interior.Cabin","n72p0f8040":"interior.Cabin","n72p0f8054":"interior.Cabin","n72p0f8056":"interior.Cabin","n72p0f8084":"interior.Cabin","n72p0f8144":"interior.Cabin","n72p0f8166":"interior.Cabin","n72p0f8215":"interior.Cabin","n72p0f8239":"interior.Cabin","n72p0f8249":"interior.Cabin","n72p0f8277":"interior.Cabin","n72p0f8279":"interior.Cabin","n72p0f8281":"interior.Cabin","n72p0f8283":"interior.Cabin","n72p0f8285":"interior.Cabin","n72p0f8287":"interior.Cabin","n72p0f8289":"interior.Cabin","n72p0f8291":"interior.Cabin","n72p0f8293":"interior.Cabin","n72p0f8295":"interior.Cabin","n72p0f8297":"interior.Cabin","n72p0f8299":"interior.Cabin","n72p0f8301":"interior.Cabin","n72p0f8303":"interior.Cabin","n72p0f8305":"interior.Cabin","n72p0f8307":"interior.Cabin","n72p0f8309":"interior.Cabin","n72p0f8340":"interior.Cabin","n72p0f8342":"interior.Cabin","n72p0f8344":"interior.Cabin","n72p0f8346":"interior.Cabin","n72p0f8348":"interior.Cabin","n72p0f8350":"interior.Cabin","n72p0f8378":"interior.Cabin","n72p0f8392":"interior.Cabin","n72p0f8396":"interior.Cabin","n72p0f8398":"interior.Cabin","n72p0f8400":"interior.Cabin","n72p0f8402":"interior.Cabin","n72p0f8404":"interior.Cabin","n72p0f8436":"interior.Cabin","n72p0f8468":"interior.Cabin","n72p0f8500":"interior.Cabin","n72p0f8532":"interior.Cabin","n72p0f8564":"interior.Cabin","n72p0f8596":"interior.Cabin","n72p0f8632":"interior.Cabin","n72p0f8659":"interior.Cabin","n72p0f8686":"interior.Cabin","n72p0f8722":"interior.Cabin","n72p0f8800":"interior.Cabin","n72p0f8828":"interior.Cabin","n72p0f8840":"interior.Cabin","n72p0f8854":"interior.Cabin","n72p0f8886":"interior.Cabin","n72p0f8918":"interior.Cabin","n72p0f9006":"interior.Cabin","n72p0f9034":"interior.Cabin","n72p0f9112":"interior.Cabin","n72p0f9140":"interior.Cabin","n72p0f9152":"interior.Cabin","n72p0f9160":"interior.Cabin","n72p0f9168":"interior.Cabin","n72p0f9180":"interior.Cabin","n72p0f9190":"interior.Cabin","n72p0f9210":"interior.Cabin","n72p0f9238":"interior.Cabin","n72p0f9258":"interior.Cabin","n72p0f9268":"interior.Cabin","n72p0f9279":"interior.Cabin","n72p0f9302":"interior.Cabin","n72p0f9313":"interior.Cabin","n72p0f9336":"interior.Cabin","n72p0f9346":"interior.Cabin","n72p0f9366":"interior.Cabin","n72p0f9386":"interior.Cabin","n72p0f9396":"interior.Cabin","n72p0f9424":"interior.Cabin","n72p0f9436":"interior.Cabin","n72p0f9446":"interior.Cabin","n72p0f9470":"interior.Cabin","n72p0f9494":"interior.Cabin","n72p0f9519":"interior.Cabin","n72p0f9544":"interior.Cabin","n72p0f9572":"interior.Cabin","n72p0f9597":"interior.Cabin","n72p0f9607":"interior.Cabin","n72p0f9621":"interior.Cabin","n72p0f9653":"interior.Cabin","n72p0f9677":"interior.Cabin","n72p0f9701":"interior.Cabin","n72p0f9726":"interior.Cabin","n72p0f9751":"interior.Cabin","n72p0f9779":"interior.Cabin","n72p0f9804":"interior.Cabin","n72p0f9814":"interior.Cabin","n72p0f9824":"interior.Cabin","n72p0f9843":"interior.Cabin","n72p0f9885":"interior.Cabin","n72p0f9953":"interior.Cabin","n72p0f10009":"interior.Cabin","n72p0f10021":"interior.Cabin","n72p0f10041":"interior.Cabin","n72p0f10099":"interior.Cabin","n72p0f10181":"interior.Cabin","n72p0f10209":"interior.Cabin","n72p0f10221":"interior.Cabin","n72p0f10251":"interior.Cabin","n72p0f10279":"interior.Cabin","n72p0f10307":"interior.Cabin","n72p0f10343":"interior.Cabin","n72p0f10381":"interior.Cabin","n72p0f10545":"interior.Cabin","n72p0f10571":"interior.Cabin","n72p0f10573":"interior.Cabin","n72p0f10575":"interior.Cabin","n72p0f10577":"interior.Cabin","n72p0f10579":"interior.Cabin","n72p0f10581":"interior.Cabin","n72p0f10583":"interior.Cabin","n72p0f10585":"interior.Cabin","n72p0f10597":"interior.Cabin","n72p0f10609":"interior.Cabin","n72p0f10621":"interior.Cabin","n72p0f10633":"interior.Cabin","n72p0f10645":"interior.Cabin","n72p0f10657":"interior.Cabin","n72p0f10689":"interior.Cabin","n72p0f10717":"interior.Cabin","n72p0f10719":"interior.Cabin","n72p0f10723":"interior.Cabin","n72p0f10725":"interior.Cabin","n72p0f10727":"interior.Cabin","n72p0f10729":"interior.Cabin","n72p0f10731":"interior.Cabin","n72p0f10733":"interior.Cabin","n72p0f10735":"interior.Cabin","n72p0f10737":"interior.Cabin","n72p0f10739":"interior.Cabin","n72p0f10741":"interior.Cabin","n72p0f10743":"interior.Cabin","n72p0f10745":"interior.Cabin","n72p0f10747":"interior.Cabin","n72p0f10749":"interior.Cabin","n72p0f10751":"interior.Cabin","n72p0f10753":"interior.Cabin","n72p0f10755":"interior.Cabin","n72p0f10759":"interior.Cabin","n72p0f10761":"interior.Cabin","n72p0f10841":"interior.Cabin","n72p0f10961":"interior.Cabin","n72p0f11022":"interior.Cabin","n72p0f11150":"interior.Cabin","n72p0f11152":"interior.Cabin","n72p0f11154":"interior.Cabin","n72p0f11194":"interior.Cabin","n72p0f11212":"interior.Cabin","n72p0f11252":"interior.Cabin","n72p0f11304":"interior.Cabin","n72p0f11308":"interior.Cabin","n72p0f11376":"interior.Cabin","n72p0f11437":"interior.Cabin","n72p0f11565":"interior.Cabin","n72p0f11645":"interior.Cabin","n72p0f11765":"interior.Cabin","n72p0f11793":"interior.Cabin","n72p0f11853":"interior.Cabin","n72p0f11875":"interior.Cabin","n72p0f11924":"interior.Cabin","n72p0f11972":"interior.Cabin","n72p0f12020":"interior.Cabin","n72p0f12068":"interior.Cabin","n72p0f12116":"interior.Cabin","n72p0f12164":"interior.Cabin","n72p0f12212":"interior.Cabin","n72p0f12260":"interior.Cabin","n72p0f12308":"interior.Cabin","n72p0f12324":"interior.Cabin","n72p0f12326":"interior.Cabin","n72p0f12328":"interior.Cabin","n72p0f12336":"interior.Cabin","n72p0f12344":"interior.Cabin","n72p0f12346":"interior.Cabin","n72p0f12354":"interior.Cabin","n72p0f12362":"interior.Cabin","n72p0f12444":"interior.Cabin","n72p0f12453":"interior.Cabin","n72p0f12464":"interior.Cabin","n72p0f12466":"interior.Cabin","n72p0f12480":"interior.Cabin","n72p0f12501":"interior.Cabin","n72p0f12622":"interior.Cabin","n72p0f13036":"interior.Cabin","n72p0f13087":"interior.Cabin","n72p0f13171":"interior.Cabin","n72p0f13189":"interior.Cabin","n72p0f13205":"interior.Cabin","n72p0f13221":"interior.Cabin","n72p0f13608":"interior.Cabin","n72p0f13659":"interior.Cabin","n72p0f13770":"interior.Cabin","n72p0f13786":"interior.Cabin","n72p0f13804":"interior.Cabin","n72p0f13820":"interior.Cabin","n72p0f13968":"interior.Cabin","n72p0f14108":"interior.Cabin","n72p0f14184":"interior.Cabin","n72p0f14186":"interior.Cabin","n72p0f14202":"interior.Cabin","n72p0f14220":"interior.Cabin","n72p0f14289":"interior.Cabin","n72p0f14343":"interior.Cabin","n72p0f14382":"interior.Cabin","n72p0f14398":"interior.Cabin","n72p0f14421":"interior.Cabin","n72p0f14445":"interior.Cabin","n72p0f14497":"interior.Cabin","n72p0f14729":"interior.Cabin","n72p0f14753":"interior.Cabin","n72p0f14768":"interior.Cabin","n72p0f14816":"interior.Cabin","n72p0f14866":"interior.Cabin","n72p0f14896":"interior.Cabin","n72p0f15097":"interior.Cabin","n72p0f15119":"interior.Cabin","n72p0f15141":"interior.Cabin","n72p0f15163":"interior.Cabin","n72p0f15413":"interior.Cabin","n72p0f15453":"interior.Cabin","n72p0f15493":"interior.Cabin","n72p0f15521":"interior.Cabin","n72p0f15522":"interior.Cabin","n72p0f15523":"interior.Cabin","n72p0f15591":"interior.Cabin","n72p0f15592":"interior.Cabin","n72p0f15593":"interior.Cabin","n72p0f15661":"interior.Cabin","n72p0f15676":"interior.Cabin","n72p0f15815":"interior.Cabin","n72p0f15872":"interior.Cabin","n72p0f15890":"interior.Cabin","n72p0f16108":"interior.Cabin","n72p0f16276":"interior.Cabin","n72p0f16304":"interior.Cabin","n72p0f16370":"interior.Cabin","n72p0f16398":"interior.Cabin","n72p0f16460":"interior.Cabin","n72p0f16464":"interior.Cabin","n72p0f16468":"interior.Cabin","n72p0f16725":"interior.Cabin","n72p0f16865":"interior.Cabin","n72p0f17009":"interior.Cabin","n72p0f17223":"interior.Cabin","n72p0f17241":"interior.Cabin","n72p0f17305":"interior.Cabin","n72p0f17323":"interior.Cabin","n72p0f17365":"interior.Cabin","n72p0f17407":"interior.Cabin","n72p0f17421":"interior.Cabin","n72p0f17435":"interior.Cabin","n72p0f17455":"interior.Cabin","n72p0f17707":"interior.Cabin","n72p0f17729":"interior.Cabin","n72p0f17751":"interior.Cabin","n72p0f17754":"interior.Cabin","n72p0f17960":"interior.Cabin","n72p0f17978":"interior.Cabin","n72p0f17997":"interior.Cabin","n72p0f18013":"interior.Cabin","n72p0f18032":"interior.Cabin","n72p0f18041":"interior.Cabin","n72p0f18055":"interior.Cabin","n72p0f18064":"interior.Cabin","n72p0f18209":"interior.Cabin","n72p0f18578":"interior.Cabin","n72p0f18662":"interior.Cabin","n72p0f18814":"interior.Cabin","n72p0f18884":"interior.Cabin","n72p0f19064":"interior.Cabin","n72p0f19112":"interior.Cabin","n72p0f19174":"interior.Cabin","n72p0f19226":"interior.Cabin","n72p0f19250":"interior.Cabin","n72p0f19290":"interior.Cabin","n72p0f19314":"interior.Cabin","n72p0f19338":"interior.Cabin","n72p0f19386":"interior.Cabin","n72p0f19592":"interior.Cabin","n72p0f19600":"interior.Cabin","n72p0f19608":"interior.Cabin","n72p0f19692":"interior.Cabin","n72p0f19856":"interior.Cabin","n72p0f19876":"interior.Cabin","n72p0f19902":"interior.Cabin","n72p0f19956":"interior.Cabin","n72p0f20010":"interior.Cabin","n72p0f20036":"interior.Cabin","n72p0f20060":"interior.Cabin","n72p0f20120":"interior.Cabin","n72p0f20172":"interior.Cabin","n72p0f20224":"interior.Cabin","n72p0f20296":"interior.Cabin","n72p0f20320":"interior.Cabin","n72p0f20354":"interior.Cabin","n72p0f20366":"interior.CenterConsole","n72p0f20386":"interior.CenterConsole","n72p0f20712":"interior.Cabin","n72p0f20772":"interior.Cabin","n72p0f20798":"interior.Cabin","n72p0f20819":"interior.Cabin","n72p0f20884":"interior.Instruments","n72p0f20956":"interior.Instruments","n72p0f21474":"interior.Instruments","n72p0f21480":"interior.Instruments","n72p0f21486":"interior.Instruments","n72p0f21496":"interior.Cabin","n72p0f21536":"interior.DashboardInset","n72p0f21878":"interior.Cabin","n72p0f21980":"interior.Cabin","n72p0f21992":"interior.Cabin","n72p0f22506":"interior.Cabin","n72p0f22566":"interior.Cabin","n72p0f22654":"interior.Cabin","n72p0f22688":"interior.Cabin","n72p0f22742":"interior.Cabin","n72p0f22766":"interior.Cabin","n72p0f22790":"interior.Cabin","n72p0f22999":"interior.Cabin","n72p0f23012":"interior.Cabin","n72p0f23092":"interior.Cabin","n72p0f23156":"interior.Cabin","n72p0f23186":"interior.Cabin","n72p0f23314":"interior.Cabin","n72p0f23318":"interior.Cabin","n72p0f23330":"interior.Cabin","n72p0f23342":"interior.Cabin","n72p0f23354":"interior.Cabin","n72p0f23366":"interior.Cabin","n72p0f23378":"interior.Cabin","n72p0f23390":"interior.Cabin","n72p0f23398":"interior.Cabin","n72p0f23414":"interior.Cabin","n72p0f23422":"interior.Cabin","n72p0f23438":"interior.Cabin","n72p0f23447":"interior.Cabin","n72p0f23455":"interior.Cabin","n72p0f23476":"interior.Cabin","n72p0f23499":"interior.Cabin","n72p0f23507":"interior.Cabin","n72p0f23921":"interior.Cabin","n72p0f23941":"interior.Cabin","n72p0f23946":"interior.Cabin","n72p0f23967":"interior.Cabin","n72p0f23981":"interior.Cabin","n72p0f23983":"interior.Cabin","n72p0f24035":"interior.Cabin","n72p0f24037":"interior.Cabin","n72p0f24385":"interior.Cabin","n72p0f24455":"interior.Cabin","n72p0f24535":"interior.Cabin","n72p0f24808":"interior.Cabin","n72p0f24850":"interior.Cabin","n72p0f24892":"interior.Cabin","n72p0f24906":"interior.Cabin","n72p0f24920":"interior.Cabin","n72p0f24968":"interior.Cabin","n72p0f24980":"interior.Cabin","n72p0f24992":"interior.Cabin","n72p0f25004":"interior.Cabin","n72p0f25016":"interior.Cabin","n72p0f25028":"interior.Cabin","n72p0f25040":"interior.Cabin","n72p0f25048":"interior.Cabin","n72p0f25064":"interior.Cabin","n72p0f25072":"interior.Cabin","n72p0f25111":"interior.Cabin","n72p0f25129":"interior.Cabin","n72p0f25197":"interior.Cabin","n72p0f25202":"interior.Cabin","n72p0f25207":"interior.Cabin","n72p0f25537":"interior.Cabin","n72p0f25545":"interior.Cabin","n72p0f25596":"interior.Cabin","n72p0f25608":"interior.Cabin","n72p0f25636":"interior.Cabin","n72p0f25651":"interior.Cabin","n72p0f25721":"interior.Cabin","n72p0f25802":"interior.Cabin","n72p0f25812":"interior.Cabin","n72p0f25860":"interior.Cabin","n72p0f25880":"interior.Cabin","n72p0f25900":"interior.Cabin","n72p0f25914":"interior.Cabin","n72p0f25986":"interior.Cabin","n72p0f26106":"interior.Cabin","n72p0f26114":"interior.Cabin","n72p0f26122":"interior.Cabin","n72p0f26136":"interior.Cabin","n72p0f26148":"interior.Cabin","n72p0f26160":"interior.Cabin","n72p0f26172":"interior.Cabin","n72p0f26266":"interior.Cabin","n72p0f26278":"interior.Cabin","n72p0f26290":"interior.Cabin","n72p0f26374":"interior.Cabin","n72p0f26444":"interior.Cabin","n72p0f26454":"interior.Cabin","n72p0f26464":"interior.Cabin","n72p0f26475":"interior.Cabin","n72p0f26483":"interior.Cabin","n72p0f26491":"interior.Cabin","n72p0f26502":"interior.Cabin","n72p0f26512":"interior.Cabin","n72p0f26522":"interior.Cabin","n72p0f26528":"interior.Cabin","n72p0f26596":"interior.Cabin","n72p0f26601":"interior.Cabin","n72p0f26606":"interior.Cabin","n72p0f26694":"interior.Cabin","n72p0f26758":"interior.Cabin","n72p0f26788":"interior.Cabin","n72p0f26802":"interior.Cabin","n72p0f26829":"interior.Cabin","n72p0f26842":"interior.Cabin","n72p0f26856":"interior.Cabin","n72p0f26858":"interior.Cabin","n72p0f26864":"interior.Cabin","n72p0f26893":"interior.Cabin","n72p0f26929":"interior.Cabin","n72p0f26986":"interior.Cabin","n72p0f27054":"interior.Cabin","n72p0f27082":"interior.Cabin","n72p0f27110":"interior.Cabin","n72p0f27138":"interior.Cabin","n72p0f27306":"interior.Cabin","n72p0f27524":"interior.Cabin","n72p0f27714":"interior.Cabin","n72p0f27730":"interior.Cabin","n72p0f27736":"interior.Cabin","n72p0f27806":"interior.Cabin","n72p0f27860":"interior.Cabin","n72p0f27866":"interior.Cabin","n72p0f27890":"interior.Cabin","n72p0f27914":"interior.Cabin","n72p0f27921":"interior.Cabin","n72p0f28012":"interior.Cabin","n72p0f28064":"interior.Cabin","n72p0f28337":"interior.Cabin","n72p0f28667":"interior.Cabin","n72p0f28928":"interior.Cabin","n72p0f28966":"interior.Cabin","n72p0f28985":"interior.Cabin","n72p0f29023":"interior.Cabin","n72p0f29042":"interior.Cabin","n72p0f29078":"interior.Cabin","n72p0f29096":"interior.Cabin","n72p0f29132":"interior.Cabin","n72p0f29222":"interior.Cabin","n72p0f29306":"interior.Cabin","n72p0f29308":"interior.Cabin","n72p0f29312":"interior.Cabin","n72p0f29315":"interior.Cabin","n72p0f29318":"interior.Cabin","n72p0f29320":"interior.Cabin","n72p0f29324":"interior.Cabin","n72p0f29327":"interior.Cabin","n72p0f29330":"interior.Cabin","n72p0f29362":"interior.Cabin","n72p0f29378":"interior.Cabin","n72p0f29583":"interior.Cabin","n72p0f29753":"interior.Cabin","n72p0f29880":"interior.Cabin","n72p0f30426":"interior.Cabin","n72p0f30484":"interior.Cabin","n72p0f30488":"interior.Cabin","n72p0f30525":"interior.Cabin","n72p0f30969":"interior.Cabin","n72p0f31254":"interior.Cabin","n72p0f31262":"interior.Cabin","n72p0f32786":"interior.Cabin","n72p0f32877":"interior.CenterConsole","n72p0f33561":"interior.Cabin","n72p0f33567":"interior.Cabin","n72p0f34120":"interior.Cabin","n72p0f34247":"interior.Cabin","n72p0f34277":"interior.Cabin","n72p0f34301":"interior.Cabin","n72p0f34381":"interior.Cabin","n72p0f34411":"interior.Cabin","n72p0f34435":"interior.Cabin","n72p0f34515":"interior.Cabin","n72p0f34713":"interior.Cabin","n72p0f34930":"interior.Cabin","n72p0f34932":"interior.Cabin","n72p0f35130":"interior.Cabin","n72p0f35347":"interior.Cabin","n72p0f35503":"interior.Cabin","n72p0f35631":"interior.Cabin","n72p0f35807":"interior.Cabin","n72p0f35831":"interior.Cabin","n72p0f35943":"interior.Cabin","n72p0f35983":"interior.Cabin","n72p0f36055":"interior.Cabin","n72p0f37107":"interior.Cabin","n72p0f37303":"interior.Cabin","n72p0f37305":"interior.Cabin","n72p0f37307":"interior.Cabin","n72p0f37340":"interior.Cabin","n72p0f37373":"interior.Cabin","n72p0f37409":"interior.Cabin","n72p0f37627":"interior.Cabin","n72p0f37875":"interior.Cabin","n72p0f37883":"interior.CenterConsole","n72p0f38027":"interior.CenterConsole","n72p0f38069":"interior.CenterConsole","n72p0f38120":"interior.CenterConsole","n72p0f38162":"interior.CenterConsole","n72p0f38209":"interior.CenterConsole","n72p0f39806":"interior.Cabin","n72p0f39812":"interior.Cabin","n72p0f39818":"interior.Cabin","n72p0f39824":"interior.Cabin","n72p0f39930":"interior.Cabin","n72p0f40024":"interior.Cabin","n72p0f40054":"interior.Cabin","n72p0f40056":"interior.Cabin","n72p0f40098":"interior.Cabin","n72p0f40102":"interior.Cabin","n72p0f40446":"interior.Cabin","n72p0f40448":"interior.Cabin","n72p0f40450":"interior.Cabin","n72p0f40452":"interior.Cabin","n72p0f43848":"interior.Cabin","n72p0f43850":"interior.Cabin","n73p0f0":"interior.SeatAccent_L","n73p0f72":"interior.SeatAccent_L","n73p0f119":"interior.SeatAccent_L","n73p0f151":"interior.Cabin","n73p0f179":"interior.Cabin","n73p0f207":"interior.SeatAccent_R","n73p0f279":"interior.SeatAccent_R","n73p0f326":"interior.SeatAccent_R","n73p0f358":"interior.Cabin","n73p0f384":"interior.Cabin","n73p0f410":"interior.Cabin","n73p0f418":"interior.Cabin","n73p0f426":"interior.Cabin","n73p0f434":"interior.Cabin","n73p0f442":"interior.Footwell_L","n73p0f524":"interior.Footwell_R","n73p0f570":"interior.Cabin","n73p0f598":"interior.Cabin","n73p0f626":"interior.InstrumentAccent","n73p0f664":"interior.InstrumentAccent","n48p0f0":"interior.SeatInsert_L","n48p0f1":"interior.SeatInsert_L","n48p0f166":"interior.SeatInsert_L","n48p0f274":"interior.SeatInsert_R","n48p0f382":"interior.SeatInsert_R","n76p0f1120":"paint.BodySecondary","n76p0f1559":"paint.BodySecondary","n76p0f1998":"paint.FrontBumper","n76p0f3850":"paint.BodySecondary","n76p0f4101":"paint.BodySecondary","n76p0f4352":"paint.BodySecondary","n76p0f4426":"paint.BodySecondary","n76p0f4482":"paint.BodySecondary","n76p0f4730":"paint.BodySecondary","n76p0f5227":"paint.BodySecondary","n76p0f5397":"paint.BodySecondary","n76p0f5711":"paint.BodySecondary","n76p0f6003":"paint.BodySecondary","n76p0f6334":"paint.BodySecondary","n76p0f6989":"paint.BodySecondary","n76p0f7245":"paint.BodySecondary","n76p0f7824":"paint.BodySecondary","n76p0f8031":"paint.BodySecondary","n76p0f8111":"paint.BodySecondary","n76p0f8318":"paint.BodySecondary","n76p0f8398":"paint.BodySecondary","n76p0f8433":"paint.BodySecondary","n76p0f8445":"paint.BodySecondary","n76p0f8452":"paint.BodySecondary","n76p0f8460":"paint.BodySecondary","n76p0f8466":"paint.BodySecondary","n76p0f8479":"paint.BodySecondary","n76p0f8483":"paint.BodySecondary","n76p0f8509":"paint.BodySecondary","n76p0f8510":"paint.BodySecondary","n76p0f8528":"paint.BodySecondary","n76p0f8534":"paint.BodySecondary","n76p0f8552":"paint.BodySecondary","n76p0f8562":"paint.BodySecondary","n76p0f8574":"paint.BodySecondary","n76p0f8578":"paint.BodySecondary","n76p0f8582":"paint.BodySecondary","n76p0f8594":"paint.BodySecondary","n76p0f8598":"paint.BodySecondary","n76p0f8604":"paint.BodySecondary","n76p0f8612":"paint.BodySecondary","n76p0f8622":"paint.BodySecondary","n76p0f8632":"paint.BodySecondary","n76p0f8652":"paint.BodySecondary","n76p0f8654":"paint.BodySecondary","n76p0f8658":"paint.BodySecondary","n76p0f8670":"paint.BodySecondary","n76p0f8686":"paint.BodySecondary","n76p0f8704":"paint.BodySecondary","n76p0f8710":"paint.BodySecondary","n76p0f8732":"paint.BodySecondary","n76p0f8757":"paint.BodySecondary","n76p0f8769":"paint.BodySecondary","n76p0f8776":"paint.BodySecondary","n76p0f8784":"paint.BodySecondary","n76p0f8790":"paint.BodySecondary","n76p0f8813":"paint.BodySecondary","n76p0f8817":"paint.BodySecondary","n76p0f8851":"paint.BodySecondary","n76p0f8852":"paint.BodySecondary","n76p0f8857":"paint.BodySecondary","n76p0f8868":"paint.BodySecondary","n76p0f8886":"paint.BodySecondary","n76p0f8896":"paint.BodySecondary","n76p0f8908":"paint.BodySecondary","n76p0f8912":"paint.BodySecondary","n76p0f8916":"paint.BodySecondary","n76p0f8928":"paint.BodySecondary","n76p0f8932":"paint.BodySecondary","n76p0f8938":"paint.BodySecondary","n76p0f8946":"paint.BodySecondary","n76p0f8956":"paint.BodySecondary","n76p0f8966":"paint.BodySecondary","n76p0f8988":"paint.BodySecondary","n76p0f8990":"paint.BodySecondary","n76p0f8994":"paint.BodySecondary","n76p0f9006":"paint.BodySecondary","n76p0f9022":"paint.BodySecondary","n76p0f9038":"paint.BodySecondary","n76p0f9044":"paint.BodySecondary","n76p0f9066":"paint.BodySecondary","n76p0f9118":"paint.BodySecondary","n76p0f9143":"paint.BodySecondary","n76p0f9168":"paint.BodySecondary","n76p0f9220":"paint.BodySecondary","n76p0f9244":"paint.BodySecondary","n76p0f9268":"paint.BodySecondary","n76p0f9280":"paint.BodySecondary","n76p0f9292":"paint.BodySecondary","n76p0f9316":"paint.BodySecondary","n76p0f9340":"paint.BodySecondary","n76p0f9789":"paint.BodySecondary","n76p0f10238":"paint.BodySecondary","n76p0f10766":"paint.BodySecondary","n76p0f11146":"paint.BodySecondary","n76p0f11526":"paint.BodySecondary","n76p0f11564":"paint.BodySecondary","n76p0f11602":"paint.BodySecondary","n76p0f11753":"paint.BodySecondary","n76p0f11904":"paint.BodySecondary","n76p0f11918":"paint.BodySecondary","n76p0f11932":"paint.BodySecondary","n76p0f11964":"paint.BodySecondary","n76p0f11978":"paint.BodySecondary","n76p0f11992":"paint.BodySecondary","n76p0f14492":"paint.BodySecondary","n76p0f14508":"paint.BodySecondary","n76p0f14522":"paint.BodySecondary","n76p0f14544":"paint.BodySecondary","n76p0f14562":"paint.BodySecondary","n76p0f14566":"paint.BodySecondary","n76p0f14570":"paint.BodySecondary","n76p0f14578":"paint.BodySecondary","n76p0f14592":"paint.BodySecondary","n76p0f14608":"paint.BodySecondary","n76p0f14632":"paint.BodySecondary","n76p0f14656":"paint.BodySecondary","n76p0f14680":"paint.BodySecondary","n76p0f14690":"paint.BodySecondary","n76p0f14714":"paint.BodySecondary","n76p0f14724":"paint.BodySecondary","n76p0f14748":"paint.BodySecondary","n76p0f14772":"paint.BodySecondary","n76p0f14796":"paint.BodySecondary","n76p0f14810":"paint.BodySecondary","n76p0f14818":"paint.BodySecondary","n76p0f14838":"paint.BodySecondary","n76p0f14858":"paint.BodySecondary","n76p0f14870":"paint.BodySecondary","n76p0f14934":"paint.BodySecondary","n76p0f14942":"paint.BodySecondary","n76p0f14962":"paint.BodySecondary","n76p0f14982":"paint.BodySecondary","n76p0f14998":"paint.BodySecondary","n76p0f15012":"paint.BodySecondary","n76p0f15034":"paint.BodySecondary","n76p0f15052":"paint.BodySecondary","n76p0f15056":"paint.BodySecondary","n76p0f15060":"paint.BodySecondary","n76p0f15068":"paint.BodySecondary","n76p0f15082":"paint.BodySecondary","n76p0f15098":"paint.BodySecondary","n76p0f15122":"paint.BodySecondary","n76p0f15146":"paint.BodySecondary","n76p0f15170":"paint.BodySecondary","n76p0f15180":"paint.BodySecondary","n76p0f15204":"paint.BodySecondary","n76p0f15214":"paint.BodySecondary","n76p0f15238":"paint.BodySecondary","n76p0f15262":"paint.BodySecondary","n76p0f15286":"paint.BodySecondary","n76p0f15300":"paint.BodySecondary","n76p0f15416":"paint.BodySecondary","n76p0f17447":"paint.BodySecondary","n76p0f17449":"paint.BodySecondary","n76p0f17451":"paint.BodySecondary","n76p0f17453":"paint.BodySecondary","n76p0f17455":"paint.BodySecondary","n76p0f17457":"paint.BodySecondary","n76p0f17459":"paint.BodySecondary","n76p0f17465":"paint.BodySecondary","n76p0f17471":"paint.BodySecondary","n76p0f17473":"paint.BodySecondary","n76p0f17475":"paint.BodySecondary","n76p0f17477":"paint.BodySecondary","n76p0f17479":"paint.BodySecondary","n76p0f17481":"paint.BodySecondary","n76p0f17483":"paint.BodySecondary","n76p0f17489":"paint.BodySecondary","n76p0f17495":"paint.BodySecondary","n76p0f17507":"paint.BodySecondary","n76p0f17519":"paint.BodySecondary","n76p0f17531":"paint.BodySecondary","n76p0f17535":"paint.BodySecondary","n76p0f17537":"paint.BodySecondary","n76p0f17539":"paint.BodySecondary","n76p0f17541":"paint.BodySecondary","n76p0f17543":"paint.BodySecondary","n76p0f17545":"paint.BodySecondary","n76p0f17547":"paint.BodySecondary","n76p0f17551":"paint.BodySecondary","n76p0f17563":"paint.BodySecondary","n76p0f17567":"paint.BodySecondary","n76p0f17569":"paint.BodySecondary","n76p0f17571":"paint.BodySecondary","n76p0f17573":"paint.BodySecondary","n76p0f17575":"paint.BodySecondary","n76p0f17577":"paint.BodySecondary","n76p0f17579":"paint.BodySecondary","n76p0f17583":"paint.BodySecondary","n76p0f17596":"paint.BodySecondary","n76p0f17627":"paint.BodySecondary","n76p0f17633":"paint.BodySecondary","n76p0f17647":"paint.BodySecondary","n76p0f17653":"paint.BodySecondary","n76p0f17659":"paint.BodySecondary","n76p0f17673":"paint.BodySecondary","n76p0f17677":"paint.BodySecondary","n76p0f17687":"paint.BodySecondary","n76p0f17731":"paint.BodySecondary","n76p0f17733":"paint.BodySecondary","n76p0f17751":"paint.BodySecondary","n76p0f17791":"paint.BodySecondary","n76p0f17803":"paint.BodySecondary","n76p0f17807":"paint.BodySecondary","n76p0f17809":"paint.BodySecondary","n76p0f17811":"paint.BodySecondary","n76p0f17813":"paint.BodySecondary","n76p0f17815":"paint.BodySecondary","n76p0f17817":"paint.BodySecondary","n76p0f17819":"paint.BodySecondary","n76p0f17823":"paint.BodySecondary","n76p0f17835":"paint.BodySecondary","n76p0f17839":"paint.BodySecondary","n76p0f17841":"paint.BodySecondary","n76p0f17843":"paint.BodySecondary","n76p0f17845":"paint.BodySecondary","n76p0f17847":"paint.BodySecondary","n76p0f17849":"paint.BodySecondary","n76p0f17851":"paint.BodySecondary","n76p0f17855":"paint.BodySecondary","n76p0f17868":"paint.BodySecondary","n76p0f17889":"paint.BodySecondary","n76p0f17895":"paint.BodySecondary","n76p0f17913":"paint.BodySecondary","n76p0f17919":"paint.BodySecondary","n76p0f17925":"paint.BodySecondary","n76p0f17939":"paint.BodySecondary","n76p0f17943":"paint.BodySecondary","n76p0f17953":"paint.BodySecondary","n76p0f17997":"paint.BodySecondary","n76p0f18007":"paint.BodySecondary","n76p0f18023":"paint.BodySecondary","n76p0f18063":"paint.BodySecondary","n76p0f18065":"paint.BodySecondary","n76p0f18067":"paint.BodySecondary","n76p0f18069":"paint.BodySecondary","n76p0f18071":"paint.BodySecondary","n76p0f18073":"paint.BodySecondary","n76p0f18075":"paint.BodySecondary","n76p0f18081":"paint.BodySecondary","n76p0f18087":"paint.BodySecondary","n76p0f18089":"paint.BodySecondary","n76p0f18091":"paint.BodySecondary","n76p0f18093":"paint.BodySecondary","n76p0f18095":"paint.BodySecondary","n76p0f18097":"paint.BodySecondary","n76p0f18099":"paint.BodySecondary","n76p0f18105":"paint.BodySecondary","n76p0f18111":"paint.BodySecondary","n76p0f18133":"paint.BodySecondary","n76p0f18155":"paint.BodySecondary","n76p0f18203":"paint.BodySecondary","n76p0f18225":"paint.BodySecondary","n76p0f18247":"paint.BodySecondary","n76p0f24009":"paint.BodySecondary","n76p0f24049":"paint.BodySecondary","n76p0f25169":"paint.BodySecondary","n76p0f26966":"paint.BodySecondary","n54p0f0":"interior.SeatBelts","n54p0f1":"interior.SeatBelts","n54p0f40":"interior.SeatBelts","n54p0f60":"interior.SeatBelts","n54p0f92":"interior.SeatBelts","n54p0f142":"interior.SeatBelts","n54p0f149":"interior.SeatBelts","n54p0f153":"interior.SeatBelts","n54p0f157":"interior.SeatBelts","n54p0f161":"interior.SeatBelts","n54p0f167":"interior.SeatBelts","n54p0f217":"interior.SeatBelts","n54p0f221":"interior.SeatBelts","n54p0f225":"interior.SeatBelts","n54p0f229":"interior.SeatBelts","n54p0f233":"interior.SeatBelts","n54p0f237":"interior.SeatBelts","n54p0f240":"interior.SeatBelts","n54p0f252":"interior.SeatBelts","n54p0f264":"interior.SeatBelts","n54p0f272":"interior.SeatBelts","n54p0f278":"interior.SeatBelts","n54p0f288":"interior.SeatBelts","n54p0f294":"interior.SeatBelts","n54p0f320":"interior.SeatBelts","n54p0f328":"interior.SeatBelts","n54p0f332":"interior.SeatBelts","n54p0f338":"interior.SeatBelts","n54p0f344":"interior.SeatBelts","n54p0f346":"interior.SeatBelts","n54p0f354":"interior.SeatBelts","n54p0f380":"interior.SeatBelts","n54p0f476":"interior.SeatBelts","n72p0f12368":"interior.BrakePedal","n72p0f12376":"interior.BrakePedal","n72p0f12388":"interior.BrakePedal","n72p0f12400":"interior.BrakePedal","n72p0f12412":"interior.BrakePedal","n72p0f12424":"interior.BrakePedal","n72p0f12436":"interior.BrakePedal","n72p0f22162":"interior.BrakePedal","n72p0f22252":"interior.BrakePedal","n72p0f22267":"interior.BrakePedal","n72p0f22337":"interior.AcceleratorPedal","n72p0f22419":"interior.AcceleratorPedal","n72p0f22429":"interior.AcceleratorPedal","n72p0f22495":"interior.AcceleratorPedal","n72p0f22504":"interior.AcceleratorPedal","n72p0f29500":"interior.AcceleratorPedal","n72p0f29531":"interior.AcceleratorPedal","n72p0f29573":"interior.AcceleratorPedal","n72p0f35349":"interior.HatchTrim","n72p0f38358":"interior.HatchTrim","n72p0f39704":"interior.HatchTrim","n72p0f39724":"interior.HatchTrim","n72p0f39764":"interior.HatchTrim","n72p0f39785":"interior.HatchTrim","n72p0f39830":"interior.HatchTrim","n72p0f39846":"interior.HatchTrim","n72p0f39854":"interior.HatchTrim","n72p0f39882":"interior.HatchTrim","n72p0f39892":"interior.HatchTrim","n72p0f39902":"interior.HatchTrim","n72p0f39960":"interior.HatchTrim","n72p0f39968":"interior.HatchTrim","n72p0f39996":"interior.HatchTrim","n72p0f40006":"interior.HatchTrim","n76p0f0":"paint.HatchSecondary","n76p0f1":"paint.HatchSecondary","n76p0f18295":"paint.HatchSecondary","n76p0f18713":"paint.HatchSecondary","n76p0f19739":"paint.HatchSecondary","n76p0f19740":"paint.HatchSecondary","n76p0f19741":"paint.HatchSecondary","n76p0f20971":"paint.HatchSecondary","n76p0f20980":"paint.HatchSecondary","n76p0f21582":"paint.HatchSecondary","n76p0f22678":"paint.HatchSecondary","n76p0f12024":"paint.Hood","n76p0f14284":"paint.Hood","n76p0f15532":"paint.Hood","n76p0f15904":"paint.Hood","n76p0f16937":"paint.Hood","n76p0f17408":"paint.Hood","n76p0f24233":"paint.Door_L_Secondary","n76p0f24255":"paint.Door_L_Secondary","n76p0f24319":"paint.Door_L_Secondary","n76p0f24507":"paint.Door_L_Secondary","n76p0f24866":"paint.Door_L_Secondary","n76p0f25206":"paint.Door_L_Secondary","n76p0f25051":"paint.Mirror_L_Secondary","n76p0f26036":"paint.Door_R_Secondary","n76p0f26092":"paint.Door_R_Secondary","n76p0f26280":"paint.Door_R_Secondary","n76p0f26710":"paint.Door_R_Secondary","n76p0f26824":"paint.Door_R_Secondary","n76p0f27003":"paint.Door_R_Secondary","n76p0f26846":"paint.Mirror_R_Secondary","n76p0f26847":"paint.Mirror_R_Secondary","n8p0f6041":"tire.Wheel_Front_L","n8p0f6143":"tire.Wheel_Front_L","n8p0f6148":"tire.Wheel_Front_L","n8p0f6176":"tire.Wheel_Front_L","n8p0f6180":"tire.Wheel_Front_L","n8p0f6280":"tire.Wheel_Front_L","n8p0f6291":"tire.Wheel_Front_L","n8p0f6315":"tire.Wheel_Front_L","n8p0f6323":"tire.Wheel_Front_L","n8p0f6353":"tire.Wheel_Front_L","n8p0f6357":"tire.Wheel_Front_L","n8p0f6359":"tire.Wheel_Front_L","n8p0f6384":"tire.Wheel_Front_L","n8p0f6387":"tire.Wheel_Front_L","n8p0f6389":"tire.Wheel_Front_L","n8p0f6390":"tire.Wheel_Front_L","n8p0f6594":"tire.Wheel_Front_L","n8p0f6615":"tire.Wheel_Front_L","n8p0f6635":"tire.Wheel_Front_L","n8p0f6655":"tire.Wheel_Front_L","n8p0f6675":"tire.Wheel_Front_L","n8p0f6695":"tire.Wheel_Front_L","n8p0f6715":"tire.Wheel_Front_L","n8p0f6735":"tire.Wheel_Front_L","n8p0f6755":"tire.Wheel_Front_L","n8p0f6775":"tire.Wheel_Front_L","n8p0f6795":"tire.Wheel_Front_L","n8p0f6815":"tire.Wheel_Front_L","n8p0f6835":"tire.Wheel_Front_L","n8p0f6855":"tire.Wheel_Front_L","n8p0f6875":"tire.Wheel_Front_L","n8p0f6895":"tire.Wheel_Front_L","n8p0f6915":"tire.Wheel_Front_L","n8p0f6935":"tire.Wheel_Front_L","n8p0f6955":"tire.Wheel_Front_L","n8p0f6975":"tire.Wheel_Front_L","n8p0f6995":"tire.Wheel_Front_L","n8p0f7015":"tire.Wheel_Front_L","n8p0f7035":"tire.Wheel_Front_L","n8p0f7055":"tire.Wheel_Front_L","n11p0f6041":"tire.Wheel_Front_R","n11p0f6143":"tire.Wheel_Front_R","n11p0f6148":"tire.Wheel_Front_R","n11p0f6176":"tire.Wheel_Front_R","n11p0f6180":"tire.Wheel_Front_R","n11p0f6280":"tire.Wheel_Front_R","n11p0f6291":"tire.Wheel_Front_R","n11p0f6315":"tire.Wheel_Front_R","n11p0f6323":"tire.Wheel_Front_R","n11p0f6353":"tire.Wheel_Front_R","n11p0f6357":"tire.Wheel_Front_R","n11p0f6359":"tire.Wheel_Front_R","n11p0f6384":"tire.Wheel_Front_R","n11p0f6387":"tire.Wheel_Front_R","n11p0f6389":"tire.Wheel_Front_R","n11p0f6390":"tire.Wheel_Front_R","n11p0f6594":"tire.Wheel_Front_R","n11p0f6615":"tire.Wheel_Front_R","n11p0f6635":"tire.Wheel_Front_R","n11p0f6655":"tire.Wheel_Front_R","n11p0f6675":"tire.Wheel_Front_R","n11p0f6695":"tire.Wheel_Front_R","n11p0f6715":"tire.Wheel_Front_R","n11p0f6735":"tire.Wheel_Front_R","n11p0f6755":"tire.Wheel_Front_R","n11p0f6775":"tire.Wheel_Front_R","n11p0f6795":"tire.Wheel_Front_R","n11p0f6815":"tire.Wheel_Front_R","n11p0f6835":"tire.Wheel_Front_R","n11p0f6855":"tire.Wheel_Front_R","n11p0f6875":"tire.Wheel_Front_R","n11p0f6895":"tire.Wheel_Front_R","n11p0f6915":"tire.Wheel_Front_R","n11p0f6935":"tire.Wheel_Front_R","n11p0f6955":"tire.Wheel_Front_R","n11p0f6975":"tire.Wheel_Front_R","n11p0f6995":"tire.Wheel_Front_R","n11p0f7015":"tire.Wheel_Front_R","n11p0f7035":"tire.Wheel_Front_R","n11p0f7055":"tire.Wheel_Front_R","n14p0f6121":"tire.Wheel_Rear_L","n14p0f6223":"tire.Wheel_Rear_L","n14p0f6228":"tire.Wheel_Rear_L","n14p0f6256":"tire.Wheel_Rear_L","n14p0f6260":"tire.Wheel_Rear_L","n14p0f6360":"tire.Wheel_Rear_L","n14p0f6371":"tire.Wheel_Rear_L","n14p0f6395":"tire.Wheel_Rear_L","n14p0f6403":"tire.Wheel_Rear_L","n14p0f6433":"tire.Wheel_Rear_L","n14p0f6437":"tire.Wheel_Rear_L","n14p0f6439":"tire.Wheel_Rear_L","n14p0f6464":"tire.Wheel_Rear_L","n14p0f6467":"tire.Wheel_Rear_L","n14p0f6469":"tire.Wheel_Rear_L","n14p0f6470":"tire.Wheel_Rear_L","n14p0f6674":"tire.Wheel_Rear_L","n14p0f6695":"tire.Wheel_Rear_L","n14p0f6715":"tire.Wheel_Rear_L","n14p0f6735":"tire.Wheel_Rear_L","n14p0f6755":"tire.Wheel_Rear_L","n14p0f6775":"tire.Wheel_Rear_L","n14p0f6795":"tire.Wheel_Rear_L","n14p0f6815":"tire.Wheel_Rear_L","n14p0f6835":"tire.Wheel_Rear_L","n14p0f6855":"tire.Wheel_Rear_L","n14p0f6875":"tire.Wheel_Rear_L","n14p0f6895":"tire.Wheel_Rear_L","n14p0f6915":"tire.Wheel_Rear_L","n14p0f6935":"tire.Wheel_Rear_L","n14p0f6955":"tire.Wheel_Rear_L","n14p0f6975":"tire.Wheel_Rear_L","n14p0f6995":"tire.Wheel_Rear_L","n14p0f7015":"tire.Wheel_Rear_L","n14p0f7035":"tire.Wheel_Rear_L","n14p0f7055":"tire.Wheel_Rear_L","n14p0f7075":"tire.Wheel_Rear_L","n14p0f7095":"tire.Wheel_Rear_L","n14p0f7115":"tire.Wheel_Rear_L","n14p0f7135":"tire.Wheel_Rear_L","n17p0f6121":"tire.Wheel_Rear_R","n17p0f6223":"tire.Wheel_Rear_R","n17p0f6228":"tire.Wheel_Rear_R","n17p0f6256":"tire.Wheel_Rear_R","n17p0f6260":"tire.Wheel_Rear_R","n17p0f6360":"tire.Wheel_Rear_R","n17p0f6371":"tire.Wheel_Rear_R","n17p0f6395":"tire.Wheel_Rear_R","n17p0f6403":"tire.Wheel_Rear_R","n17p0f6433":"tire.Wheel_Rear_R","n17p0f6437":"tire.Wheel_Rear_R","n17p0f6439":"tire.Wheel_Rear_R","n17p0f6464":"tire.Wheel_Rear_R","n17p0f6467":"tire.Wheel_Rear_R","n17p0f6469":"tire.Wheel_Rear_R","n17p0f6470":"tire.Wheel_Rear_R","n17p0f6674":"tire.Wheel_Rear_R","n17p0f6695":"tire.Wheel_Rear_R","n17p0f6715":"tire.Wheel_Rear_R","n17p0f6735":"tire.Wheel_Rear_R","n17p0f6755":"tire.Wheel_Rear_R","n17p0f6775":"tire.Wheel_Rear_R","n17p0f6795":"tire.Wheel_Rear_R","n17p0f6815":"tire.Wheel_Rear_R","n17p0f6835":"tire.Wheel_Rear_R","n17p0f6855":"tire.Wheel_Rear_R","n17p0f6875":"tire.Wheel_Rear_R","n17p0f6895":"tire.Wheel_Rear_R","n17p0f6915":"tire.Wheel_Rear_R","n17p0f6935":"tire.Wheel_Rear_R","n17p0f6955":"tire.Wheel_Rear_R","n17p0f6975":"tire.Wheel_Rear_R","n17p0f6995":"tire.Wheel_Rear_R","n17p0f7015":"tire.Wheel_Rear_R","n17p0f7035":"tire.Wheel_Rear_R","n17p0f7055":"tire.Wheel_Rear_R","n17p0f7075":"tire.Wheel_Rear_R","n17p0f7095":"tire.Wheel_Rear_R","n17p0f7115":"tire.Wheel_Rear_R","n17p0f7135":"tire.Wheel_Rear_R"}};
}],
"dist/app/studio-application.js":[{"../core/contracts":"dist/core/contracts.js","../core/developer-access":"dist/core/developer-access.js","../core/revisions":"dist/core/revisions.js","../core/donor":"dist/core/donor.js","../core/geometry-publication":"dist/core/geometry-publication.js","../core/world-authoring":"dist/core/world-authoring.js","../services/persistence":"dist/services/persistence.js"},function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StudioApplication = void 0;
const contracts_1 = require("../core/contracts");
const developer_access_1 = require("../core/developer-access");
const revisions_1 = require("../core/revisions");
const donor_1 = require("../core/donor");
const geometry_publication_1 = require("../core/geometry-publication");
const world_authoring_1 = require("../core/world-authoring");
const persistence_1 = require("../services/persistence");
//#region Authority and command dispatch
const idleInput = (gear = 1) => ({ gear, steer: 0, throttle: 0, brake: 0 });
const driveOwned = new Set(['Steer', 'Spin', 'SteeringWheel', 'Accelerator', 'Brake']);
const accepted = (...domains) => domains;
const changed = (a, b) => JSON.stringify(a) !== JSON.stringify(b);
const guardCall = (fn) => { try {
    return fn();
}
catch (e) {
    throw new contracts_1.Rejected(e instanceof Error ? e.message : String(e));
} };
class StudioApplication {
    phase = 'ready';
    boundary = 'idle';
    errorMessage = '';
    authority = 'Laboratory';
    mechanics = (0, donor_1.newMechanics)();
    environment = new donor_1.E.EnvironmentState();
    configuration = new donor_1.C.Configuration(donor_1.profile.regions);
    world = null;
    geometryPublication = new geometry_publication_1.GeometryPublication();
    runtime = (0, donor_1.prepareVehicle)(null);
    input = idleInput();
    autoPause = 'running';
    autoTick = 0;
    authoring = 'Hybrid';
    access = new developer_access_1.DeveloperAccessController();
    revisions = new revisions_1.RevisionRegistry();
    dirty = new Set();
    pending = null;
    scheduler;
    tick = 0;
    sequence = 0;
    hostTime = 0;
    lastFrame = -1;
    published;
    designCache = { revision: -1, value: (0, contracts_1.immutable)({ schemaVersion: 1, name: 'Original', regions: {} }) };
    constructor() {
        this.scheduler = new donor_1.S.SimulationScheduler((cb) => { if (this.pending)
            throw Error('Duplicate frame request'); this.pending = cb; }, (dt, tick) => this.step(dt, tick), () => this.publish(), () => this.active(), (e) => this.fail(e));
        this.published = this.makeProjection();
        this.scheduler.invalidate();
    }
    get lifecycle() { return this.phase; }
    get fault() { return this.errorMessage; }
    get needsFrame() { return this.phase === 'ready' && this.pending !== null; }
    get snapshot() { return this.published; }
    get developerState() { return this.access.visibleState; }
    readTrafficRender() { (0, contracts_1.check)(this.boundary === 'idle', 'Application busy'); return (this.runtime.traffic?.agents ?? []).map((a) => ({ x: a.x, z: a.z, heading: a.heading, y: this.world?.height(a.x, a.z) ?? 0, gx: this.world?.slopeAtX?.(a.x, a.z) ?? 0, gz: this.world?.slopeAtZ?.(a.x, a.z) ?? 0 })); }
    readRoadIds() { return Array.from(new Set((this.world?.graph?.edges ?? []).map((e) => `${Math.min(e.from, e.to)}-${Math.max(e.from, e.to)}`))).sort(); }
    readRoute() { (0, contracts_1.check)(this.boundary === 'idle', 'Application busy'); const path = this.runtime.auto?.path; if (path?.points)
        return path.points.map((p) => ({ x: p.x, z: p.z })); if (this.world?.laneRadius) {
        const r = this.world.laneRadius;
        return Array.from({ length: 129 }, (_, i) => ({ x: r * Math.sin(i * Math.PI / 64), z: r * Math.cos(i * Math.PI / 64) }));
    } return []; }
    readAssetPreview(id) { return (0, world_authoring_1.builtinPreview)(id); }
    stageAssetPreview(id, point, rotation, scale) { if (this.authority !== 'Laboratory' || !point.every(Number.isFinite) || point.length !== 3 || !Number.isFinite(rotation) || !Number.isFinite(scale) || scale < .1 || scale > 5)
        return null; return (0, world_authoring_1.stageBuiltin)(this.world, this.runtime, id, point, rotation, scale); }
    readAssetCatalog() { return (0, contracts_1.clone)((0, world_authoring_1.builtinSummaries)()); }
    readGeometry() { (0, contracts_1.check)(this.phase === 'ready' && this.boundary === 'idle', 'Geometry unavailable'); (0, contracts_1.check)(!this.dirty.has('geometry'), 'Advance host before reading changed geometry'); return this.geometryPublication.read(this.world, this.published.revisions.geometry); }
    //#region Detached donor editing projection
    spatialCache = null;
    readSpatialState() { const d = this.world?.document; if (this.authority !== 'Laboratory' || !d)
        return null; const old = this.spatialCache; if (old?.doc === d && old.value.revision === d.revision && old.value.selectionRevision === d.selectionRevision)
        return old.value; const value = (0, contracts_1.immutable)((0, contracts_1.clone)({ revision: d.revision, selectionRevision: d.selectionRevision, selected: d.selected, entries: d.snapshot(), canUndo: d.canUndo, canRedo: d.canRedo, network: typeof this.world.editableTerrain === 'function' })); this.spatialCache = { doc: d, value }; return value; }
    readTerrainRay(origin, direction) { if (this.authority !== 'Laboratory' || typeof this.world?.editableTerrain !== 'function' || origin.length !== 3 || direction.length !== 3 || !origin.every(Number.isFinite) || !direction.every(Number.isFinite))
        return null; return this.world.editableTerrain().ray(origin, direction); }
    //#endregion
    readEntities() { (0, contracts_1.check)(this.boundary === 'idle', 'Application busy'); return (0, contracts_1.clone)(this.world?.document?.snapshot() ?? []); }
    get vehicle() { return this.runtime.vehicle; }
    get motion() { return this.mechanics.motion; }
    get key() { return this.mechanics.key; }
    get locks() { return this.mechanics.access; }
    mark(...domains) { domains.forEach(d => this.dirty.add(d)); }
    fail(e) { this.phase = 'faulted'; this.pending = null; this.input = idleInput(this.vehicle.gear); this.errorMessage = e instanceof Error ? e.message : String(e); }
    dispatch(command) { return this.dispatchUnknown(command); }
    dispatchUnknown(raw) {
        if (this.phase !== 'ready' || this.boundary !== 'idle')
            return Object.freeze({ status: 'rejected', message: 'Application unavailable or busy' });
        this.boundary = 'command';
        try {
            const c = (0, contracts_1.record)(raw), domains = this.execute(c);
            if (domains.length) {
                this.mark(...domains);
                this.scheduler.invalidate();
            }
            return Object.freeze({ status: domains.length ? 'accepted' : 'unchanged' });
        }
        catch (e) {
            if (e instanceof contracts_1.Rejected)
                return Object.freeze({ status: 'rejected', message: e.message });
            this.fail(e);
            return Object.freeze({ status: 'rejected', message: 'Unexpected domain failure; host stopped: ' + this.errorMessage });
        }
        finally {
            this.boundary = 'idle';
        }
    }
    execute(c) {
        switch (c.kind) {
            case 'drive.enter':
                this.requireStowed();
                if (this.authority !== 'Laboratory')
                    return [];
                this.authority = 'Manual';
                this.input = idleInput(this.vehicle.gear);
                return accepted('controls');
            case 'drive.exit':
                (0, contracts_1.check)(this.vehicle.speed <= .5, 'Stop the MINI before returning to the lab');
                if (this.authority === 'Laboratory')
                    return [];
                this.stopAuto();
                this.authority = 'Laboratory';
                this.input = idleInput(this.vehicle.gear);
                return accepted('controls');
            case 'drive.input': {
                this.requireDriving();
                const i = (0, contracts_1.record)(c.input), next = { gear: (0, contracts_1.one)(i.gear, [-1, 0, 1, 2]), throttle: (0, contracts_1.number)(i.throttle, 0, 1), brake: (0, contracts_1.number)(i.brake, 0, 1), steer: (0, contracts_1.number)(i.steer, -1, 1) };
                (0, contracts_1.check)(donor_1.V.rangeSelection(this.vehicle, next.gear) === 'Accepted', 'Transmission range unavailable while moving');
                if (this.authority === 'Autonomous' && (Math.abs(next.steer) + next.throttle + next.brake > .08 || next.gear !== 1))
                    this.stopAuto();
                this.input = next;
                return accepted('controls');
            }
            case 'drive.release':
                this.input = idleInput(this.vehicle.gear);
                return accepted('controls');
            case 'vehicle.reset':
                this.requireStationary();
                this.requireStowed();
                this.resetVehicle();
                return accepted('pose', 'controls', 'world', 'geometry');
            case 'power.ignition': {
                const value = (0, contracts_1.one)(c.value, ['Running', 'Off']);
                if (value === 'Off')
                    this.stopAuto();
                this.vehicle.powertrain.ignition = value;
                return accepted('controls');
            }
            case 'power.parking': {
                const value = (0, contracts_1.one)(c.value, ['Applied', 'Released']);
                if (value === 'Applied')
                    this.stopAuto();
                this.vehicle.powertrain.parking = value;
                return accepted('controls');
            }
            case 'power.mode':
                this.vehicle.powertrain.mode = (0, contracts_1.one)(c.value, ['Auto', 'Manual']);
                return accepted('controls');
            case 'power.shift': {
                const direction = (0, contracts_1.one)(c.direction, [-1, 1]);
                this.vehicle.powertrain.mode = 'Manual';
                this.vehicle.powertrain.shift(direction);
                return accepted('controls');
            }
            case 'autonomy.start': {
                const laps = (0, contracts_1.integer)(c.laps, 1, 3);
                this.requireStowed();
                (0, contracts_1.check)(this.runtime.auto, 'Generate a procedural world first');
                (0, contracts_1.check)(this.vehicle.powertrain.ignition === 'Running' && this.vehicle.powertrain.parking === 'Released' && this.vehicle.gear === 1, 'Start engine, release parking brake and select D');
                (0, contracts_1.check)(this.authority !== 'Autonomous', 'Route already active');
                guardCall(() => this.runtime.auto.start(this.vehicle, laps));
                this.authority = 'Autonomous';
                this.autoTick = 0;
                this.autoPause = 'running';
                this.input = idleInput(1);
                return accepted('controls');
            }
            case 'autonomy.replan': {
                (0, contracts_1.check)(this.authority === 'Autonomous' && this.world instanceof donor_1.N.NetworkWorld && !(this.world instanceof donor_1.Metro.MetroWorld), 'Active finite network route required');
                const destination = (0, contracts_1.integer)(c.destination, 1, 8);
                guardCall(() => this.runtime.auto.replan(this.vehicle, destination));
                return accepted('controls', 'world');
            }
            case 'autonomy.stop':
                if (this.authority !== 'Autonomous')
                    return [];
                this.stopAuto();
                return accepted('controls');
            case 'autonomy.pause':
                (0, contracts_1.check)(this.authority === 'Autonomous', 'No autonomous route');
                this.autoPause = (0, contracts_1.flag)(c.value) ? 'paused' : 'running';
                return accepted('controls');
            case 'autonomy.cruise': {
                const kph = (0, contracts_1.number)(c.kph, 0, 200);
                (0, contracts_1.check)(this.runtime.auto, 'No generated route');
                this.runtime.auto.cruise.setKph(kph);
                return accepted('controls');
            }
            case 'mechanical.target': {
                const role = (0, contracts_1.text)(c.role), value = (0, contracts_1.number)(c.value, -10000, 10000);
                this.setJoint(role, value);
                return accepted('pose');
            }
            case 'mechanical.toggle': {
                const role = (0, contracts_1.text)(c.role), j = this.joint(role);
                this.setJoint(role, j.target > 0 ? 0 : j.max);
                return accepted('pose');
            }
            case 'mechanical.body': {
                const open = (0, contracts_1.flag)(c.open);
                ['Door_L', 'Door_R', 'Hood', 'Hatch'].forEach(r => { const side = r.slice(-1); if (!open || !r.startsWith('Door_') || (this.locks.canOpen(side) && (side !== 'L' || this.key.phase === 'Stowed')))
                    this.setJoint(r, open ? this.joint(r).max : 0); });
                return accepted('pose');
            }
            case 'mechanical.reset':
                (0, contracts_1.check)(this.authority === 'Laboratory', 'Driving owns mechanical controls');
                this.motion.dispatch({ kind: 'reset' });
                this.key.reset();
                return accepted('pose', 'controls');
            case 'door.lock': {
                const side = (0, contracts_1.one)(c.side, ['L', 'R']), value = (0, contracts_1.one)(c.value, ['Locked', 'Unlocked']), j = this.joint('Door_' + side);
                this.requireRemote(side);
                (0, contracts_1.check)(this.locks.set(side, value, j.value, j.target) === 'Accepted', 'Close door before locking');
                return accepted('controls');
            }
            case 'door.pull': {
                const side = (0, contracts_1.one)(c.side, ['L', 'R']), r = 'Handle_' + side, j = this.joint(r);
                this.setJoint(r, j.target > 0 ? 0 : 10);
                if (this.locks.canOpen(side) && this.joint('Door_' + side).target === 0 && (side !== 'L' || this.key.phase === 'Stowed'))
                    this.setJoint('Door_' + side, this.joint('Door_' + side).max);
                return accepted('pose');
            }
            case 'door.inside': {
                const side = (0, contracts_1.one)(c.side, ['L', 'R']), r = 'InteriorRelease_' + side, j = this.joint(r), door = this.joint('Door_' + side);
                this.requireRemote(side);
                this.locks.set(side, 'Unlocked', door.value, door.target);
                this.setJoint(r, j.target > 0 ? 0 : j.max);
                this.setJoint('Door_' + side, door.max);
                return accepted('pose', 'controls');
            }
            case 'key.advance':
                (0, contracts_1.check)(this.authority === 'Laboratory', 'Stow key before driving');
                (0, contracts_1.check)(this.key.ready, 'Key mechanism busy');
                (0, contracts_1.check)(Math.abs(this.joint('Door_L').value) <= .01 && Math.abs(this.joint('Door_L').target) <= .01, 'Close driver door first');
                (0, contracts_1.check)(this.key.advance() === 'Accepted', 'Key command rejected');
                return accepted('pose', 'controls');
            case 'key.reset':
                (0, contracts_1.check)(this.authority === 'Laboratory', 'Key mechanism unavailable while driving');
                this.key.reset();
                return accepted('pose', 'controls');
            case 'design.set': {
                const id = (0, contracts_1.text)(c.id);
                guardCall(() => this.configuration.set(id, (0, contracts_1.clone)(c.finish)));
                return accepted('materials');
            }
            case 'design.apply':
                guardCall(() => this.configuration.apply((0, contracts_1.clone)(c.design)));
                return accepted('materials');
            case 'design.undo':
            case 'design.redo': {
                const r = this.configuration.revision;
                c.kind === 'design.undo' ? this.configuration.undo() : this.configuration.redo();
                return r === this.configuration.revision ? [] : accepted('materials');
            }
            case 'world.generate': {
                this.requireStationary();
                this.requireStowed();
                const w = guardCall(() => (0, donor_1.createWorld)((0, contracts_1.clone)(c.recipe)));
                const rt = guardCall(() => (0, donor_1.prepareVehicle)(w));
                this.installWorld(w, rt);
                return accepted('world', 'geometry', 'pose', 'controls');
            }
            case 'world.original':
                this.requireStationary();
                this.requireStowed();
                this.installWorld(null, (0, donor_1.prepareVehicle)(null));
                return accepted('world', 'geometry', 'pose', 'controls');
            case 'world.protect': {
                this.requireStationary();
                (0, contracts_1.check)(this.world?.document, 'No editable world');
                const id = (0, contracts_1.text)(c.id), value = (0, contracts_1.one)(c.value, ['Protected', 'Editable']);
                (0, contracts_1.check)(this.world.document.setRegionProtection(id, value), 'Unknown region');
                return accepted('world');
            }
            case 'world.selection.pick': {
                (0, contracts_1.check)(this.authority === 'Laboratory' && this.world?.document, 'Editable world required');
                const vector = (v) => { (0, contracts_1.check)(Array.isArray(v) && v.length === 3, 'Expected XYZ'); return v.map(x => (0, contracts_1.number)(x, -1000000, 1000000)); };
                const origin = vector(c.origin), direction = vector(c.direction);
                (0, contracts_1.check)(Math.hypot(...direction) > 1e-9, 'Invalid ray');
                this.world.document.pick(origin, direction);
                return accepted('controls');
            }
            case 'world.entity.transform':
            case 'world.entity.remove':
            case 'world.entity.duplicate':
            case 'world.entity.ground':
            case 'world.entity.reset':
            case 'world.entity.undo':
            case 'world.entity.redo':
            case 'world.terrain.stroke':
            case 'world.terrain.undo':
            case 'world.terrain.redo':
            case 'world.road.commit':
            case 'world.road.undo':
            case 'world.road.redo':
            case 'world.infrastructure.commit':
            case 'world.infrastructure.undo':
            case 'world.infrastructure.redo':
            case 'world.asset.place': {
                this.requireStationary();
                (0, contracts_1.check)(this.authority === 'Laboratory', 'Return to laboratory before editing');
                (0, contracts_1.check)(guardCall(() => (0, world_authoring_1.authorWorld)(this.world, this.runtime, c)), 'World edit rejected');
                return accepted('world', 'geometry', 'controls');
            }
            case 'environment.set': {
                const r = guardCall(() => donor_1.E.validateEnvironment((0, contracts_1.clone)(c.recipe)));
                this.environment.set(r);
                return accepted('lighting');
            }
            case 'session.restore':
                this.restore(c.archive);
                return accepted('world', 'geometry', 'pose', 'controls', 'materials', 'lighting', 'developer');
            case 'emblem.activate': return this.access.activate(c.activationId, c.timeMs) ? accepted('developer') : [];
            case 'developer.open': return this.access.open() ? accepted('developer') : [];
            case 'developer.close': return this.access.close() ? accepted('developer') : [];
            case 'developer.lock': return this.access.lock() ? accepted('developer') : [];
            default: throw new contracts_1.Rejected('Unknown command');
        }
    }
    //#endregion
    //#region Domain guards and candidate publication
    requireDriving() { (0, contracts_1.check)(this.authority !== 'Laboratory', 'Enter Drive first'); }
    requireStationary() { (0, contracts_1.check)(this.vehicle.speed <= .5, 'Stop the MINI first'); }
    requireStowed() { (0, contracts_1.check)(this.key.phase === 'Stowed', 'Stow emergency key first'); }
    requireRemote(side) { (0, contracts_1.check)(side !== 'L' || this.key.phase === 'Stowed', 'Finish key sequence before remote command'); }
    joint(role) { (0, contracts_1.check)(Object.hasOwn(this.motion.channels, role), 'Unknown mechanical role'); return this.motion.channels[role]; }
    setJoint(role, value) { const j = this.joint(role); (0, contracts_1.check)(!this.key.managedRoles.includes(role), 'Key mechanism owns this role'); (0, contracts_1.check)(this.authority === 'Laboratory' || (!driveOwned.has(role) && !role.startsWith('Suspension_')), 'Driving owns this role'); if (role.startsWith('Door_') && value > 0) {
        const side = role.slice(-1);
        (0, contracts_1.check)(this.locks.canOpen(side) && (side !== 'L' || this.key.phase === 'Stowed'), 'Door locked or key mechanism active');
    } this.motion.dispatch({ kind: 'target', role, value: Math.max(j.min, Math.min(j.max, value)) }); }
    stopAuto() { if (this.authority === 'Autonomous') {
        this.runtime.auto?.stop();
        this.authority = 'Manual';
        this.autoPause = 'running';
        this.input = idleInput(this.vehicle.gear);
    } }
    installWorld(world, rt) { this.world = world; this.runtime = rt; this.authority = 'Laboratory'; this.autoTick = 0; this.autoPause = 'running'; this.input = idleInput(this.vehicle.gear); }
    resetVehicle() { if (this.world instanceof donor_1.Metro.MetroWorld)
        this.world.resetStream(); const mode = this.authority; this.installWorld(this.world, (0, donor_1.prepareVehicle)(this.world)); this.authority = mode === 'Laboratory' ? 'Laboratory' : 'Manual'; }
    restore(raw) {
        this.requireStationary();
        this.requireStowed();
        const a = (0, persistence_1.validateEnvelope)(raw);
        const next = guardCall(() => { const cfg = new donor_1.C.Configuration(donor_1.profile.regions); cfg.apply((0, contracts_1.clone)(a.design)); const env = new donor_1.E.EnvironmentState(); const recipe = donor_1.E.validateEnvironment((0, contracts_1.clone)(a.environment)); env.set(recipe, true); const restored = a.world === null ? null : donor_1.Archive.restoreWorld((0, contracts_1.clone)(a.world), donor_1.createWorld); if (restored && changed(restored.environment, recipe))
            throw Error('Archive environment mismatch'); return { cfg, env, world: restored?.world ?? null, authoring: restored?.authoring ?? 'Hybrid', rt: (0, donor_1.prepareVehicle)(restored?.world ?? null) }; });
        this.configuration = next.cfg;
        this.designCache = { revision: -1, value: (0, contracts_1.immutable)({ schemaVersion: 1, name: 'Original', regions: {} }) };
        this.environment = next.env;
        this.authoring = next.authoring;
        this.installWorld(next.world, next.rt);
        this.mechanics = (0, donor_1.newMechanics)();
        this.access.lock();
    }
    exportSession() { (0, contracts_1.check)(this.phase === 'ready' && this.boundary === 'idle', 'Application unavailable'); const environment = this.environment.snapshot(); return (0, contracts_1.clone)({ kind: 'MINIStudioSession', schemaVersion: 1, design: this.configuration.current, environment, world: this.world ? donor_1.Archive.captureWorld(this.world, environment, this.authoring) : null }); }
    //#endregion
    //#region Single donor clock, externally pumped
    advance(timeMs) {
        (0, contracts_1.check)(this.phase === 'ready' && this.boundary === 'idle', 'Application unavailable or busy');
        (0, contracts_1.number)(timeMs, 0, Number.MAX_SAFE_INTEGER);
        (0, contracts_1.check)(timeMs >= this.lastFrame, 'Host time moved backwards');
        this.lastFrame = timeMs;
        const cb = this.pending;
        if (!cb)
            return this.published;
        this.pending = null;
        this.hostTime = timeMs;
        this.boundary = 'frame';
        try {
            cb(timeMs);
        }
        catch (e) {
            this.fail(e);
        }
        finally {
            this.boundary = 'idle';
        }
        return this.published;
    }
    active() { return this.authority !== 'Laboratory' || this.motion.moving || this.environment.moving; }
    step(dt, tick) {
        this.tick = tick;
        if (this.environment.moving) {
            this.environment.step(dt);
            this.mark('lighting');
        }
        if (this.motion.moving) {
            this.motion.step(dt);
            this.key.step();
            this.mark('pose', 'controls');
        }
        if (this.authority === 'Laboratory')
            return;
        let input = this.input;
        if (this.authority === 'Autonomous') {
            if (this.autoTick++ % 4 === 0)
                this.runtime.auto.control(this.vehicle);
            input = this.runtime.auto.input;
            if (this.autoPause === 'paused')
                input = { ...input, throttle: 0, brake: 1 };
        }
        this.vehicle.step(dt, input);
        this.input = { ...this.input, gear: this.vehicle.gear };
        if (this.world instanceof donor_1.Metro.MetroWorld) {
            const r = this.world.refresh(this.vehicle.z);
            if (r.changed) {
                this.vehicle.z -= r.shift;
                this.runtime.traffic.rebase(r.shift);
                this.runtime.auto.sync(this.vehicle);
                this.mark('geometry', 'world');
            }
        }
        this.runtime.traffic?.step(dt, this.vehicle);
        const set = (role, value) => { const j = this.motion.channels[role]; j.value = j.target = value; j.velocity = 0; j.state = Math.abs(value) < 1e-6 ? 'rest' : 'held'; };
        set('Steer', this.vehicle.steer);
        set('SteeringWheel', -this.vehicle.steer * 12);
        set('Accelerator', this.vehicle.throttle * 18);
        set('Brake', this.vehicle.brake * 15);
        this.vehicle.wheels.forEach((w) => set('Suspension_' + w.tag, w.travel));
        this.mark('pose', 'controls');
    }
    publish() { this.revisions.bump(...this.dirty); this.dirty.clear(); this.sequence++; this.published = this.makeProjection(); }
    makeProjection() {
        const v = this.vehicle, p = v.powertrain, e = this.environment;
        if (this.designCache.revision !== this.configuration.revision)
            this.designCache = { revision: this.configuration.revision, value: (0, contracts_1.immutable)(this.configuration.current) };
        return (0, contracts_1.immutable)({ sequence: this.sequence, tick: this.tick, timeMs: this.hostTime, revisions: this.revisions.snapshot(), authority: this.authority,
            vehicle: (0, contracts_1.clone)({ x: v.x, z: v.z, heading: v.heading, speed: v.speed, gear: v.gear, distance: v.distance, heave: v.heave, pitch: v.pitch, roll: v.roll, steer: v.steer, throttle: v.throttle, brake: v.brake, rpm: p.rpm, ignition: p.ignition, parking: p.parking, shiftMode: p.mode, wheels: v.wheels, auto: this.runtime.auto ? { state: this.runtime.auto.state, progress: this.runtime.auto.progress, cruiseKph: this.runtime.auto.cruise.kilometresPerHour, pause: this.autoPause } : null }),
            mechanical: (0, contracts_1.clone)({ channels: this.motion.channels, locks: { L: this.locks.state('L'), R: this.locks.state('R') }, key: { phase: this.key.phase, message: this.key.message, ready: this.key.ready } }), design: this.designCache.value,
            world: this.world ? (0, contracts_1.clone)({ recipe: this.world.spec, documentRevision: this.world.document?.revision ?? 0, regions: (this.world.document?.regionIds() ?? []).map((id) => ({ id, protected: this.world.document.regionLocked(id) })), traffic: this.runtime.traffic?.agents ?? [], district: this.world.district ?? null }) : null,
            environment: (0, contracts_1.clone)({ recipe: e.snapshot(), sun: Array.from(e.sun), sky: Array.from(e.sky), haze: Array.from(e.haze), weather: Array.from(e.weather), season: Array.from(e.season), light: Array.from(e.light) }), developer: this.access.visibleState });
    }
    dispose() { if (this.phase === 'disposed')
        return; (0, contracts_1.check)(this.boundary === 'idle', 'Application busy'); this.pending = null; this.access.lock(); this.phase = 'disposed'; }
}
exports.StudioApplication = StudioApplication;
//#endregion

}],
"dist/core/contracts.js":[{},function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Rejected = exports.DOMAINS = void 0;
exports.check = check;
exports.record = record;
exports.number = number;
exports.integer = integer;
exports.one = one;
exports.flag = flag;
exports.text = text;
exports.clone = clone;
exports.immutable = immutable;
exports.DOMAINS = Object.freeze(['geometry', 'pose', 'camera', 'lighting', 'materials', 'viewport', 'quality', 'controls', 'world', 'developer']);
//#endregion
//#region Shared validation
class Rejected extends Error {
}
exports.Rejected = Rejected;
function check(value, message) { if (!value)
    throw new Rejected(message); }
function record(v) { check(v !== null && typeof v === 'object' && !Array.isArray(v), 'Expected object'); return v; }
function number(v, min, max) { check(typeof v === 'number' && Number.isFinite(v) && v >= min && v <= max, 'Invalid numeric value'); return v; }
function integer(v, min, max) { const n = number(v, min, max); check(Number.isSafeInteger(n), 'Expected integer'); return n; }
function one(v, values) { check(values.includes(v), 'Unsupported value'); return v; }
function flag(v) { check(typeof v === 'boolean', 'Expected boolean'); return v; }
function text(v) { check(typeof v === 'string' && v.length > 0 && v.length <= 256, 'Invalid identifier'); return v; }
function clone(v) { return JSON.parse(JSON.stringify(v)); }
function immutable(v) { if (v && typeof v === 'object' && !Object.isFrozen(v)) {
    Object.values(v).forEach(immutable);
    Object.freeze(v);
} return v; }
//#endregion

}],
"dist/core/developer-access.js":[{"./contracts":"dist/core/contracts.js"},function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeveloperAccessController = void 0;
const contracts_1 = require("./contracts");
class DeveloperAccessController {
    state = { kind: 'locked' };
    lastId = -1;
    lastMs = -1;
    get visibleState() { return this.state.kind === 'collecting' ? 'locked' : this.state.kind; }
    activate(id, time) {
        const n = (0, contracts_1.integer)(id, 0, Number.MAX_SAFE_INTEGER), ms = (0, contracts_1.number)(time, 0, Number.MAX_SAFE_INTEGER);
        (0, contracts_1.check)(n > this.lastId && ms >= this.lastMs, 'Duplicate or out-of-order emblem activation');
        this.lastId = n;
        this.lastMs = ms;
        switch (this.state.kind) {
            case 'unlocked':
            case 'open': return false;
            case 'locked':
                this.state = { kind: 'collecting', count: 1, lastMs: ms };
                return false;
            case 'collecting': {
                const count = ms - this.state.lastMs > 2000 ? 1 : this.state.count + 1;
                this.state = count === 10 ? { kind: 'unlocked' } : { kind: 'collecting', count, lastMs: ms };
                return count === 10;
            }
        }
    }
    open() { (0, contracts_1.check)(this.visibleState !== 'locked', 'System Lab is locked'); if (this.state.kind === 'open')
        return false; this.state = { kind: 'open' }; return true; }
    close() { if (this.state.kind !== 'open')
        return false; this.state = { kind: 'unlocked' }; return true; }
    lock() { const changed = this.visibleState !== 'locked'; this.state = { kind: 'locked' }; return changed; }
}
exports.DeveloperAccessController = DeveloperAccessController;
//#endregion

}],
"dist/core/donor.js":[{"../../packages/domains/index.cjs":"packages/domains/index.cjs","../../assets/vehicle/profile.json":"assets/vehicle/profile.json","../../assets/vehicle/manifest.json":"assets/vehicle/manifest.json"},function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.wheelSpecs = exports.S = exports.Archive = exports.DT = exports.MD = exports.ND = exports.A = exports.Metro = exports.N = exports.P = exports.E = exports.C = exports.K = exports.D = exports.M = exports.V = exports.manifest = exports.profile = exports.loadDomain = void 0;
exports.newVehicle = newVehicle;
exports.newMechanics = newMechanics;
exports.createWorld = createWorld;
exports.prepareVehicle = prepareVehicle;
exports.loadDomain = require('../../packages/domains/index.cjs').loadDomain;
exports.profile = require('../../assets/vehicle/profile.json');
exports.manifest = require('../../assets/vehicle/manifest.json');
exports.V = (0, exports.loadDomain)('vehicle'), exports.M = (0, exports.loadDomain)('mechanical/MechanicalController'), exports.D = (0, exports.loadDomain)('mechanical/DoorAccess'), exports.K = (0, exports.loadDomain)('mechanical/PhysicalKey'), exports.C = (0, exports.loadDomain)('customization/Configuration'), exports.E = (0, exports.loadDomain)('world/EnvironmentState'), exports.P = (0, exports.loadDomain)('world/ProceduralWorld'), exports.N = (0, exports.loadDomain)('world/RoadNetwork'), exports.Metro = (0, exports.loadDomain)('world/MetroWorld'), exports.A = (0, exports.loadDomain)('autonomy/AutonomousDriver'), exports.ND = (0, exports.loadDomain)('autonomy/NetworkDriver'), exports.MD = (0, exports.loadDomain)('autonomy/MetroDriver'), exports.DT = (0, exports.loadDomain)('autonomy/DistrictTraffic'), exports.Archive = (0, exports.loadDomain)('world/WorldArchive'), exports.S = (0, exports.loadDomain)('core/SimulationScheduler');
const wheelSpecs = () => Object.entries(exports.manifest.wheelRig).map(([tag, w]) => ({ tag, x: w.pivot[0], z: w.pivot[2], radius: exports.manifest.mechanical['Wheel_' + tag].radiusEstimate || .31, front: tag.startsWith('Front') }));
exports.wheelSpecs = wheelSpecs;
function newVehicle(terrain) { return new exports.V.VehicleDynamics((0, exports.wheelSpecs)(), exports.profile.powertrain, terrain); }
function newMechanics() { const m = new exports.M.MechanicalController(); Object.entries(exports.manifest.rig).forEach(([r, j]) => m.register(r, r === 'SteeringWheel' ? -420 : 0, r === 'SteeringWheel' ? 420 : j.limit, r === 'SteeringWheel' ? 14 : j.kind === 'translation' ? 10 : 8)); Object.keys(exports.manifest.wheelRig).forEach(tag => m.register('Suspension_' + tag, -.035, .055, 12)); m.register('Steer', -35, 35, 14); m.register('Spin', -180, 180, 16); const access = new exports.D.DoorAccess(); return { motion: m, access, key: new exports.K.PhysicalKey(m, access) }; }
function createWorld(raw) { const spec = exports.P.validateWorld(raw); return spec.metro ? new exports.Metro.MetroWorld(spec) : spec.topology === 'Network' ? new exports.N.NetworkWorld(spec) : new exports.P.ProceduralWorld(spec); }
function prepareVehicle(world) {
    // Donor archive reconstruction updates obstacle records; rebuild the query index before vehicle use.
    if (world instanceof exports.N.NetworkWorld && world.document) {
        const items = world.document.obstacles().concat(world.infrastructureEdit?.obstacles() ?? []);
        world.obstacles = items;
        world.spatial = new ((0, exports.loadDomain)('world/SpatialObstacles').SpatialObstacles)(items);
    }
    const vehicle = newVehicle(world ?? exports.V.defaultTerrain);
    let traffic, auto;
    if (world instanceof exports.Metro.MetroWorld) {
        vehicle.x = 1.55;
        vehicle.z = 8;
        vehicle.heading = 0;
        vehicle.alignTerrain();
        traffic = new exports.MD.MetroTraffic(world);
        auto = new exports.MD.MetroDriver(world, traffic);
    }
    else if (world instanceof exports.N.NetworkWorld) {
        const spawn = world.mission(world.spec.destination ?? 8).points[0];
        Object.assign(vehicle, { x: spawn.x, z: spawn.z, heading: spawn.heading });
        vehicle.alignTerrain();
        traffic = world.spec.trafficPattern && world.spec.trafficPattern !== 'Perimeter' ? new exports.DT.DistrictTraffic(world) : new exports.ND.NetworkTraffic(world);
        auto = new exports.ND.NetworkDriver(world, traffic);
    }
    else if (world) {
        vehicle.z = world.laneRadius;
        vehicle.heading = Math.PI / 2;
        traffic = new exports.A.TrafficPool(world);
        auto = new exports.A.AutonomousDriver(world, traffic);
    }
    return { vehicle, traffic, auto };
}
//#endregion

}],
"dist/core/geometry-publication.js":[{"./donor":"dist/core/donor.js"},function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GeometryPublication = void 0;
const donor_1 = require("./donor");
// Original proving-ground geometry from donor main.js, compiled only once.
function provingGround() { const asphalt = [], marks = [], walls = []; const quad = (a, p, q, r, s) => a.push(...p, ...q, ...r, ...p, ...r, ...s); const road = (x, z, y = 0) => [x, donor_1.V.roadHeight(x, z) + y, z]; for (let z = -32; z < 32; z += .5)
    for (let x = -32; x < 32; x++)
        quad(asphalt, road(x, z), road(x + 1, z), road(x + 1, z + .5), road(x, z + .5)); for (let z = -30; z < 30; z += 4)
    for (let k = 0; k < 4; k++) {
        const a = z + k * .5;
        quad(marks, road(-.06, a, .008), road(.06, a, .008), road(.06, a + .5, .008), road(-.06, a + .5, .008));
    } for (const x of [-32, 32])
    quad(walls, [x, 0, -32], [x, .65, -32], [x, .65, 32], [x, 0, 32]); for (const z of [-32, 32])
    quad(walls, [-32, 0, z], [32, 0, z], [32, .65, z], [-32, .65, z]); for (const z of [-12, 8, 18])
    for (let x = -12; x < 12; x++)
        quad(marks, road(x, z - .12, .008), road(x + 1, z - .12, .008), road(x + 1, z + .12, .008), road(x, z + .12, .008)); return [{ vertices: Float32Array.from(asphalt), color: [.25, .28, .31] }, { vertices: Float32Array.from(marks), color: [.85, .78, .48] }, { vertices: Float32Array.from(walls), color: [.45, .49, .54] }]; }
class GeometryPublication {
    original = provingGround();
    identities = new WeakMap();
    serial = 0;
    previous = null;
    owner = undefined;
    read(w, revision) {
        if (this.previous?.revision === revision && this.owner === w)
            return this.previous;
        const batch = (b, offsetZ = 0) => { const v = b.vertices; let entry = this.identities.get(v); if (!entry || entry.data.length !== v.length || !v.every((x, i) => x === entry.data[i])) {
            entry = { id: ++this.serial, data: v.slice() };
            this.identities.set(v, entry);
        } return Object.freeze({ id: entry.id, color: Object.freeze([...b.color]), positions: entry.data, offsetZ }); };
        let batches;
        const lines = [];
        if (w?.residentChunks) {
            const length = (0, donor_1.loadDomain)('world/MetroWorld').TILE_LENGTH;
            batches = w.residentChunks.flatMap((c) => c.batches.map((b) => batch(b, (c.id - w.baseTile) * length)));
        }
        else if (w?.document) {
            const f = w.terrainEdit?.revision > 0 ? w.terrainEdit : null;
            const r = w.roadEdit?.editedCount ? w.roadEdit : null;
            const base = r ? (f ? [{ ...r.staticBase[0], vertices: r.staticBase[0].vertices.subarray(f.ground.vertices.length) }, ...r.staticBase.slice(1)] : r.staticBase) : f ? f.staticBatches : w.document.base;
            batches = [...base, ...(f ? f.batches() : []), ...(r ? r.batches() : []), ...w.document.batches(), ...(w.infrastructureEdit?.batches() ?? [])].filter(b => b.vertices.length).map(b => batch(b));
        }
        else
            batches = (w?.batches ?? this.original).map((b) => batch(b));
        if (w?.graph?.edges)
            w.graph.edges.filter((e) => e.from < e.to).forEach((e) => { const p = w.roadCenterline(e); for (let i = 1; i < p.length; i++)
                lines.push([p[i - 1].x, p[i - 1].z, p[i].x, p[i].z]); });
        else if (w?.nodes)
            w.nodes.forEach((p, i) => { const n = w.nodes[p.next ?? i + 1]; if (n)
                lines.push([p.x, p.z, n.x, n.z]); });
        this.owner = w;
        this.previous = Object.freeze({ revision, batches: Object.freeze(batches), lines: Object.freeze(lines.map(l => Object.freeze(l))), cg: Object.freeze([0, .53, .24]) });
        return this.previous;
    }
}
exports.GeometryPublication = GeometryPublication;
//#endregion

}],
"dist/core/render-projection.js":[{},function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.renderRevisions = renderRevisions;
function renderRevisions(p) {
    const r = p.revisions;
    return Object.freeze({ geometry: r.geometry, pose: r.pose, camera: r.camera, lighting: r.lighting, materials: r.materials, viewport: r.viewport, quality: r.quality });
}
// Future R16.03 owns actual viewport, device quality, world geometry and backend submission.
//#endregion

}],
"dist/core/revisions.js":[{"./contracts":"dist/core/contracts.js"},function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RevisionRegistry = void 0;
const contracts_1 = require("./contracts");
//#region Scalar revision authority
class RevisionRegistry {
    values = Object.fromEntries(contracts_1.DOMAINS.map(d => [d, 0]));
    bump(...domains) { new Set(domains).forEach(d => { if (this.values[d] >= Number.MAX_SAFE_INTEGER)
        throw Error('Revision exhausted'); this.values[d]++; }); }
    snapshot() { return Object.freeze({ ...this.values }); }
}
exports.RevisionRegistry = RevisionRegistry;
//#endregion

}],
"dist/core/world-authoring.js":[{"./contracts":"dist/core/contracts.js","./donor":"dist/core/donor.js"},function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.builtinSummaries = exports.builtinPreview = void 0;
exports.stageBuiltin = stageBuiltin;
exports.authorWorld = authorWorld;
const contracts_1 = require("./contracts");
const donor_1 = require("./donor");
//#region Authoritative finite-world editing adapters (original donor algorithms)
const regionAt = (0, donor_1.loadDomain)('world/GenerationCoordinator').regionAt;
const Grid = (0, donor_1.loadDomain)('world/SpatialObstacles').SpatialObstacles;
const placement = (0, donor_1.loadDomain)('world/PlacementService');
const assets = (0, donor_1.loadDomain)('world/SpatialAssetRegistry');
const infra = (0, donor_1.loadDomain)('world/InfrastructureDocument');
const roadModule = (0, donor_1.loadDomain)('world/RoadDocument');
const builtinCatalog = new Map(assets.builtins().map((a) => [a.id, a]));
const builtinPreview = (id) => { const a = builtinCatalog.get(id); return a ? { ...a, bounds: { min: [...a.bounds.min], max: [...a.bounds.max] }, batches: a.batches.map((b) => ({ ...b, vertices: b.vertices.slice(), color: [...b.color] })) } : null; };
exports.builtinPreview = builtinPreview;
const builtinSummaries = () => Array.from(builtinCatalog.values(), a => ({ id: a.id, name: a.name, category: a.category }));
exports.builtinSummaries = builtinSummaries;
const position = (v, min = -512, max = 512) => { (0, contracts_1.check)(Array.isArray(v) && v.length === 3, 'Expected XYZ vector'); return v.map(x => (0, contracts_1.number)(x, min, max)); };
const occupants = (rt) => [rt.vehicle, ...(rt.traffic?.agents ?? [])];
const occupied = (grid, rt) => occupants(rt).some(v => Number.isFinite(v.x) && Number.isFinite(v.z) && grid.blocked(v.x, v.z, v.x, v.z, v.heading ?? 0));
function publishCollision(w, rt) { const items = w.document.obstacles().concat(w.infrastructureEdit?.obstacles() ?? []), grid = new Grid(items); (0, contracts_1.check)(!occupied(grid, rt), 'World edit conflicts with a vehicle'); w.obstacles = items; if (w.graph)
    w.spatial = grid;
else
    w.editedSpatial = grid; }
function allowedBounds(w, b) { return b && !placement.protectedFootprint(w.document, b); }
function guardAsset(w, rt, b) { if (!allowedBounds(w, b) || w.spec.theme === 'Vice Coast' && b.max[0] > 50)
    return false; const support = placement.supportFootprint(w, b); if (!support || Math.abs(b.min[1] - support.hi) > .055)
    return false; const index = new infra.SceneryClearanceIndex(w.editableRoads().staticBase.concat(w.infrastructureEdit?.batches() ?? [])); if (index.blocked(b))
    return false; return !occupied(new Grid([{ x: (b.min[0] + b.max[0]) / 2, z: (b.min[2] + b.max[2]) / 2, hx: (b.max[0] - b.min[0]) / 2, hz: (b.max[2] - b.min[2]) / 2 }]), rt); }
function stageBuiltin(w, rt, id, point, rotation, scale) { const source = builtinCatalog.get(id); if (!source || !w?.document || typeof w.editableRoads !== 'function')
    return null; const candidate = placement.planPlacement(w, source, point, rotation, scale); if (!candidate)
    return null; const b = w.document.previewAsset(candidate.asset, candidate.transform); if (!guardAsset(w, rt, b))
    return null; return { asset: { ...(0, exports.builtinPreview)(id), id: candidate.asset.id }, transform: candidate.transform }; }
function authorWorld(w, rt, c) {
    (0, contracts_1.check)(w?.document, 'Finite editable world required');
    const d = w.document, kind = String(c.kind);
    const publish = () => publishCollision(w, rt);
    if (kind.startsWith('world.entity.')) {
        const action = kind.slice('world.entity.'.length);
        if (action === 'undo' || action === 'redo')
            return d.transact((doc) => doc[action](), publish);
        const id = (0, contracts_1.text)(c.id), entry = d.snapshot().find((e) => e.entity.id === id);
        (0, contracts_1.check)(entry && allowedBounds(w, entry.bounds), 'Unknown or protected entity');
        return d.transact((doc) => { doc.select(id); if (action === 'transform') {
            const t = (0, contracts_1.record)(c.transform);
            const transform = { position: position(t.position), rotation: position(t.rotation, -360000, 360000), scale: position(t.scale, .1, 5) };
            const asset = doc.renderEntries().find((e) => e.id === id).asset;
            (0, contracts_1.check)(allowedBounds(w, doc.previewAsset(asset, transform)), 'Protected or invalid destination');
            return doc.transform(id, transform);
        } if (action === 'remove')
            return doc.remove(); if (action === 'duplicate')
            return doc.duplicate((x, z) => w.height(x, z)); if (action === 'ground')
            return doc.ground((x, z) => w.height(x, z)); if (action === 'reset')
            return doc.reset(); return false; }, publish);
    }
    (0, contracts_1.check)(typeof w.editableTerrain === 'function', 'Network world required for this operation');
    if (kind.startsWith('world.terrain.')) {
        const f = w.editableTerrain(), mask = f.mask(d.snapshot().map((e) => e.bounds), (x, z) => d.regionLocked(regionAt(x, z)) || occupants(rt).some(v => Math.hypot(v.x - x, v.z - z) < 3));
        const sync = (ranges) => { f.batches(ranges); };
        const action = kind.slice('world.terrain.'.length);
        if (action === 'undo' || action === 'redo')
            return f[action](mask, sync);
        (0, contracts_1.check)(Array.isArray(c.path) && c.path.length > 0 && c.path.length <= 1024, 'Invalid terrain path');
        const path = c.path.map(p => { (0, contracts_1.check)(Array.isArray(p) && p.length === 2, 'Expected XZ point'); return p.map(x => (0, contracts_1.number)(x, -512, 512)); });
        const b = (0, contracts_1.record)(c.brush), brush = { mode: (0, contracts_1.one)(b.mode, ['Raise', 'Lower', 'Smooth', 'Flatten', 'Grade']), radius: (0, contracts_1.number)(b.radius, 4, 16), strength: (0, contracts_1.number)(b.strength, .25, 2), grade: (0, contracts_1.number)(b.grade, -10, 10) };
        const change = f.plan(path, brush, mask);
        return !!change && f.commit(change, mask, sync);
    }
    const roads = w.editableRoads(), allowed = (id) => roads.has(id) && !roads.regions(id, regionAt).some((r) => d.regionLocked(r));
    if (kind.startsWith('world.road.')) {
        const action = kind.slice('world.road.'.length);
        const id = action === 'commit' ? (0, contracts_1.text)(c.id) : '', p = action === 'commit' ? (0, contracts_1.record)(c.profile) : null, profile = p ? { bow: (0, contracts_1.number)(p.bow, -1, 1), halfWidth: (0, contracts_1.number)(p.halfWidth, 3.5, 4.5), rise: (0, contracts_1.number)(p.rise ?? 0, 0, .75) } : undefined;
        const transition = roads.transition(action, id, profile);
        (0, contracts_1.check)(transition, 'No road change');
        (0, contracts_1.check)(roadModule.deckRise(transition.before) === roadModule.deckRise(transition.after) || !roads.nearDeck(transition.id, rt.vehicle.x, rt.vehicle.z, 3), 'Move vehicle off corridor before elevation edit');
        const sync = () => { const prev = { graph: w.graph, nodes: w.nodes, pavement: w.pavement, perimeter: w.perimeter }; try {
            w.rebuildRoadGraph();
            const traffic = w.spec.trafficPattern && w.spec.trafficPattern !== 'Perimeter' ? new donor_1.DT.DistrictTraffic(w) : new donor_1.ND.NetworkTraffic(w), auto = new donor_1.ND.NetworkDriver(w, traffic);
            if (rt.auto?.cruise)
                auto.cruise.setKph(rt.auto.cruise.kilometresPerHour);
            rt.traffic = traffic;
            rt.auto = auto;
        }
        catch (e) {
            Object.assign(w, prev);
            throw e;
        } };
        return action === 'commit' ? roads.commit(id, profile, roads.revision, allowed, sync) : roads[action](allowed, sync);
    }
    if (kind.startsWith('world.infrastructure.')) {
        const f = w.editableInfrastructure(), can = (id) => allowed(id) && !(roads.profile(id).rise > 0);
        const action = kind.slice('world.infrastructure.'.length);
        if (action === 'undo' || action === 'redo')
            return f[action](can, publish);
        (0, contracts_1.check)(Array.isArray(c.ids) && c.ids.length > 0 && c.ids.length <= 12, 'Invalid corridor list');
        const p = (0, contracts_1.record)(c.profile), profile = { kind: (0, contracts_1.one)(p.kind, infra.KINDS), side: (0, contracts_1.one)(p.side, infra.SIDES) }, candidate = f.plan(c.ids.map(contracts_1.text), profile, can);
        return !!candidate && f.commit(candidate, can, publish);
    }
    if (kind === 'world.asset.place') {
        const source = builtinCatalog.get((0, contracts_1.text)(c.id));
        (0, contracts_1.check)(source, 'Unknown built-in asset');
        const point = position(c.position), rotation = (0, contracts_1.number)(c.rotation, -360, 360), scale = (0, contracts_1.number)(c.scale, .1, 5);
        d.setPlacementGuard((b) => guardAsset(w, rt, b));
        const candidate = placement.planPlacement(w, source, point, rotation, scale);
        return !!candidate && placement.commitPlacement(w, [candidate], publish);
    }
    return false;
}
//#endregion

}],
"dist/index.js":[{"./core/contracts":"dist/core/contracts.js","./core/developer-access":"dist/core/developer-access.js","./app/studio-application":"dist/app/studio-application.js","./services/persistence":"dist/services/persistence.js","./core/render-projection":"dist/core/render-projection.js"},function(require,module,exports){
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
__exportStar(require("./core/contracts"), exports);
__exportStar(require("./core/developer-access"), exports);
__exportStar(require("./app/studio-application"), exports);
__exportStar(require("./services/persistence"), exports);
__exportStar(require("./core/render-projection"), exports);

}],
"dist/services/persistence.js":[{"../core/contracts":"dist/core/contracts.js"},function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PersistenceService = exports.MAX_ARCHIVE_CHARS = exports.STORAGE_KEY = void 0;
exports.decodeArchive = decodeArchive;
exports.validateEnvelope = validateEnvelope;
const contracts_1 = require("../core/contracts");
exports.STORAGE_KEY = 'mini-studio.independent.v1.session';
exports.MAX_ARCHIVE_CHARS = 32 * 1024 * 1024;
function decodeArchive(text) { (0, contracts_1.check)(typeof text === 'string' && text.length <= exports.MAX_ARCHIVE_CHARS, 'Archive exceeds limit'); return JSON.parse(text); }
function validateEnvelope(raw) { const a = (0, contracts_1.record)(raw); (0, contracts_1.check)(a.kind === 'MINIStudioSession' && a.schemaVersion === 1 && Object.hasOwn(a, 'design') && Object.hasOwn(a, 'world') && Object.hasOwn(a, 'environment'), 'Invalid independent session archive'); return a; }
class PersistenceService {
    storage;
    constructor(storage) {
        this.storage = storage;
    }
    save(archive) { const text = JSON.stringify(archive); (0, contracts_1.check)(text.length <= exports.MAX_ARCHIVE_CHARS, 'Archive exceeds limit'); this.storage.setItem(exports.STORAGE_KEY, text); }
    load() { const text = this.storage.getItem(exports.STORAGE_KEY); return text === null ? null : decodeArchive(text); }
    clear() { this.storage.removeItem(exports.STORAGE_KEY); }
}
exports.PersistenceService = PersistenceService;
//#endregion

}],
"packages/domains/assets/AssetLibrary.js":[{},function(require,module,exports){

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssetLibrary = void 0;
exports.inspectGLB = inspectGLB;
exports.validateSVG = validateSVG;
const maxBytes = 8000000;
const maxTotal = 16000000;
function inspectGLB(bytes) { var _a, _b, _c, _d, _e; const d = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength); if (bytes.length < 20 || d.getUint32(0, true) !== 0x46546c67 || d.getUint32(4, true) !== 2 || d.getUint32(8, true) !== bytes.length)
    throw Error('Invalid GLB header'); const n = d.getUint32(12, true); if (n > bytes.length - 20 || d.getUint32(16, true) !== 0x4e4f534a)
    throw Error('Invalid GLB JSON chunk'); const j = JSON.parse(new TextDecoder().decode(bytes.subarray(20, 20 + n))); if (((_a = j.asset) === null || _a === void 0 ? void 0 : _a.version) !== '2.0' || !Array.isArray(j.meshes) || !Array.isArray(j.nodes) || j.nodes.length > 20000 || j.meshes.length > 10000)
    throw Error('Unsupported GLB document'); if ([...((_b = j.buffers) !== null && _b !== void 0 ? _b : []), ...((_c = j.images) !== null && _c !== void 0 ? _c : [])].some(x => x.uri && !/^data:/.test(x.uri)))
    throw Error('External resources not supported'); return { nodes: j.nodes.length, meshes: j.meshes.length, animations: (_e = (_d = j.animations) === null || _d === void 0 ? void 0 : _d.length) !== null && _e !== void 0 ? _e : 0 }; }
// SVG allowlist: no scripts, foreign objects, references, CSS or event handlers.
function validateSVG(source) { if (source.length > 250000 || /<!|<\?|\b(?:href|style|on[a-z]+)\s*=|url\s*\(/i.test(source))
    throw Error('Unsafe or oversized SVG'); const doc = new DOMParser().parseFromString(source, 'image/svg+xml'); const root = doc.documentElement; if (root.localName !== 'svg' || doc.querySelector('parsererror'))
    throw Error('Invalid SVG'); const tags = new Set(['svg', 'g', 'path', 'rect', 'circle', 'ellipse', 'line', 'polyline', 'polygon', 'title', 'desc']); const attrs = new Set(['xmlns', 'viewBox', 'width', 'height', 'x', 'y', 'x1', 'x2', 'y1', 'y2', 'cx', 'cy', 'r', 'rx', 'ry', 'd', 'points', 'fill', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'fill-rule', 'opacity', 'fill-opacity', 'stroke-opacity', 'transform']); Array.from(doc.querySelectorAll('*')).forEach(e => { if (!tags.has(e.localName))
    throw Error('Unsupported SVG element ' + e.localName); Array.from(e.attributes).forEach(a => { if (!attrs.has(a.name) || /url\s*\(|javascript:|https?:/i.test(a.value) && a.name !== 'xmlns')
    throw Error('Unsupported SVG attribute ' + a.name); }); }); return new XMLSerializer().serializeToString(root); }
class AssetLibrary {
    constructor() {
        this.entries = new Map();
        this.serial = 0;
    }
    get all() { return Array.from(this.entries.values()); }
    get(id) { return this.entries.get(id); }
    async import(file) { var _a; if (file.size > maxBytes || file.size < 1)
        throw Error('Asset must be 1 byte–8 MB'); const ext = (_a = file.name.split('.').pop()) === null || _a === void 0 ? void 0 : _a.toLowerCase(); const bytes = new Uint8Array(await file.arrayBuffer()); let kind; let data; switch (ext) {
        case 'glb':
            inspectGLB(bytes);
            kind = 'Model';
            data = await this.encode(file);
            break;
        case 'svg':
            kind = 'Vector';
            data = validateSVG(new TextDecoder().decode(bytes));
            break;
        case 'png':
        case 'jpg':
        case 'jpeg':
        case 'webp':
            kind = 'Raster';
            data = await this.encode(new Blob([bytes], { type: ext === 'png' ? 'image/png' : ext === 'webp' ? 'image/webp' : 'image/jpeg' }));
            break;
        default: throw Error('Unsupported asset format');
    } if (this.entries.size >= 64 || this.all.reduce((n, a) => n + a.bytes, 0) + file.size > maxTotal)
        throw Error('Asset library budget exceeded'); const entry = { id: 'asset-' + (++this.serial), name: file.name.slice(0, 120), kind, data, bytes: file.size, source: 'User supplied; rights not verified' }; this.entries.set(entry.id, entry); return entry; }
    // Restore atomically; validate every record and recompute the actual payload size.
    restore(raw) { if (!Array.isArray(raw) || raw.length > 64)
        throw Error('Invalid catalog'); const staged = new Map(); let total = 0, serial = 0; raw.forEach((v) => { if (!v || typeof v.id !== 'string' || !/^asset-[1-9][0-9]{0,8}$/.test(v.id) || staged.has(v.id) || typeof v.name !== 'string' || v.name.length > 120 || !['Raster', 'Vector', 'Model'].includes(v.kind) || typeof v.data !== 'string')
        throw Error('Invalid catalog entry'); let bytes, data = v.data; if (v.kind === 'Vector') {
        data = validateSVG(v.data);
        bytes = new TextEncoder().encode(data).length;
    }
    else {
        const match = /^data:([^;,]*);base64,([A-Za-z0-9+/]+={0,2})$/.exec(v.data);
        if (!match || match[2].length > Math.ceil(maxBytes / 3) * 4)
            throw Error('Invalid binary asset');
        const bin = Uint8Array.from(atob(match[2]), c => c.charCodeAt(0));
        bytes = bin.length;
        if (v.kind === 'Model') {
            inspectGLB(bin);
        }
        else {
            if (!/^image\/(png|jpeg|webp)$/.test(match[1]))
                throw Error('Invalid raster MIME');
            const png = bin.length > 8 && bin[0] === 137 && bin[1] === 80 && bin[2] === 78 && bin[3] === 71, jpeg = bin.length > 3 && bin[0] === 255 && bin[1] === 216 && bin[2] === 255, webp = bin.length > 12 && String.fromCharCode(...bin.subarray(0, 4)) === 'RIFF' && String.fromCharCode(...bin.subarray(8, 12)) === 'WEBP';
            if (!{ 'image/png': png, 'image/jpeg': jpeg, 'image/webp': webp }[match[1]])
                throw Error('Invalid raster signature');
        }
    } total += bytes; if (bytes < 1 || bytes > maxBytes || total > maxTotal)
        throw Error('Catalog byte budget exceeded'); serial = Math.max(serial, Number(v.id.slice(6))); staged.set(v.id, { id: v.id, name: v.name, kind: v.kind, data, bytes, source: 'User supplied; rights not verified' }); }); this.entries.clear(); staged.forEach((v, k) => this.entries.set(k, v)); this.serial = serial; }
    remove(id) { this.entries.delete(id); }
    encode(blob) { return new Promise((resolve, reject) => { const r = new FileReader(); r.onload = () => resolve(String(r.result)); r.onerror = reject; r.readAsDataURL(blob); }); }
}
exports.AssetLibrary = AssetLibrary;
// #endregion


}],
"packages/domains/assets/ModelPreview.js":[{"./AssetLibrary":"packages/domains/assets/AssetLibrary.js"},function(require,module,exports){

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.inspectModelGeometry = inspectModelGeometry;
exports.fitEnvelope = fitEnvelope;
exports.wireframeSVG = wireframeSVG;
const AssetLibrary_1 = require("./AssetLibrary");
const identity = () => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
const multiply = (a, b) => Array.from({ length: 16 }, (_, i) => { const row = i % 4, col = i - row; return a[row] * b[col] + a[row + 4] * b[col + 1] + a[row + 8] * b[col + 2] + a[row + 12] * b[col + 3]; });
function local(n) { var _a, _b, _c; if (n.matrix) {
    if (n.matrix.length !== 16 || n.matrix.some(v => !Number.isFinite(v)) || n.matrix[3] !== 0 || n.matrix[7] !== 0 || n.matrix[11] !== 0 || n.matrix[15] !== 1)
        throw Error('Invalid affine node matrix');
    return n.matrix;
} const t = (_a = n.translation) !== null && _a !== void 0 ? _a : [0, 0, 0], s = (_b = n.scale) !== null && _b !== void 0 ? _b : [1, 1, 1], q = (_c = n.rotation) !== null && _c !== void 0 ? _c : [0, 0, 0, 1]; if (t.length !== 3 || s.length !== 3 || q.length !== 4 || [...t, ...s, ...q].some(v => !Number.isFinite(v)))
    throw Error('Invalid transform'); const norm = Math.hypot(...q); if (norm < 1e-8)
    throw Error('Invalid rotation'); const [x, y, z, w] = q.map(v => v / norm); return [(1 - 2 * (y * y + z * z)) * s[0], 2 * (x * y + w * z) * s[0], 2 * (x * z - w * y) * s[0], 0, 2 * (x * y - w * z) * s[1], (1 - 2 * (x * x + z * z)) * s[1], 2 * (y * z + w * x) * s[1], 0, 2 * (x * z + w * y) * s[2], 2 * (y * z - w * x) * s[2], (1 - 2 * (x * x + y * y)) * s[2], 0, ...t, 1]; }
const budget = 300000;
function inspectModelGeometry(bytes) {
    var _a, _b, _c;
    (0, AssetLibrary_1.inspectGLB)(bytes);
    const header = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength), jsonLen = header.getUint32(12, true), start = 20 + jsonLen;
    const doc = JSON.parse(new TextDecoder().decode(bytes.subarray(20, start)));
    if (start + 8 > bytes.length || header.getUint32(start + 4, true) !== 0x004e4942 || ((_a = doc.buffers) === null || _a === void 0 ? void 0 : _a.length) !== 1 || doc.buffers[0].uri)
        throw Error('Preview requires one embedded GLB binary buffer');
    const length = header.getUint32(start, true);
    if (start + 8 + length > bytes.length || doc.buffers[0].byteLength > length)
        throw Error('Truncated GLB binary');
    const bin = new DataView(bytes.buffer, bytes.byteOffset + start + 8, length);
    const range = (index, types, type, components) => { var _a, _b, _c, _d, _e; const a = (_a = doc.accessors) === null || _a === void 0 ? void 0 : _a[index], v = (_b = doc.bufferViews) === null || _b === void 0 ? void 0 : _b[a === null || a === void 0 ? void 0 : a.bufferView]; if (!a || !v || a.sparse || a.normalized || a.type !== type || !types.includes(a.componentType) || v.buffer !== 0 || !Number.isSafeInteger(a.count) || a.count < 1 || a.count > budget * 3)
        throw Error('Unsupported preview accessor'); const unit = a.componentType === 5121 ? 1 : a.componentType === 5123 ? 2 : 4, stride = (_c = v.byteStride) !== null && _c !== void 0 ? _c : unit * components, base = (_d = v.byteOffset) !== null && _d !== void 0 ? _d : 0, offset = (_e = a.byteOffset) !== null && _e !== void 0 ? _e : 0, end = offset + (a.count - 1) * stride + unit * components; if (![base, offset, stride, v.byteLength].every(Number.isSafeInteger) || base < 0 || offset < 0 || stride < unit * components || stride % unit !== 0 || end > v.byteLength || base + v.byteLength > length)
        throw Error('Accessor outside buffer'); return { a, base: base + offset, stride }; };
    const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
    let vertices = 0, triangles = 0;
    const sample = [];
    const visited = new Set();
    const visit = (id, parent, depth) => {
        var _a;
        if (depth > 64 || visited.has(id))
            throw Error('Cyclic or shared scene nodes unsupported');
        visited.add(id);
        const node = doc.nodes[id];
        if (!node || node.skin !== undefined)
            throw Error('Preview supports static unskinned geometry only');
        const m = multiply(parent, local(node));
        if (node.mesh !== undefined) {
            const mesh = doc.meshes[node.mesh];
            if (!mesh || !Array.isArray(mesh.primitives))
                throw Error('Invalid mesh');
            mesh.primitives.forEach(p => { var _a, _b, _c, _d, _e; if (((_a = p.mode) !== null && _a !== void 0 ? _a : 4) !== 4 || ((_b = p.targets) === null || _b === void 0 ? void 0 : _b.length) || ((_c = p.extensions) === null || _c === void 0 ? void 0 : _c.KHR_draco_mesh_compression) || ((_d = p.attributes) === null || _d === void 0 ? void 0 : _d.POSITION) === undefined)
                throw Error('Only uncompressed static triangle primitives supported'); const pos = range(p.attributes.POSITION, [5126], 'VEC3', 3); vertices += pos.a.count; if (vertices > budget)
                throw Error('Preview vertex budget exceeded'); const coords = new Float32Array(pos.a.count * 3); for (let i = 0; i < pos.a.count; i++) {
                const o = pos.base + i * pos.stride, x = bin.getFloat32(o, true), y = bin.getFloat32(o + 4, true), z = bin.getFloat32(o + 8, true);
                for (let j = 0; j < 3; j++) {
                    const v = m[j] * x + m[j + 4] * y + m[j + 8] * z + m[j + 12];
                    if (!Number.isFinite(v) || Math.abs(v) > 1e6)
                        throw Error('Invalid transformed position');
                    coords[i * 3 + j] = v;
                    min[j] = Math.min(min[j], v);
                    max[j] = Math.max(max[j], v);
                }
            } const idx = p.indices === undefined ? undefined : range(p.indices, [5121, 5123, 5125], 'SCALAR', 1); const count = (_e = idx === null || idx === void 0 ? void 0 : idx.a.count) !== null && _e !== void 0 ? _e : pos.a.count; if (count % 3 || triangles + count / 3 > budget)
                throw Error('Invalid or oversized triangle list'); const get = (i) => { if (!idx)
                return i; const o = idx.base + i * idx.stride; return idx.a.componentType === 5121 ? bin.getUint8(o) : idx.a.componentType === 5123 ? bin.getUint16(o, true) : bin.getUint32(o, true); }; const stride = Math.max(1, Math.ceil(count / 3 / 1200)); for (let i = 0; i < count; i += 3) {
                const a = get(i), b = get(i + 1), c = get(i + 2);
                if (Math.max(a, b, c) >= pos.a.count)
                    throw Error('Index outside vertex array');
                if ((i / 3) % stride === 0 && sample.length < 10800) {
                    [a, b, c].forEach(k => sample.push(coords[k * 3], coords[k * 3 + 1], coords[k * 3 + 2]));
                }
            } triangles += count / 3; });
        }
        ((_a = node.children) !== null && _a !== void 0 ? _a : []).forEach(child => visit(child, m, depth + 1));
    };
    const scene = (_b = doc.scenes) === null || _b === void 0 ? void 0 : _b[(_c = doc.scene) !== null && _c !== void 0 ? _c : 0];
    if (!scene || !Array.isArray(scene.nodes))
        throw Error('Missing scene');
    scene.nodes.forEach(n => visit(n, identity(), 0));
    if (!vertices || !triangles)
        throw Error('No preview geometry');
    return { min, max, size: max.map((v, i) => v - min[i]), vertices, triangles, sample: Float32Array.from(sample) };
}
function fitEnvelope(model, target) { if (target.some(v => !Number.isFinite(v) || v <= 0) || Math.max(...model.size) <= 0)
    throw Error('Invalid fitting envelope'); const scale = Math.min(...model.size.map((v, i) => v > 1e-8 ? target[i] / v : Infinity)); return { scale, size: model.size.map(v => v * scale), translation: model.min.map((v, i) => -(v + model.max[i]) * .5 * scale) }; }
function wireframeSVG(model, yawDegrees) { const a = yawDegrees * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), center = model.min.map((v, i) => (v + model.max[i]) / 2), scale = 100 / Math.max(1e-8, Math.hypot(...model.size)); const project = (i) => { const x = model.sample[i] - center[0], y = model.sample[i + 1] - center[1], z = model.sample[i + 2] - center[2]; return `${(120 + (x * c - z * s) * scale).toFixed(2)} ${(80 - (y * .9 + (x * s + z * c) * .435) * scale).toFixed(2)}`; }; const paths = []; for (let i = 0; i < model.sample.length; i += 9)
    paths.push(`M${project(i)}L${project(i + 3)}L${project(i + 6)}Z`); return `<svg viewBox="0 0 240 160" role="img" aria-label="Sampled imported geometry wireframe" style="width:100%;max-height:180px;background:#101722;border-radius:8px"><path d="${paths.join('')}" fill="none" stroke="#8ecbdc" stroke-width=".55"/></svg>`; }
// #endregion


}],
"packages/domains/autonomy/AutonomousDriver.js":[{"./CruiseSpeed":"packages/domains/autonomy/CruiseSpeed.js","../world/ProceduralWorld":"packages/domains/world/ProceduralWorld.js"},function(require,module,exports){

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AutonomousDriver = exports.TrafficPool = void 0;
const CruiseSpeed_1 = require("./CruiseSpeed");
const ProceduralWorld_1 = require("../world/ProceduralWorld");
const tau = 2 * Math.PI;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
class TrafficPool {
    get phase() { return this.world.signalPhase(this.time); }
    constructor(world) {
        this.world = world;
        this.time = 0;
        this.agents = Array.from({ length: world.spec.traffic }, (_, i) => ({ angle: (0, ProceduralWorld_1.wrap)(.45 + i * tau / Math.max(1, world.spec.traffic)), x: 0, z: 0, heading: 0, speed: 5 + (i % 3) * .5, lane: i % 2 }));
        this.publish();
    }
    publish() { this.agents.forEach(a => { const r = this.world.laneRadius + a.lane * 4; a.x = r * Math.sin(a.angle); a.z = r * Math.cos(a.angle); a.heading = a.angle + Math.PI / 2; /* +Z-forward tangent: dx=cos(a), dz=-sin(a) */ }); }
    step(dt, ego) { this.time += dt; const ea = ego ? this.world.angle(ego.x, ego.z) : 0; this.agents.forEach(a => { const r = this.world.laneRadius + a.lane * 4; const desired = 5.5; let gap = Infinity; this.agents.forEach(b => { if (a !== b && a.lane === b.lane)
        gap = Math.min(gap, (0, ProceduralWorld_1.wrap)(b.angle - a.angle) * r); }); if (ego && Math.abs(Math.hypot(ego.x, ego.z) - r) < 1.9)
        gap = Math.min(gap, (0, ProceduralWorld_1.wrap)(ea - a.angle) * r); const gate = this.phase === 'Red' ? (0, ProceduralWorld_1.wrap)(this.world.signalAngle - .11 - a.angle) * r : Infinity; const target = Math.min(desired, Math.max(0, (gap - 6) * .65), Math.sqrt(2 * 2 * Math.max(0, gate - 2.5))); a.speed += clamp(target - a.speed, -4 * dt, 2 * dt); a.angle = (0, ProceduralWorld_1.wrap)(a.angle + a.speed / r * dt); }); this.publish(); }
    gap(ego) { const a = this.world.angle(ego.x, ego.z); let gap = Infinity; this.agents.forEach(b => { if (Math.abs(Math.hypot(ego.x, ego.z) - (this.world.laneRadius + b.lane * 4)) < 2.5)
        gap = Math.min(gap, (0, ProceduralWorld_1.wrap)(b.angle - a) * this.world.laneRadius); }); return gap; }
}
exports.TrafficPool = TrafficPool;
class AutonomousDriver {
    constructor(world, traffic, cruise = new CruiseSpeed_1.CruiseSpeed(8, 35)) {
        this.world = world;
        this.traffic = traffic;
        this.state = 'Idle';
        this.lastAngle = 0;
        this.progress = 0;
        this.goal = tau;
        this.input = { throttle: 0, brake: 1, steer: 0, gear: 1 };
        this.cruise = cruise;
    }
    start(v, laps = 1) { this.lastAngle = this.world.angle(v.x, v.z); this.progress = 0; this.goal = tau * clamp(laps, 1, 3); this.state = 'Following'; }
    stop() { this.state = 'Idle'; this.input.throttle = 0; this.input.brake = 1; this.input.steer = 0; }
    control(v) { const a = this.world.angle(v.x, v.z), d = Math.atan2(Math.sin(a - this.lastAngle), Math.cos(a - this.lastAngle)); this.progress += d; this.lastAngle = a; const remaining = Math.max(0, (this.goal - this.progress) * this.world.laneRadius); const radial = Math.abs(Math.hypot(v.x, v.z) - this.world.laneRadius); const gap = this.traffic.gap(v); const ahead = clamp(4 + v.speed * .65, 4, 10), target = this.world.pose(a + ahead / this.world.laneRadius); const dx = target[0] - v.x, dz = target[2] - v.z; const localX = Math.cos(v.heading) * dx - Math.sin(v.heading) * dz; const angle = Math.atan2(2 * v.base * localX, dx * dx + dz * dz); const maxSteer = 35 / (1 + Math.pow(v.speed / 13, 1.5)); this.input.steer = clamp(angle * 180 / Math.PI / maxSteer, -1, 1); const gate = this.traffic.phase === 'Red' ? (0, ProceduralWorld_1.wrap)(this.world.signalAngle - .11 - a) * this.world.laneRadius : Infinity; const speed = Math.min(this.cruise.metresPerSecond, Math.sqrt(2 * 2.2 * remaining), Math.max(0, (gap - 7) * .65), Math.sqrt(2 * 2 * Math.max(0, gate - 3))); this.state = remaining < .8 && v.speed < .2 ? 'Arrived' : radial > 7 ? 'Recovery' : gap < 11 || gate < 18 ? 'Yielding' : 'Following'; const desired = this.state === 'Arrived' || this.state === 'Recovery' ? 0 : speed; this.input.throttle = clamp((desired - v.speed) * .22, 0, .65); this.input.brake = clamp((v.speed - desired) * .55 + (desired < .15 ? .35 : 0), 0, 1); return this.input; }
}
exports.AutonomousDriver = AutonomousDriver;
// #endregion


}],
"packages/domains/autonomy/CruiseSpeed.js":[{},function(require,module,exports){

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CruiseSpeed = void 0;
// #region Driver-owned cruise request: units m/s, UI in km/h
class CruiseSpeed {
    constructor(baseline, maximumKph) {
        this.baseline = baseline;
        this.maximumKph = maximumKph;
        this.requested = baseline;
    }
    get metresPerSecond() { return this.requested; }
    get kilometresPerHour() { return Math.round(this.requested * 3.6); }
    get minimumKph() { return 10; }
    setKph(value) { if (!Number.isFinite(value))
        return; this.requested = Math.max(this.minimumKph, Math.min(this.maximumKph, value)) / 3.6; }
    adjust(direction) { const k = this.kilometresPerHour; this.setKph(direction === 1 ? Math.floor(k / 5) * 5 + 5 : Math.ceil(k / 5) * 5 - 5); }
    reset() { this.requested = this.baseline; }
}
exports.CruiseSpeed = CruiseSpeed;
// #endregion


}],
"packages/domains/autonomy/DistrictTraffic.js":[{"./NetworkDriver":"packages/domains/autonomy/NetworkDriver.js","../world/RoadNetwork":"packages/domains/world/RoadNetwork.js","./IntersectionReservation":"packages/domains/autonomy/IntersectionReservation.js","./FairReservation":"packages/domains/autonomy/FairReservation.js","./ManualConflictOccupancy":"packages/domains/autonomy/ManualConflictOccupancy.js"},function(require,module,exports){

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DistrictTraffic = void 0;
const NetworkDriver_1 = require("./NetworkDriver");
const RoadNetwork_1 = require("../world/RoadNetwork");
const IntersectionReservation_1 = require("./IntersectionReservation");
const FairReservation_1 = require("./FairReservation");
const ManualConflictOccupancy_1 = require("./ManualConflictOccupancy");
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
// #region Interior loops, persistent pools, exclusive intersection admission
class DistrictTraffic extends NetworkDriver_1.NetworkTraffic {
    constructor(world) {
        var _a;
        super(world);
        this.candidate = { x: 0, z: 0, heading: 0 };
        this.scratch = { x: 0, z: 0, heading: 0 };
        this.egoConflicts = [];
        this.egoCursor = 0;
        this.egoGate = Infinity;
        this.blockedMoves = 0;
        this.manualOccupancy = new ManualConflictOccupancy_1.ManualConflictOccupancy(world.nodes);
        this.reservation = world.spec.trafficPattern === 'FairDistrict' ? new FairReservation_1.FairReservation(9) : new IntersectionReservation_1.IntersectionReservation(9);
        const loops = [[0, 3, 4, 1], [1, 4, 5, 2], [3, 6, 7, 4], [4, 7, 8, 5], [0, 3, 6, 7, 8, 5, 2, 1]];
        this.routes = loops.map(ids => { const path = new RoadNetwork_1.LanePath(world.graph, ids, true, !!world.pavement); return { path, conflicts: (0, IntersectionReservation_1.compileConflicts)(path, world.nodes), signals: world.signals.compile(path, world.nodes) }; });
        this.targetSpeed = new Float64Array(this.agents.length);
        const spawn = world.mission((_a = world.spec.destination) !== null && _a !== void 0 ? _a : 8).points[0];
        this.agents.forEach((a, i) => { const lane = i % this.routes.length, path = this.routes[lane].path; let placed = false; for (let j = 0; j < 64 && !placed; j++) {
            const angle = (20 + Math.floor(i / this.routes.length) * path.length / 3 + j * 7) % path.length;
            path.sample(angle, this.candidate);
            if (Math.hypot(spawn.x - this.candidate.x, spawn.z - this.candidate.z) < 12 || world.nodes.some(n => Math.hypot(n.x - this.candidate.x, n.z - this.candidate.z) < 13) || this.agents.slice(0, i).some(b => Math.hypot(b.x - this.candidate.x, b.z - this.candidate.z) < 11))
                continue;
            Object.assign(a, this.candidate, { angle, lane, speed: 0 });
            placed = true;
        } if (!placed)
            throw Error('Unable to safely place district traffic'); });
    }
    clearReservation() { this.egoPath = undefined; this.egoConflicts = []; this.egoGate = Infinity; }
    reservationDistance(path, cursor, _ego) { if (path !== this.egoPath) {
        this.egoPath = path;
        this.egoConflicts = (0, IntersectionReservation_1.compileConflicts)(path, this.world.nodes);
    } this.egoCursor = cursor; return this.egoGate; }
    gate(id, path, conflicts, cursor) { let stop = Infinity; conflicts.forEach(c => { const d = (0, IntersectionReservation_1.ahead)(c.center, cursor, path.length, path.closed); const inside = path.closed ? (d <= 11 || d >= path.length - 10) : d >= -10 && d <= 11; const approaching = d > 11 && d < 23; if (inside || approaching) {
        if (this.manualOccupancy.blocks(c.junction, id, this.reservation.owner(c.junction))) {
            if (this.reservation instanceof FairReservation_1.FairReservation)
                this.reservation.request(c.junction, id, false);
            stop = Math.min(stop, Math.max(0, d - 11));
            return;
        }
        const granted = this.reservation instanceof FairReservation_1.FairReservation ? this.reservation.request(c.junction, id, inside || this.world.spec.signals !== 'Coordinated' || this.world.signals.aspect(c.junction, c.axis, this.time) === 'Green') : this.reservation.request(c.junction, id);
        if (!granted)
            stop = Math.min(stop, Math.max(0, d - 11));
    } }); return stop; }
    step(dt, ego) {
        this.time += dt;
        this.manualOccupancy.publish(ego, ego ? (this.egoPath ? 'Autonomous' : 'Manual') : 'Absent');
        this.reservation.begin();
        // Retain existing owners before allocating any new conflict zone.
        const keep = (id, path, conflicts, cursor) => conflicts.forEach(c => { const d = (0, IntersectionReservation_1.ahead)(c.center, cursor, path.length, path.closed); if (this.reservation.owner(c.junction) === id && (path.closed ? (d < 23 || d > path.length - 10) : d < 23 && d > -10))
            this.reservation.request(c.junction, id); });
        if (ego && this.egoPath) {
            this.egoCursor = this.egoPath.project(ego.x, ego.z, this.egoCursor, 12);
            keep(0, this.egoPath, this.egoConflicts, this.egoCursor);
        }
        this.agents.forEach((a, i) => { const r = this.routes[a.lane]; keep(i + 1, r.path, r.conflicts, a.angle); });
        this.reservation.end();
        if (this.reservation instanceof FairReservation_1.FairReservation) {
            if (ego && this.egoPath)
                this.gate(0, this.egoPath, this.egoConflicts, this.egoCursor);
            this.agents.forEach((a, i) => { const r = this.routes[a.lane]; this.gate(i + 1, r.path, r.conflicts, a.angle); });
            this.reservation.resolve();
        }
        this.egoGate = ego && this.egoPath ? this.gate(0, this.egoPath, this.egoConflicts, this.egoCursor) : Infinity;
        this.agents.forEach((a, i) => {
            const r = this.routes[a.lane], path = r.path;
            let target = 5.4;
            const gate = this.gate(i + 1, path, r.conflicts, a.angle);
            target = Math.min(target, Math.sqrt(5 * Math.max(0, gate - .4)));
            if (this.world.spec.signals === 'Coordinated') {
                const signal = this.world.signals.distance(r.signals, a.angle, path.length, true, this.time);
                target = Math.min(target, Math.sqrt(5 * Math.max(0, signal - .6)));
            }
            const observe = (b) => { const dx = b.x - a.x, dz = b.z - a.z; if (dx * dx + dz * dz > 400)
                return; const s = path.project(b.x, b.z, a.angle, 24); path.sample(s, this.scratch); const gap = (0, IntersectionReservation_1.ahead)(s, a.angle, path.length, true); if (gap < 22 && Math.hypot(this.scratch.x - b.x, this.scratch.z - b.z) < 2.4)
                target = Math.min(target, Math.max(0, (gap - 6) * .7)); };
            this.agents.forEach(b => { if (a !== b)
                observe(b); });
            if (ego)
                observe(ego);
            this.targetSpeed[i] = target;
        });
        this.agents.forEach((a, i) => {
            var _a;
            const r = this.routes[a.lane], speed = Math.max(0, a.speed + clamp(this.targetSpeed[i] - a.speed, -5 * dt, 2 * dt)), angle = (a.angle + speed * dt) % r.path.length;
            r.path.sample(angle, this.candidate);
            // Conservative expansion covers one bounded movement step; not full rigid-body CCD.
            const margin = .12 + speed * dt + ((_a = ego === null || ego === void 0 ? void 0 : ego.speed) !== null && _a !== void 0 ? _a : 0) * dt;
            const blocked = this.agents.some(b => b !== a && (0, IntersectionReservation_1.footprintOverlap)(this.candidate, b, margin, 1.92, .95)) || (ego !== undefined && (0, IntersectionReservation_1.footprintOverlap)(this.candidate, ego, margin, 1.92, .95, 2.05, 1.02));
            if (blocked) {
                a.speed = 0;
                this.blockedMoves++;
                return;
            }
            a.speed = speed;
            a.angle = angle;
            Object.assign(a, this.candidate);
        });
    }
    gap(ego) { let gap = Infinity; this.agents.forEach(a => { const dx = a.x - ego.x, dz = a.z - ego.z, f = dx * Math.sin(ego.heading) + dz * Math.cos(ego.heading), l = dx * Math.cos(ego.heading) - dz * Math.sin(ego.heading); if (f > 0 && Math.abs(l) < 2.6)
        gap = Math.min(gap, f); }); return gap; }
}
exports.DistrictTraffic = DistrictTraffic;
// #endregion


}],
"packages/domains/autonomy/FairReservation.js":[{},function(require,module,exports){

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FairReservation = void 0;
// #region Oldest eligible request wins, deterministic ties by participant ID.
// Queue entries are refreshed once per tick; owners must be retained until clear.
class FairReservation {
    constructor(junctions, participants = 13) {
        this.junctions = junctions;
        this.participants = participants;
        this.tick = 0;
        this.grants = 0;
        this.releases = 0;
        this.maxWaitTicks = 0;
        this.owners = new Int16Array(junctions).fill(-1);
        this.age = new Int32Array(junctions * participants).fill(-1);
        this.seen = new Int32Array(this.age.length).fill(-1);
        this.eligible = new Uint8Array(this.age.length);
        this.retained = new Int32Array(junctions).fill(-1);
    }
    begin() { this.tick++; }
    owner(j) { return this.owners[j]; }
    request(j, id, eligible = true) { const k = j * this.participants + id; if (this.owners[j] === id) {
        this.retained[j] = this.tick;
        return true;
    } if (this.age[k] < 0 || (this.seen[k] !== this.tick - 1 && this.seen[k] !== this.tick))
        this.age[k] = this.tick; this.seen[k] = this.tick; this.eligible[k] = eligible ? 1 : 0; return false; }
    end() { for (let j = 0; j < this.junctions; j++)
        if (this.owners[j] !== -1 && this.retained[j] !== this.tick) {
            this.owners[j] = -1;
            this.releases++;
        } }
    resolve() { for (let j = 0; j < this.junctions; j++) {
        if (this.owners[j] !== -1)
            continue;
        let winner = -1, oldest = Infinity;
        for (let id = 0; id < this.participants; id++) {
            const k = j * this.participants + id;
            if (this.seen[k] === this.tick && this.eligible[k] && this.age[k] < oldest) {
                oldest = this.age[k];
                winner = id;
            }
        }
        if (winner !== -1) {
            this.owners[j] = winner;
            this.retained[j] = this.tick;
            this.grants++;
            this.maxWaitTicks = Math.max(this.maxWaitTicks, this.tick - oldest);
            this.age[j * this.participants + winner] = -1;
        }
    } }
    snapshot() { return Array.from(this.owners); }
}
exports.FairReservation = FairReservation;
// #endregion


}],
"packages/domains/autonomy/IntersectionReservation.js":[{},function(require,module,exports){

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IntersectionReservation = exports.ahead = exports.compileConflicts = void 0;
exports.footprintOverlap = footprintOverlap;
const compileConflicts = (path, nodes) => nodes.flatMap(n => {
    const s = path.project(n.x, n.z, 0, path.length), p = path.sample(s, { x: 0, z: 0, heading: 0 });
    return Math.hypot(p.x - n.x, p.z - n.z) < 5.5 && (path.closed || (s > 8 && s < path.length - 3)) ? [{ junction: n.id, center: s, entry: s - 11, exit: s + 10, axis: Math.abs(Math.sin(path.sample(s - 8, p).heading)) > .707 ? 'X' : 'Z' }] : [];
});
exports.compileConflicts = compileConflicts;
const ahead = (s, cursor, length, closed) => closed ? ((s - cursor) % length + length) % length : s - cursor;
exports.ahead = ahead;
class IntersectionReservation {
    constructor(count) {
        this.tick = 0;
        this.grants = 0;
        this.releases = 0;
        this.owners = new Int16Array(count).fill(-1);
        this.lastRequest = new Int32Array(count).fill(-1);
    }
    begin() { this.tick++; }
    owner(junction) { return this.owners[junction]; }
    request(junction, id) { const owner = this.owners[junction]; if (owner !== -1 && owner !== id)
        return false; if (owner === -1) {
        this.owners[junction] = id;
        this.grants++;
    } this.lastRequest[junction] = this.tick; return true; }
    end() { this.owners.forEach((id, j) => { if (id !== -1 && this.lastRequest[j] !== this.tick) {
        this.owners[j] = -1;
        this.releases++;
    } }); }
    snapshot() { return Array.from(this.owners); }
}
exports.IntersectionReservation = IntersectionReservation;
// Oriented bounding-box SAT at a pose, with optional conservative margin.
function footprintOverlap(a, b, margin = 0, al = 2.05, aw = 1.02, bl = 1.92, bw = .95) {
    const dx = b.x - a.x, dz = b.z - a.z, ax = Math.sin(a.heading), az = Math.cos(a.heading), bx = Math.sin(b.heading), bz = Math.cos(b.heading), c = Math.abs(ax * bx + az * bz), s = Math.abs(ax * bz - az * bx);
    return Math.abs(dx * ax + dz * az) < al + bl * c + bw * s + margin && Math.abs(dx * az - dz * ax) < aw + bl * s + bw * c + margin && Math.abs(dx * bx + dz * bz) < bl + al * c + aw * s + margin && Math.abs(dx * bz - dz * bx) < bw + al * s + aw * c + margin;
}
// #endregion


}],
"packages/domains/autonomy/ManualConflictOccupancy.js":[{},function(require,module,exports){

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ManualConflictOccupancy = void 0;
// #region Persistent manual-driver occupancy publication
// Conservative junction circle: a human driver is not commanded by the reservation system.
// Existing owners are allowed to clear, but new civilian admissions are blocked while occupied.
class ManualConflictOccupancy {
    constructor(nodes, radius = 13) {
        this.nodes = nodes;
        this.radius = radius;
        this.occupied = new Uint8Array(nodes.length);
    }
    publish(ego, authority) {
        this.occupied.fill(0);
        if (authority !== 'Manual' || !ego)
            return;
        const limit = this.radius * this.radius;
        this.nodes.forEach(n => { const x = ego.x - n.x, z = ego.z - n.z; this.occupied[n.id] = x * x + z * z <= limit ? 1 : 0; });
    }
    blocks(junction, participant, owner) { return participant !== 0 && this.occupied[junction] === 1 && owner !== participant; }
    snapshot() { return Array.from(this.occupied); }
}
exports.ManualConflictOccupancy = ManualConflictOccupancy;
// #endregion


}],
"packages/domains/autonomy/MetroDriver.js":[{"./CruiseSpeed":"packages/domains/autonomy/CruiseSpeed.js","./AutonomousDriver":"packages/domains/autonomy/AutonomousDriver.js","./PrecisionSteering":"packages/domains/autonomy/PrecisionSteering.js"},function(require,module,exports){

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MetroDriver = exports.MetroTraffic = void 0;
const CruiseSpeed_1 = require("./CruiseSpeed");
const AutonomousDriver_1 = require("./AutonomousDriver");
const PrecisionSteering_1 = require("./PrecisionSteering");
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
// #region Traffic pool on a separate parallel arterial, no ego-route crossings in this pass
class MetroTraffic extends AutonomousDriver_1.TrafficPool {
    constructor(metro) {
        super(metro);
        this.metro = metro;
        this.agents.forEach((a, i) => { a.x = -88 + (i % 2 ? 1.55 : -1.55); a.z = 25 + Math.floor(i / 2) * 24; a.heading = i % 2 ? 0 : Math.PI; a.speed = 4 + (i % 3) * .6; });
    }
    get phase() { return 'Green'; }
    step(dt, ego) { this.time += dt; for (const a of this.agents) {
        const direction = Math.cos(a.heading);
        let gap = Infinity;
        for (const b of this.agents)
            if (a !== b && a.x === b.x) {
                const d = (b.z - a.z) * direction;
                if (d > 0)
                    gap = Math.min(gap, d);
            }
        if (ego && Math.abs(ego.x - a.x) < 2.6) {
            const d = (ego.z - a.z) * direction;
            if (d > 0)
                gap = Math.min(gap, d);
        }
        const speed = Math.min(5.5, Math.max(0, (gap - 7) * .65));
        a.speed += clamp(speed - a.speed, -4 * dt, 2 * dt);
        a.z += direction * a.speed * dt;
        if (ego && Math.abs(a.z - ego.z) > 200) {
            const next = ego.z + direction * -176;
            if (this.agents.every(b => b === a || b.x !== a.x || Math.abs(b.z - next) > 15))
                a.z = next;
        }
    } }
    rebase(shift) { for (const a of this.agents)
        a.z -= shift; }
    gap(ego) { let gap = Infinity; for (const a of this.agents) {
        const dx = a.x - ego.x, dz = a.z - ego.z, f = dx * Math.sin(ego.heading) + dz * Math.cos(ego.heading), l = dx * Math.cos(ego.heading) - dz * Math.sin(ego.heading);
        if (f > 0 && Math.abs(l) < 2.6)
            gap = Math.min(gap, f);
    } return gap; }
}
exports.MetroTraffic = MetroTraffic;
// #endregion
// #region Unbounded mission lifecycle with finite resident geometry
class MetroDriver extends AutonomousDriver_1.AutonomousDriver {
    constructor(metro, metroTraffic) {
        super(metro, metroTraffic, new CruiseSpeed_1.CruiseSpeed(7, 40));
        this.metro = metro;
        this.metroTraffic = metroTraffic;
        this.cursor = 0;
        this.here = { x: 0, z: 0, heading: 0 };
        this.steering = new PrecisionSteering_1.PrecisionSteering();
        this.route = metro.path;
        this.goal = Infinity;
    }
    get path() { return this.route; }
    sync(v) { this.route = this.metro.path; this.cursor = this.route.project(v.x, v.z, 0, this.route.length); this.progress = this.cursor / this.route.length * Math.PI * 2; }
    start(v, _laps = 1) { this.sync(v); this.route.sample(this.cursor, this.here); if (Math.hypot(v.x - this.here.x, v.z - this.here.z) > 2.5 || Math.cos(v.heading - this.here.heading) < .5)
        throw Error('Align with the metro tour route or reset to its spawn'); this.state = 'Following'; }
    control(v) { if (this.route !== this.metro.path)
        this.sync(v); this.cursor = this.route.project(v.x, v.z, this.cursor, 12); this.route.sample(this.cursor, this.here); this.progress = this.cursor / this.route.length * Math.PI * 2; const error = Math.hypot(v.x - this.here.x, v.z - this.here.z); this.steering.evaluate(this.route, this.cursor, v, this.here, this.cruise.metresPerSecond); this.input.steer = this.steering.steer; const gap = this.metroTraffic.gap(v); const speed = Math.min(this.steering.speed, Math.max(0, (gap - 7) * .65)); this.state = error > 3 ? 'Recovery' : gap < 11 ? 'Yielding' : 'Following'; const target = this.state === 'Recovery' ? 0 : speed; this.input.throttle = clamp((target - v.speed) * .22, 0, .65); this.input.brake = clamp((v.speed - target) * .55 + (target < .15 ? .35 : 0), 0, 1); return this.input; }
}
exports.MetroDriver = MetroDriver;
// #endregion


}],
"packages/domains/autonomy/NetworkDriver.js":[{"./CruiseSpeed":"packages/domains/autonomy/CruiseSpeed.js","./PrecisionSteering":"packages/domains/autonomy/PrecisionSteering.js"},function(require,module,exports){

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NetworkDriver = exports.NetworkTraffic = void 0;
const CruiseSpeed_1 = require("./CruiseSpeed");
const PrecisionSteering_1 = require("./PrecisionSteering");
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const tau = 2 * Math.PI;
// #region Bounded traffic pool with two-phase speed publication and conservative crossing yield
class NetworkTraffic {
    get phase() { return this.world.signalPhase(this.time); }
    constructor(world) {
        this.world = world;
        this.pose = { x: 0, z: 0, heading: 0 };
        this.time = 0;
        this.path = world.perimeter;
        this.approaches = world.signals.compile(this.path, world.nodes);
        this.targets = new Float64Array(world.spec.traffic);
        this.agents = Array.from({ length: world.spec.traffic }, (_, i) => ({ angle: Math.min(24, this.path.length / (2 * Math.max(1, world.spec.traffic))) + i * this.path.length / Math.max(1, world.spec.traffic), x: 0, z: 0, heading: 0, speed: 5, lane: 0 }));
        this.publish();
    }
    publish() { this.agents.forEach(a => { this.path.sample(a.angle, this.pose); a.x = this.pose.x; a.z = this.pose.z; a.heading = this.pose.heading; }); }
    step(dt, ego) { this.time += dt; const length = this.path.length; this.agents.forEach((a, i) => { let gap = Infinity; this.agents.forEach(b => { if (a !== b)
        gap = Math.min(gap, (b.angle - a.angle + length) % length); }); let target = Math.min(5.8, Math.max(0, (gap - 6) * .7)); if (ego) {
        const dx = ego.x - a.x, dz = ego.z - a.z, forward = dx * Math.sin(a.heading) + dz * Math.cos(a.heading), lateral = dx * Math.cos(a.heading) - dz * Math.sin(a.heading);
        const headingDot = Math.cos(a.heading - ego.heading);
        const es = this.path.project(ego.x, ego.z, a.angle, 22);
        this.path.sample(es, this.pose);
        const egap = (es - a.angle + length) % length;
        if (Math.hypot(this.pose.x - ego.x, this.pose.z - ego.z) < 3 && egap < 20)
            target = Math.min(target, Math.max(0, (egap - 8) * .6));
        if (forward > 0 && forward < 18 && Math.abs(lateral) < 2.6)
            target = Math.min(target, Math.max(0, (forward - 6) * .65));
        if (Math.abs(headingDot) < .65 && forward > 0 && forward < 15 && Math.abs(lateral) < 10) {
            const egoForward = -dx * Math.sin(ego.heading) - dz * Math.cos(ego.heading);
            if (egoForward >= -2 && egoForward < 12)
                target = Math.min(target, Math.sqrt(4 * Math.max(0, forward - 5)));
        }
    } if (this.world.spec.signals === 'Coordinated') {
        const gate = this.world.signals.distance(this.approaches, a.angle, length, true, this.time);
        target = Math.min(target, Math.sqrt(4 * Math.max(0, gate - .45)));
    } this.targets[i] = target; }); this.agents.forEach((a, i) => { a.speed += clamp(this.targets[i] - a.speed, -4 * dt, 2 * dt); a.angle = (a.angle + a.speed * dt) % length; }); this.publish(); }
    clearReservation() { }
    reservationDistance(_path, _cursor, _ego) { return Infinity; }
    gap(ego) { let gap = Infinity; this.agents.forEach(a => { const dx = a.x - ego.x, dz = a.z - ego.z, f = dx * Math.sin(ego.heading) + dz * Math.cos(ego.heading), l = dx * Math.cos(ego.heading) - dz * Math.sin(ego.heading); if (f > 0 && Math.abs(l) < 2.5)
        gap = Math.min(gap, f); }); return gap; }
}
exports.NetworkTraffic = NetworkTraffic;
// #endregion
// #region Physics-driven mission following (same normalized controls as P9)
class NetworkDriver {
    constructor(world, traffic) {
        var _a;
        this.world = world;
        this.traffic = traffic;
        this.state = 'Idle';
        this.progress = 0;
        this.goal = 1;
        this.obstacleRange = Infinity;
        this.input = { throttle: 0, brake: 1, steer: 0, gear: 1 };
        this.cursor = 0;
        this.precision = new PrecisionSteering_1.PrecisionSteering();
        this.here = { x: 0, z: 0, heading: 0 };
        this.target = { x: 0, z: 0, heading: 0 };
        this.cruise = new CruiseSpeed_1.CruiseSpeed(7, world.pavement ? 35 : 25);
        this.route = world.mission((_a = world.spec.destination) !== null && _a !== void 0 ? _a : 8);
        this.approaches = world.signals.compile(this.route, world.nodes);
    }
    start(v, _laps = 1) { this.cursor = this.route.project(v.x, v.z, 0, this.route.length); this.route.sample(this.cursor, this.here); if (Math.hypot(this.here.x - v.x, this.here.z - v.z) > 2.5 || Math.cos(this.here.heading - v.heading) < .5)
        throw Error('Align with the selected route or reset to the network spawn'); this.progress = this.cursor / this.route.length * tau; this.state = 'Following'; }
    replan(v, destination) { const plan = this.world.routeFrom(v.x, v.z, v.heading, destination); this.route = plan.path; this.approaches = this.world.signals.compile(this.route, this.world.nodes); this.cursor = plan.cursor; this.progress = this.cursor / this.route.length * tau; this.state = 'Following'; }
    stop() { this.traffic.clearReservation(); this.state = 'Idle'; this.input.throttle = 0; this.input.brake = 1; this.input.steer = 0; }
    control(v) { this.cursor = this.route.project(v.x, v.z, this.cursor, 12); this.route.sample(this.cursor, this.here); const error = Math.hypot(v.x - this.here.x, v.z - this.here.z); const remain = this.route.length - this.cursor; this.progress = this.cursor / this.route.length * tau; this.route.sample(this.cursor + clamp(2.2 + v.speed * .35, 2.2, 4.8), this.target); const dx = this.target.x - v.x, dz = this.target.z - v.z, localX = Math.cos(v.heading) * dx - Math.sin(v.heading) * dz; const maxSteer = 35 / (1 + Math.pow(v.speed / 13, 1.5)); this.input.steer = clamp(Math.atan2(2 * v.base * localX, Math.max(.25, dx * dx + dz * dz)) * 180 / Math.PI / maxSteer, -1, 1); const turn = Math.abs(Math.atan2(Math.sin(this.target.heading - this.here.heading), Math.cos(this.target.heading - this.here.heading))); if (this.world.pavement) {
        this.precision.evaluate(this.route, this.cursor, v, this.here, this.cruise.metresPerSecond);
        this.input.steer = this.precision.steer;
    } let gap = this.traffic.gap(v); this.traffic.agents.forEach(agent => { const s = this.route.project(agent.x, agent.z, this.cursor, 24); this.route.sample(s, this.target); const d = s - this.cursor; if (d > 0 && d < 24 && Math.hypot(this.target.x - agent.x, this.target.z - agent.z) < 2.4)
        gap = Math.min(gap, d); }); const gate = this.world.spec.signals === 'Coordinated' ? this.world.signals.distance(this.approaches, this.cursor, this.route.length, false, this.traffic.time) + 2 : this.traffic.phase === 'Red' && Math.abs(v.z + 2) < 1.8 && v.x < -5 && Math.sin(v.heading) > .8 ? -5 - v.x : Infinity; this.obstacleRange = this.world.relief && turn < .12 ? this.world.spatial.rayDistance(v.x, v.z, Math.sin(v.heading), Math.cos(v.heading), 12, 1.05) : Infinity; const obstacleSpeed = Math.sqrt(4 * Math.max(0, this.obstacleRange - 3)); const reservation = this.traffic.reservationDistance(this.route, this.cursor, v); const speed = Math.min(Math.sqrt(4 * Math.max(0, reservation - .5)), obstacleSpeed, this.cruise.metresPerSecond, this.world.pavement ? this.precision.speed : 7 / (1 + 3.2 * turn), Math.sqrt(2 * 2.0 * Math.max(0, remain - .35)), Math.max(0, (gap - 7) * .65), Math.sqrt(4 * Math.max(0, gate - 2.5))); this.state = remain < 1 && v.speed < .2 ? 'Arrived' : error > 5 ? 'Recovery' : gap < 11 || gate < 15 || this.obstacleRange < 12 ? 'Yielding' : 'Following'; const desired = this.state === 'Arrived' || this.state === 'Recovery' ? 0 : speed; this.input.throttle = clamp((desired - v.speed) * .22, 0, .65); this.input.brake = clamp((v.speed - desired) * .55 + (desired < .15 ? .35 : 0), 0, 1); return this.input; }
    get path() { return this.route; }
}
exports.NetworkDriver = NetworkDriver;
// #endregion


}],
"packages/domains/autonomy/PrecisionSteering.js":[{},function(require,module,exports){

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrecisionSteering = void 0;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const delta = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
// #region Curvature-aware speed and lookahead; no independent clock
class PrecisionSteering {
    constructor() {
        this.target = { x: 0, z: 0, heading: 0 };
        this.probe = { x: 0, z: 0, heading: 0 };
        this.steer = 0;
        this.speed = 0;
        this.turn = 0;
    }
    evaluate(path, cursor, v, here, cruise = 7) {
        const look = clamp(1.4 + v.speed * .18 + Math.max(0, v.speed - 7) * .38, 1.4, cruise > 7 || v.speed > 7.2 ? 4.4 : 2.7);
        path.sample(cursor + look, this.target);
        const dx = this.target.x - v.x, dz = this.target.z - v.z, localX = Math.cos(v.heading) * dx - Math.sin(v.heading) * dz;
        const limit = 35 / (1 + Math.pow(v.speed / 13, 1.5));
        this.steer = clamp(Math.atan2(2 * v.base * localX, Math.max(.25, dx * dx + dz * dz)) * 180 / Math.PI / limit, -1, 1);
        let max = cruise, prev = here.heading, curvature = 0;
        this.turn = Math.abs(delta(this.target.heading, here.heading));
        const horizon = cruise <= 7 && v.speed <= 7.2 ? 14 : Math.max(14, Math.ceil((Math.max(cruise, v.speed) ** 2 - 3.4 ** 2) / (2 * 1.1) + 3));
        for (let d = 1; d <= horizon; d++) {
            path.sample(cursor + d, this.probe);
            const k = Math.abs(delta(this.probe.heading, prev));
            prev = this.probe.heading;
            curvature = Math.max(curvature, k);
            if (k > .035) {
                const corner = Math.min(3.4, Math.sqrt(1.2 / Math.max(.045, k)));
                max = Math.min(max, Math.sqrt(corner * corner + 2 * 1.1 * Math.max(0, d - 3)));
            }
        }
        this.speed = max;
    }
}
exports.PrecisionSteering = PrecisionSteering;
// #endregion


}],
"packages/domains/core/SimulationScheduler.js":[{},function(require,module,exports){

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommandBus = exports.ControlAuthority = exports.SimulationScheduler = void 0;
class SimulationScheduler {
    get failed() { return this.state === 'Failed'; }
    constructor(request, step, present, active, onError) {
        this.request = request;
        this.step = step;
        this.present = present;
        this.active = active;
        this.onError = onError;
        this.dt = 1 / 120;
        this.tick = 0;
        this.remainder = 0;
        this.state = 'Idle';
        this.invalidate = () => { switch (this.state) {
            case 'Idle':
                this.state = 'Queued';
                try {
                    this.request(this.frame);
                }
                catch (error) {
                    this.fail(error);
                }
                break;
            case 'Presenting':
            case 'Queued':
            case 'Failed': break;
        } };
        this.frame = (now) => {
            this.state = 'Presenting';
            try {
                const elapsed = this.previous === undefined ? this.dt : Math.min(.1, Math.max(0, (now - this.previous) / 1000));
                this.previous = now;
                this.remainder += elapsed;
                // Bounded numerical catch-up; single clock, no independent timers.
                while (this.remainder + 1e-12 >= this.dt) {
                    this.step(this.dt, ++this.tick);
                    this.remainder = Math.max(0, this.remainder - this.dt);
                }
                this.present();
                this.state = 'Idle';
                this.active() ? this.invalidate() : this.suspend();
            }
            catch (error) {
                this.fail(error);
            }
        };
    }
    suspend() { this.previous = undefined; this.remainder = 0; }
    fail(error) { this.state = 'Failed'; this.suspend(); if (this.onError)
        this.onError(error);
    else
        throw error; }
}
exports.SimulationScheduler = SimulationScheduler;
class ControlAuthority {
    constructor() {
        this.state = 'Laboratory';
    }
    get current() { return this.state; }
    transition(next) { this.state = next; }
    get driving() { return this.state !== 'Laboratory'; }
}
exports.ControlAuthority = ControlAuthority;
class CommandBus {
    constructor(accept) {
        this.accept = accept;
    }
    dispatch(command) { this.accept(command); }
}
exports.CommandBus = CommandBus;
// #endregion


}],
"packages/domains/customization/Configuration.js":[{"../materials/SurfaceMaterial":"packages/domains/materials/SurfaceMaterial.js","../graphics/GraphicsDesign":"packages/domains/graphics/GraphicsDesign.js"},function(require,module,exports){

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.themeLibrary = exports.colorLibrary = exports.materialLibrary = exports.materialFinish = exports.advancedFinishes = exports.finishes = exports.themes = exports.Configuration = exports.finish = void 0;
exports.makeTheme = makeTheme;
exports.creativeTheme = creativeTheme;
const SurfaceMaterial_1 = require("../materials/SurfaceMaterial");
const GraphicsDesign_1 = require("../graphics/GraphicsDesign");
const copy = (value) => JSON.parse(JSON.stringify(value));
const hex = /^#[0-9a-f]{6}$/i;
const bounded = (v) => typeof v === 'number' && Number.isFinite(v) && v >= 0 && v <= 1;
const finish = (color, roughness = .25, metalness = .55, clearcoat = .8) => ({ color, roughness, metalness, clearcoat });
exports.finish = finish;
class Configuration {
    constructor(regions) {
        this.regions = regions;
        this.past = [];
        this.future = [];
        this.design = { schemaVersion: 1, name: 'Original', regions: {} };
        this.revision = 0;
        this.ids = new Set(regions.map(r => r.id));
        this.graphicsIds = new Set(regions.filter(r => r.graphics).map(r => r.id));
    }
    get current() { return copy(this.design); }
    get(id) { return this.design.regions[id]; }
    validate(data) { const d = data; if (!d || d.schemaVersion !== 1 || typeof d.name !== 'string' || d.name.length > 120 || !d.regions || typeof d.regions !== 'object' || Array.isArray(d.regions))
        throw Error('Invalid preset'); const entries = Object.entries(d.regions); if (entries.length > this.ids.size || entries.some(([id, v]) => !this.ids.has(id) || !v || typeof v.color !== 'string' || !hex.test(v.color) || ![v.roughness, v.metalness, v.clearcoat].every(bounded)))
        throw Error('Invalid or incompatible material region'); return { schemaVersion: 1, name: d.name, regions: Object.fromEntries(entries.map(([id, v]) => [id, { color: v.color, roughness: v.roughness, metalness: v.metalness, clearcoat: v.clearcoat, ...(v.surface === undefined ? {} : { surface: (0, SurfaceMaterial_1.validateSurface)(v.surface) }) }])), ...(d.layers === undefined ? {} : { layers: (0, GraphicsDesign_1.validateLayers)(d.layers, this.graphicsIds) }) }; }
    apply(data) { const next = this.validate(data); this.past.push(this.design); this.past = this.past.slice(-32); this.future = []; this.design = next; this.revision++; }
    set(id, value) { this.apply({ ...this.design, regions: { ...this.design.regions, [id]: value } }); }
    setLayers(layers) { this.apply({ ...this.design, layers }); }
    undo() { const prev = this.past.pop(); if (prev) {
        this.future.push(this.design);
        this.design = prev;
        this.revision++;
    } }
    redo() { const next = this.future.pop(); if (next) {
        this.past.push(this.design);
        this.design = next;
        this.revision++;
    } }
}
exports.Configuration = Configuration;
exports.themes = [['Vice Pulse', '#321a63', '#ec378e', '#38d6df'], ['Sunset Run', '#ff9954', '#ed527e', '#54c9e6'], ['Ocean Heist', '#167c88', '#4fd9ce', '#e7e9ed'], ['Noir Vice', '#16171e', '#b72e80', '#36b7c5'], ['British Motorsport', '#174f3b', '#d5b45b', '#a58c65'], ['Midnight Carbon', '#161b23', '#e23b46', '#343b45'], ['Electric Aurora', '#493dba', '#10c5b3', '#bab5df'], ['Heritage Rally', '#ede5d1', '#b82d36', '#243c75'], ['Arctic Titanium', '#dce4ea', '#3fbbdf', '#26343c'], ['Solar Velocity', '#f0ad24', '#cf5124', '#1b2029'], ['Royal Amethyst', '#563279', '#c6a15b', '#222027'], ['Oceanic GT', '#16538a', '#27a8bb', '#192d40']];
function makeTheme(regions, t) { const [name, body, accent, trim] = t; return { schemaVersion: 1, name, regions: Object.fromEntries(regions.filter(r => !r.id.startsWith('glass.')).map(r => [r.id, r.id.startsWith('paint.') ? (0, exports.finish)(body) : r.id.startsWith('interior.') ? (0, exports.finish)(r.id.includes('Door') ? accent : trim, .72, .02, .05) : r.id.startsWith('caliper.') ? (0, exports.finish)(accent, .34, .45, .4) : (0, exports.finish)(trim, .35, .6, .25)])) }; }
// #endregion
// #region Coordinated creative presets
exports.finishes = { Gloss: [.18, .15, .9], Metallic: [.25, .72, .85], Matte: [.82, .05, .05], Satin: [.48, .22, .35], Chrome: [.06, 1, .35], Leather: [.7, .01, .04], Alcantara: [.94, 0, 0], Carbon: [.29, .35, .7], Brushed: [.42, .92, .1] };
exports.advancedFinishes = { ...exports.finishes, Pearlescent: [.19, .45, .95], Iridescent: [.2, .52, .92], ForgedCarbon: [.31, .4, .72], PerforatedLeather: [.72, 0, .04], StitchedFabric: [.85, 0, 0] };
const materialFinish = (name, color) => ({ ...(0, exports.finish)(color, ...exports.advancedFinishes[name]), surface: { ...SurfaceMaterial_1.surfaceRecipes[name] } });
exports.materialFinish = materialFinish;
// Lightweight curated color/finish combinations; no textures or materials allocated until applied.
const materialPalette = [['Graphite', '#292d34'], ['Arctic', '#dce4ea'], ['Copper', '#b16e49'], ['Racing Red', '#a92335'], ['Marine', '#16538a'], ['British Green', '#174f3b'], ['Vice Purple', '#321a63'], ['Ocean Teal', '#167c88'], ['Sunset', '#ff9954'], ['Neon Rose', '#ec378e'], ['Ivory', '#ede5d1'], ['Titanium', '#7e929f']];
exports.materialLibrary = Object.keys(exports.advancedFinishes).flatMap(name => materialPalette.map(([label, color]) => ({ id: name + '-' + label, name: name + ' / ' + label, recipe: name, color })));
exports.colorLibrary = Array.from({ length: 256 }, (_, i) => { const h = (i % 32) * 360 / 32, s = [.35, .65, .85, 1][Math.floor(i / 32) % 4], l = i < 128 ? .32 : .63; const a = s * Math.min(l, 1 - l); const f = (n) => { const k = (n + h / 30) % 12; return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, '0'); }; return '#' + f(0) + f(8) + f(4); });
const tint = (c, t, w) => '#' + [1, 3, 5].map(i => Math.round(parseInt(c.slice(i, i + 2), 16) * (1 - w) + parseInt(t.slice(i, i + 2), 16) * w).toString(16).padStart(2, '0')).join('');
exports.themeLibrary = [...exports.themes, ...exports.themes.flatMap(([n, b, a, t]) => [[n + ' / Night', tint(b, '#141722', .55), a, tint(t, '#101217', .5)], [n + ' / Pearl', tint(b, '#f1ede5', .46), a, tint(t, '#edf0f4', .32)], [n + ' / Contrast', a, b, t]])];
function creativeTheme(regions, t, graphics = true) { const d = makeTheme(regions, t); const [name, body, accent, trim] = t; regions.forEach(r => { const id = r.id; if (id.startsWith('tire.'))
    d.regions[id] = { ...(0, exports.finish)('#202124', .93, 0, 0), surface: { ...SurfaceMaterial_1.surfaceRecipes.Alcantara, kind: 'Smooth' } };
else if (id.startsWith('interior.SeatInsert') || id.startsWith('interior.SeatAccent'))
    d.regions[id] = (0, exports.finish)(accent, .78, 0, .04);
else if (id.startsWith('interior.Seat'))
    d.regions[id] = (0, exports.finish)(trim, .72, 0, .05);
else if (id === 'paint.Roof' || id === 'paint.Mirror_L_Secondary' || id === 'paint.Mirror_R_Secondary')
    d.regions[id] = (0, exports.finish)(trim, .27, .55, .85); }); Object.entries(d.regions).forEach(([id, f]) => { const recipe = id.startsWith('paint.') ? (name.includes('Pearl') ? 'Pearlescent' : 'Metallic') : id.includes('Seat') ? 'Leather' : id.includes('Caliper') ? 'Satin' : undefined; if (recipe)
    f.surface = { ...SurfaceMaterial_1.surfaceRecipes[recipe], secondary: accent }; }); if (graphics) {
    const idx = exports.themes.findIndex(x => name === x[0] || name.startsWith(x[0] + ' /'));
    d.layers = regions.filter(r => r.graphics && ['paint.Door_L', 'paint.Door_R', 'paint.Hood', 'paint.Roof'].includes(r.id)).map((r, i) => ({ ...(0, GraphicsDesign_1.newLayer)('theme-' + i, r.id, idx === 1 ? 'Gradient' : idx === 2 ? 'Pinstripe' : idx === 3 ? 'Pinstripe' : 'Chevron'), color: accent, accent: trim, x: .5, y: r.projection === 'Top' ? .5 : .51, width: r.projection === 'Top' ? .24 : .55, height: r.projection === 'Top' ? .9 : .24, rotation: 0 }));
    if (idx >= 0 && idx < 4 && regions.some(r => r.id === 'paint.Door_L' && r.graphics))
        d.layers.push({ ...(0, GraphicsDesign_1.newLayer)('theme-title', 'paint.Door_L', 'Text'), text: ['VICE GP', 'SUNSET RUN', 'OCEAN HEIST', 'NOIR VICE'][idx], color: trim, x: .58, y: .48, width: .24, height: .08 });
    if (idx >= 0 && idx < 4 && regions.some(r => r.id === 'paint.Door_R' && r.graphics))
        d.layers.push({ ...(0, GraphicsDesign_1.newLayer)('theme-logo', 'paint.Door_R', 'Text'), text: 'GTA 6', color: accent, accent: trim, x: .5, y: .5, width: .21, height: .095 });
} return d; }
// #endregion


}],
"packages/domains/graphics/GraphicsDesign.js":[{},function(require,module,exports){

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.projectionGLSL = exports.projectionCode = exports.maxDesignImageLength = exports.maxImageLength = exports.maxLayers = exports.patterns = void 0;
exports.validateLayers = validateLayers;
exports.newLayer = newLayer;
exports.projectRest = projectRest;
exports.patterns = ['Stripe', 'Pinstripe', 'Chevron', 'Checker', 'Gradient', 'Carbon', 'Text', 'Image', 'Wave', 'Hex', 'Shape', 'Path'];
exports.maxLayers = 24, exports.maxImageLength = 1400000, exports.maxDesignImageLength = 4200000;
const hex = /^#[0-9a-f]{6}$/i;
const raster = /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/;
const range = (v, min, max) => typeof v === 'number' && Number.isFinite(v) && v >= min && v <= max;
function validateLayers(input, regions) {
    if (input === undefined)
        return [];
    if (!Array.isArray(input) || input.length > exports.maxLayers)
        throw Error('Invalid graphics layer count');
    const seen = new Set();
    let bytes = 0;
    const surfaces = new Set();
    return input.map((v) => { if (!v || typeof v.id !== 'string' || !/^[a-zA-Z0-9_-]{1,60}$/.test(v.id) || seen.has(v.id) || !regions.has(v.region) || !exports.patterns.includes(v.kind) || !hex.test(v.color) || !hex.test(v.accent) || typeof v.text !== 'string' || v.text.length > 80 || !range(v.x, 0, 1) || !range(v.y, 0, 1) || !range(v.width, .01, 2) || !range(v.height, .01, 2) || !range(v.rotation, -180, 180) || !range(v.opacity, 0, 1) || !['Visible', 'Hidden'].includes(v.visibility))
        throw Error('Invalid graphics layer'); if (v.blend !== undefined && !['source-over', 'multiply', 'screen', 'overlay'].includes(v.blend) || v.mirror !== undefined && !['Normal', 'Mirrored'].includes(v.mirror) || v.shape !== undefined && !['Rectangle', 'Ellipse', 'Triangle'].includes(v.shape) || v.font !== undefined && !['system-ui', 'serif', 'monospace'].includes(v.font) || (v.kind === 'Path' || v.path !== undefined) && (typeof v.path !== 'string' || v.path.length > 4000 || !/^[MmLlHhVvCcSsQqTtAaZz0-9eE+.,\s-]+$/.test(v.path)))
        throw Error('Invalid vector layer'); seen.add(v.id); surfaces.add(v.region); if (surfaces.size > 8)
        throw Error('Eight graphics surfaces per design'); if (v.kind === 'Image') {
        if (typeof v.image !== 'string' || v.image.length > exports.maxImageLength || !raster.test(v.image))
            throw Error('Invalid raster asset');
        bytes += v.image.length;
        if (bytes > exports.maxDesignImageLength)
            throw Error('Graphics asset budget exceeded');
    } return { id: v.id, region: v.region, kind: v.kind, color: v.color, accent: v.accent, text: v.text, x: v.x, y: v.y, width: v.width, height: v.height, rotation: v.rotation, opacity: v.opacity, visibility: v.visibility, ...(v.blend ? { blend: v.blend } : {}), ...(v.mirror ? { mirror: v.mirror } : {}), ...(v.path ? { path: v.path } : {}), ...(v.shape ? { shape: v.shape } : {}), ...(v.font ? { font: v.font } : {}), ...(v.kind === 'Image' ? { image: v.image } : {}) }; });
}
function newLayer(id, region, kind = 'Stripe') { return { id, region, kind, color: '#ec378e', accent: '#38d6df', text: 'VICE GP', x: .5, y: .52, width: .46, height: .16, rotation: 0, opacity: 1, visibility: 'Visible', ...(kind === 'Path' ? { path: 'M -0.5 0.5 L 0 -0.5 L 0.5 0.5 Z' } : {}) }; }
function projectRest(x, y, z, plane) { switch (plane) {
    case 'SideRight': return [(z + 2) / 4, (1.55 - y) / 1.55];
    case 'Top': return [(x + 1) / 2, (2 - z) / 4];
    case 'Front': return [(1 - x) / 2, (1.55 - y) / 1.55];
    case 'Rear': return [(x + 1) / 2, (1.55 - y) / 1.55];
    default: return [(2 - z) / 4, (1.55 - y) / 1.55];
} }
exports.projectionCode = { Side: 0, Top: 1, Front: 2, Rear: 3, SideRight: 4 };
exports.projectionGLSL = `vec2 studioProject(vec3 p,int plane){if(plane==4)return vec2((p.z+2.)*.25,(1.55-p.y)/1.55);if(plane==1)return vec2((p.x+1.)*.5,(2.-p.z)*.25);if(plane==2)return vec2((1.-p.x)*.5,(1.55-p.y)/1.55);if(plane==3)return vec2((p.x+1.)*.5,(1.55-p.y)/1.55);return vec2((2.-p.z)*.25,(1.55-p.y)/1.55);}`;
// #endregion


}],
"packages/domains/index.cjs":[{},function(require,module,exports){
const admitted=new Set(["assets/AssetLibrary","assets/ModelPreview","autonomy/AutonomousDriver","autonomy/CruiseSpeed","autonomy/DistrictTraffic","autonomy/FairReservation","autonomy/IntersectionReservation","autonomy/ManualConflictOccupancy","autonomy/MetroDriver","autonomy/NetworkDriver","autonomy/PrecisionSteering","core/SimulationScheduler","customization/Configuration","graphics/GraphicsDesign","materials/SurfaceMaterial","mechanical/DoorAccess","mechanical/MechanicalController","mechanical/PhysicalKey","powertrain/Powertrain","presets/ExperiencePreset","presets/LinkedDesignLibrary","vehicle/Steering","vehicle","world/GradeField","world/IntersectionSignals","world/MetroAssets","world/MetroInfrastructure","world/MetroWorld","world/InfrastructureDocument","world/SurfaceRegistry","world/RoadDocument","world/TerrainDocument","world/GenerationCoordinator","world/SpatialAssetRegistry","world/AssetImportService","world/PlacementService","world/EnvironmentState","world/WorldArchive","world/EditTimeline","world/WorldDocument","world/ProceduralWorld","world/ReliefField","world/RoadEnvelope","world/RoadNetwork","world/SpatialObstacles","world/TerrainProvider"]);exports.loadDomain=id=>{if(!admitted.has(id))throw Error('Domain outside browser boundary: '+id);return load('packages/domains/'+id+'.js');};
}],
"packages/domains/materials/SurfaceMaterial.js":[{},function(require,module,exports){

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.surfaceColor = exports.surfaceVector = exports.surfaceCode = exports.surfaceRecipes = exports.surface = exports.surfaceKinds = void 0;
exports.validateSurface = validateSurface;
// #region Versioned surface response (independent normal, roughness and pigment channels)
exports.surfaceKinds = ['Smooth', 'MetalFlake', 'Pearl', 'Iridescent', 'CarbonWeave', 'ForgedCarbon', 'LeatherGrain', 'PerforatedLeather', 'Alcantara', 'StitchedFabric', 'BrushedMetal'];
const hex = /^#[0-9a-f]{6}$/i;
const bounded = (x, min = 0, max = 1) => typeof x === 'number' && Number.isFinite(x) && x >= min && x <= max;
const surface = (kind = 'Smooth', scale = 120, normal = .3, roughness = .25, pigment = .3, secondary = '#38d6df', coatRoughness = .12, anisotropy = 0) => ({ kind, scale, normal, roughness, pigment, secondary, coatRoughness, anisotropy });
exports.surface = surface;
function validateSurface(value) { const v = value; if (!v || !exports.surfaceKinds.includes(v.kind) || !bounded(v.scale, 8, 1200) || ![v.normal, v.roughness, v.pigment, v.coatRoughness, v.anisotropy].every(x => bounded(x)) || typeof v.secondary !== 'string' || !hex.test(v.secondary))
    throw Error('Invalid surface response'); return (0, exports.surface)(v.kind, v.scale, v.normal, v.roughness, v.pigment, v.secondary, v.coatRoughness, v.anisotropy); }
exports.surfaceRecipes = { Gloss: (0, exports.surface)(), Metallic: (0, exports.surface)('MetalFlake', 650, .12, .2, .55), Matte: (0, exports.surface)(), Satin: (0, exports.surface)(), Chrome: (0, exports.surface)(), Leather: (0, exports.surface)('LeatherGrain', 165, .65, .36, .22), Alcantara: (0, exports.surface)('Alcantara', 700, .27, .45, .32), Carbon: (0, exports.surface)('CarbonWeave', 100, .48, .36, .55), Brushed: (0, exports.surface)('BrushedMetal', 420, .16, .42, .18, '#cbd4df', .2, .85), Pearlescent: (0, exports.surface)('Pearl', 480, .1, .15, .65), Iridescent: (0, exports.surface)('Iridescent', 480, .1, .15, .85, '#f653a8'), ForgedCarbon: (0, exports.surface)('ForgedCarbon', 55, .36, .5, .65), PerforatedLeather: (0, exports.surface)('PerforatedLeather', 95, .65, .4, .5), StitchedFabric: (0, exports.surface)('StitchedFabric', 100, .48, .45, .48) };
const surfaceCode = (s) => s ? exports.surfaceKinds.indexOf(s.kind) : 0;
exports.surfaceCode = surfaceCode;
const surfaceVector = (s) => new Float32Array(s ? [s.scale, s.normal, s.roughness, s.pigment] : [120, 0, 0, 0]);
exports.surfaceVector = surfaceVector;
const surfaceColor = (s) => new Float32Array([1, 3, 5].map(i => { var _a; return parseInt(((_a = s === null || s === void 0 ? void 0 : s.secondary) !== null && _a !== void 0 ? _a : '#ffffff').slice(i, i + 2), 16) / 255; }));
exports.surfaceColor = surfaceColor;
// #endregion


}],
"packages/domains/mechanical/DoorAccess.js":[{},function(require,module,exports){

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DoorAccess = void 0;
class DoorAccess {
    constructor() {
        this.locks = { L: 'Unlocked', R: 'Unlocked' };
    }
    state(side) { return this.locks[side]; }
    set(side, state, angle, target) { switch (state) {
        case 'Unlocked':
            this.locks[side] = state;
            return 'Accepted';
        case 'Locked': return Math.abs(angle) < .01 && Math.abs(target) < .01 ? (this.locks[side] = state, 'Accepted') : 'CloseDoorFirst';
    } }
    canOpen(side) { return this.locks[side] === 'Unlocked'; }
    latch(side, angle, target) { return Math.abs(angle) < .01 && Math.abs(target) < .01 ? 'Latched' : this.canOpen(side) ? 'Released' : 'Blocked'; }
}
exports.DoorAccess = DoorAccess;
// #endregion


}],
"packages/domains/mechanical/MechanicalController.js":[{},function(require,module,exports){

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MechanicalController = void 0;
class MechanicalController {
    constructor() {
        this.channels = {};
    }
    register(role, min, max, omega = 8) { this.channels[role] = { value: 0, target: 0, velocity: 0, min, max, omega, state: 'rest' }; }
    dispatch(c) { switch (c.kind) {
        case 'target': {
            const j = this.channels[c.role];
            if (j && Number.isFinite(c.value)) {
                j.target = Math.max(j.min, Math.min(j.max, c.value));
                this.classify(j);
            }
            break;
        }
        case 'toggle': {
            const j = this.channels[c.role];
            if (j)
                this.dispatch({ kind: 'target', role: c.role, value: j.target > 0 ? 0 : j.max });
            break;
        }
        case 'body':
            for (const r of ['Door_L', 'Door_R', 'Hood', 'Hatch'])
                this.dispatch({ kind: 'target', role: r, value: c.open ? this.channels[r].max : 0 });
            break;
        case 'reset':
            for (const j of Object.values(this.channels)) {
                j.target = j.value = j.velocity = 0;
                j.state = 'rest';
            }
            break;
    } }
    classify(j) { j.state = Math.abs(j.target - j.value) < 1e-6 && Math.abs(j.velocity) < 1e-6 ? (Math.abs(j.value) < 1e-6 ? 'rest' : 'held') : j.target >= j.value ? 'opening' : 'closing'; }
    step(dt) { for (const j of Object.values(this.channels)) {
        if (j.state === 'rest' || j.state === 'held')
            continue;
        const e = j.value - j.target, k = j.velocity + j.omega * e, d = Math.exp(-j.omega * dt);
        j.value = j.target + (e + k * dt) * d;
        j.velocity = (j.velocity - j.omega * k * dt) * d;
        if (j.value < j.min || j.value > j.max) {
            j.value = Math.max(j.min, Math.min(j.max, j.value));
            j.velocity = 0;
        }
        if (Math.abs(j.target - j.value) < Math.max(1e-6, (j.max - j.min) * .0001) && Math.abs(j.velocity) < Math.max(1e-6, (j.max - j.min) * .001)) {
            j.value = j.target;
            j.velocity = 0;
        }
        this.classify(j);
    } }
    get moving() { return Object.values(this.channels).some(j => j.state === 'opening' || j.state === 'closing'); }
    value(role) { var _a; return ((_a = this.channels[role]) === null || _a === void 0 ? void 0 : _a.value) || 0; }
}
exports.MechanicalController = MechanicalController;
// #endregion


}],
"packages/domains/mechanical/PhysicalKey.js":[{},function(require,module,exports){

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PhysicalKey = void 0;
const transitions = {
    Stowed: { label: 'Remove lock cover', joint: 'LockCover', target: .045, moving: 'CoverOpening', settled: 'CoverOpen' },
    CoverOpen: { label: 'Detach emergency key', joint: 'KeyFob', target: .025, moving: 'Detaching', settled: 'Detached' },
    Detached: { label: 'Insert key', joint: 'EmergencyKey', target: .066, moving: 'Inserting', settled: 'Inserted' },
    Inserted: { label: 'Turn key · lock / unlock', joint: 'LockCylinder', target: 35, moving: 'Turning', settled: 'Turned' },
    Turned: { label: 'Return cylinder to neutral', joint: 'LockCylinder', target: 0, moving: 'Returning', settled: 'Returned' },
    Returned: { label: 'Withdraw key', joint: 'EmergencyKey', target: 0, moving: 'Withdrawing', settled: 'Withdrawn' },
    Withdrawn: { label: 'Dock key with fob', joint: 'KeyFob', target: 0, moving: 'Docking', settled: 'Docked' },
    Docked: { label: 'Replace lock cover', joint: 'LockCover', target: 0, moving: 'CoverClosing', settled: 'Stowed' }
};
class PhysicalKey {
    constructor(motion, access) {
        this.motion = motion;
        this.access = access;
        this.phaseValue = 'Stowed';
        this.messageValue = 'Key stowed; cover fitted.';
    }
    get phase() { return this.phaseValue; }
    get message() { return this.messageValue; }
    get nextLabel() { var _a, _b; return (_b = (_a = transitions[this.phaseValue]) === null || _a === void 0 ? void 0 : _a.label) !== null && _b !== void 0 ? _b : 'Mechanical motion in progress'; }
    get ready() { return transitions[this.phaseValue] !== undefined; }
    get managedRoles() { return ['LockCover', 'LockCylinder', 'EmergencyKey', 'KeyFob']; }
    advance() { const t = transitions[this.phaseValue]; const door = this.motion.channels.Door_L; switch (true) {
        case !t:
            this.messageValue = 'Wait for the current mechanical movement to settle.';
            return 'Busy';
        case Math.abs(door.value) > .01 || Math.abs(door.target) > .01:
            this.messageValue = 'Close the driver door before operating the key.';
            return 'DoorOpen';
        default: return this.start(t);
    } }
    start(t) { this.pending = t; this.phaseValue = t.moving; this.messageValue = t.label; this.motion.dispatch({ kind: 'target', role: t.joint, value: t.target }); return 'Accepted'; }
    step() { const p = this.pending; if (!p)
        return; const j = this.motion.channels[p.joint]; if (j.value !== p.target || j.velocity !== 0)
        return; this.pending = undefined; this.phaseValue = p.settled; this.messageValue = p.settled; switch (p.settled) {
        case 'Turned': {
            const door = this.motion.channels.Door_L;
            const next = this.access.state('L') === 'Locked' ? 'Unlocked' : 'Locked';
            const result = this.access.set('L', next, door.value, door.target);
            this.messageValue = result === 'Accepted' ? 'Cylinder turned · driver door ' + next.toLowerCase() : 'Lock command rejected';
            break;
        }
        case 'Stowed':
            this.messageValue = 'Key stowed; cover fitted.';
            break;
    } }
    reset() { this.pending = undefined; this.phaseValue = 'Stowed'; this.messageValue = 'Key staged at rest; lock state unchanged.'; this.managedRoles.forEach(role => { const j = this.motion.channels[role]; j.target = j.value = j.velocity = 0; j.state = 'rest'; }); }
}
exports.PhysicalKey = PhysicalKey;
// #endregion


}],
"packages/domains/powertrain/Powertrain.js":[{},function(require,module,exports){

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Powertrain = void 0;
// #region Reduced-order torque-converter automatic transmission
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
class Powertrain {
    constructor(profile) {
        this.profile = profile;
        this.ignition = 'Running';
        this.mode = 'Auto';
        this.gear = 1;
        this.rpm = 850;
        this.torque = 0;
        this.output = 0;
        this.shiftRemaining = 0;
        this.traction = 'Regulated';
        this.abs = 'Regulated';
        this.parking = 'Released';
        this.reset();
    }
    reset() { this.gear = 1; this.rpm = this.profile.idle; this.torque = this.output = this.shiftRemaining = 0; this.ignition = 'Running'; this.parking = 'Released'; }
    shift(delta) { const next = clamp(this.gear + delta, 1, this.profile.ratios.length); if (next !== this.gear) {
        this.gear = next;
        this.shiftRemaining = .22;
    } }
    curve(rpm) { const c = this.profile.torqueCurve; const i = c.findIndex(p => p[0] >= rpm); const b = c[Math.max(0, i)], a = c[Math.max(0, i - 1)]; return i < 0 ? c[c.length - 1][1] : i === 0 ? b[1] : a[1] + (b[1] - a[1]) * (rpm - a[0]) / (b[0] - a[0]); }
    step(dt, throttle, wheelOmega, direction, slip) {
        const p = this.profile;
        const ratio = (direction === 1 ? p.ratios[this.gear - 1] : direction === -1 ? p.reverse : 0) * p.finalDrive;
        const coupled = Math.abs(wheelOmega) * ratio * 60 / (2 * Math.PI);
        const target = this.ignition === 'Running' ? clamp(Math.max(coupled, p.idle + throttle * 1450), p.idle, p.redline + 300) : 0;
        this.rpm += (target - this.rpm) * (1 - Math.exp(-dt * 9));
        if (this.mode === 'Auto' && direction === 1 && this.shiftRemaining <= 0) {
            if (coupled > p.redline - 450 && this.gear < p.ratios.length)
                this.shift(1);
            else if (coupled < 1700 && this.gear > 1)
                this.shift(-1);
        }
        this.shiftRemaining = Math.max(0, this.shiftRemaining - dt);
        const limiter = clamp((p.redline + 150 - this.rpm) / 250, 0, 1);
        const tc = this.traction === 'Regulated' ? clamp(1 - Math.max(0, slip - .16) * 1.6, .18, 1) : 1;
        this.torque = this.ignition === 'Running' ? (this.curve(this.rpm) * throttle * limiter * tc - (1 - throttle) * Math.min(28, this.rpm * .005) * clamp(Math.abs(wheelOmega) / 8, 0, 1)) : 0;
        // Open differential, converter slip and bounded torque interruption; not OEM calibrated.
        this.output = this.torque * ratio * p.efficiency * (this.shiftRemaining > 0 ? .2 : 1) * direction * .5;
        return this.output;
    }
}
exports.Powertrain = Powertrain;
// #endregion


}],
"packages/domains/presets/ExperiencePreset.js":[{"../world/ProceduralWorld":"packages/domains/world/ProceduralWorld.js"},function(require,module,exports){

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.experience = experience;
exports.validateExperience = validateExperience;
exports.composeDesign = composeDesign;
const ProceduralWorld_1 = require("../world/ProceduralWorld");
function experience(name, vehicle, world, driver, laps) { return { schemaVersion: 1, kind: 'Experience', name: name.slice(0, 120), vehicle, world: (0, ProceduralWorld_1.validateWorld)(world), driver, laps }; }
function validateExperience(raw, config) { const v = raw; if (!v || v.schemaVersion !== 1 || v.kind !== 'Experience' || typeof v.name !== 'string' || v.name.length > 120 || !['Manual', 'Autonomous'].includes(v.driver) || !Number.isInteger(v.laps) || v.laps < 1 || v.laps > 3)
    throw Error('Invalid experience preset'); return experience(v.name, config.validate(v.vehicle), (0, ProceduralWorld_1.validateWorld)(v.world), v.driver, v.laps); }
function composeDesign(base, overlay, name, config) { var _a, _b; const layers = new Map(((_a = base.layers) !== null && _a !== void 0 ? _a : []).map(l => [l.id, l])); ((_b = overlay.layers) !== null && _b !== void 0 ? _b : []).forEach(l => layers.set(l.id, l)); return config.validate({ schemaVersion: 1, name, regions: { ...base.regions, ...overlay.regions }, layers: Array.from(layers.values()) }); }
// #endregion


}],
"packages/domains/presets/LinkedDesignLibrary.js":[{"./ExperiencePreset":"packages/domains/presets/ExperiencePreset.js"},function(require,module,exports){

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LinkedDesignLibrary = void 0;
const ExperiencePreset_1 = require("./ExperiencePreset");
const empty = (name) => ({ schemaVersion: 1, name, regions: {}, layers: [] });
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
class LinkedDesignLibrary {
    constructor(config) {
        this.config = config;
        this.nodes = new Map();
        this.serial = 0;
    }
    get all() { return this.export().nodes; }
    export() { return { schemaVersion: 1, kind: 'LinkedDesignLibrary', nodes: Array.from(this.nodes.values(), n => JSON.parse(JSON.stringify(n))) }; }
    resolveFrom(id, nodes, visiting = new Set(), memo = new Map()) {
        var _a, _b, _c;
        const prior = memo.get(id);
        if (prior)
            return prior;
        const n = nodes.get(id);
        if (!n)
            throw Error('Missing preset dependency: ' + id);
        if (visiting.has(id))
            throw Error('Cyclic preset dependency: ' + id);
        visiting.add(id);
        let result = n.parents.reduce((a, p) => (0, ExperiencePreset_1.composeDesign)(a, this.resolveFrom(p, nodes, visiting, memo), n.name, this.config), empty(n.name));
        const layers = new Map(((_a = result.layers) !== null && _a !== void 0 ? _a : []).map(l => [l.id, l]));
        ((_b = n.patch.layers) !== null && _b !== void 0 ? _b : []).forEach(l => layers.set(l.id, l));
        result = { schemaVersion: 1, name: n.name, regions: { ...result.regions, ...n.patch.regions }, layers: Array.from(layers.values()) };
        n.removedRegions.forEach(r => delete result.regions[r]);
        const removed = new Set(n.removedLayers);
        result.layers = ((_c = result.layers) !== null && _c !== void 0 ? _c : []).filter(l => !removed.has(l.id));
        if (n.layerOrder) {
            const rank = new Map(n.layerOrder.map((key, i) => [key, i]));
            result.layers.sort((a, b) => { var _a, _b; return ((_a = rank.get(a.id)) !== null && _a !== void 0 ? _a : Infinity) - ((_b = rank.get(b.id)) !== null && _b !== void 0 ? _b : Infinity); });
        }
        visiting.delete(id);
        result = this.config.validate(result);
        memo.set(id, result);
        return result;
    }
    resolve(id) { return this.resolveFrom(id, this.nodes); }
    parentDesign(parents, name) { return parents.reduce((a, p) => (0, ExperiencePreset_1.composeDesign)(a, this.resolve(p), name, this.config), empty(name)); }
    delta(id, name, parents, current) {
        var _a, _b, _c, _d, _e;
        const before = this.parentDesign(parents, name), after = this.config.validate(current), prior = new Map(((_a = before.layers) !== null && _a !== void 0 ? _a : []).map(l => [l.id, l])), next = new Map(((_b = after.layers) !== null && _b !== void 0 ? _b : []).map(l => [l.id, l]));
        const patch = { schemaVersion: 1, name, regions: Object.fromEntries(Object.entries(after.regions).filter(([key, value]) => !same(value, before.regions[key]))), layers: ((_c = after.layers) !== null && _c !== void 0 ? _c : []).filter(l => !same(l, prior.get(l.id))) };
        const removedRegions = Object.keys(before.regions).filter(key => !(key in after.regions)), removedLayers = Array.from(prior.keys()).filter(key => !next.has(key));
        const order = ((_d = after.layers) !== null && _d !== void 0 ? _d : []).map(l => l.id), oldOrder = ((_e = before.layers) !== null && _e !== void 0 ? _e : []).map(l => l.id).filter(key => next.has(key)).concat(order.filter(key => !prior.has(key)));
        return { id, name, parents: [...parents], patch, removedRegions, removedLayers, ...(!same(order, oldOrder) ? { layerOrder: order } : {}) };
    }
    capture(name, parents, design) { const id = 'linked-' + (this.serial + 1); const node = this.delta(id, name, parents, design); this.restore({ schemaVersion: 1, kind: 'LinkedDesignLibrary', nodes: [...this.all, node] }); return id; }
    update(id, design) { const n = this.nodes.get(id); if (!n)
        throw Error('Select a linked preset'); const changed = this.delta(id, n.name, n.parents, design); this.restore({ schemaVersion: 1, kind: 'LinkedDesignLibrary', nodes: this.all.map(v => v.id === id ? changed : v) }); }
    restore(value) {
        const raw = value;
        if (!raw || raw.schemaVersion !== 1 || raw.kind !== 'LinkedDesignLibrary' || !Array.isArray(raw.nodes) || raw.nodes.length > 32 || JSON.stringify(raw).length > 12000000)
            throw Error('Invalid linked library');
        const staged = new Map();
        let serial = 0;
        raw.nodes.forEach(n => { if (!n || !/^linked-[1-9][0-9]{0,7}$/.test(n.id) || staged.has(n.id) || typeof n.name !== 'string' || !n.name.trim() || n.name.length > 120 || !Array.isArray(n.parents) || n.parents.length > 4 || new Set(n.parents).size !== n.parents.length || n.parents.some(p => typeof p !== 'string'))
            throw Error('Invalid linked node'); const strings = (v, limit) => { if (!Array.isArray(v) || v.length > limit || v.some(x => typeof x !== 'string' || x.length > 120) || new Set(v).size !== v.length)
            throw Error('Invalid linked overrides'); return [...v]; }; const removedRegions = strings(n.removedRegions, this.config.regions.length); if (removedRegions.some(id => !this.config.regions.some(r => r.id === id)))
            throw Error('Unknown removed region'); staged.set(n.id, { id: n.id, name: n.name, parents: [...n.parents], patch: this.config.validate(n.patch), removedRegions, removedLayers: strings(n.removedLayers, 24), ...(n.layerOrder === undefined ? {} : { layerOrder: strings(n.layerOrder, 24) }) }); serial = Math.max(serial, Number(n.id.slice(7))); });
        const memo = new Map();
        staged.forEach((_, id) => this.resolveFrom(id, staged, new Set(), memo));
        this.nodes = staged;
        this.serial = serial;
    }
}
exports.LinkedDesignLibrary = LinkedDesignLibrary;
// #endregion


}],
"packages/domains/vehicle.js":[{"./vehicle/Steering":"packages/domains/vehicle/Steering.js","./powertrain/Powertrain":"packages/domains/powertrain/Powertrain.js","./world/TerrainProvider":"packages/domains/world/TerrainProvider.js"},function(require,module,exports){

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VehicleDynamics = exports.roadHeight = exports.defaultTerrain = void 0;
const Steering_1 = require("./vehicle/Steering");
const Powertrain_1 = require("./powertrain/Powertrain");
const TerrainProvider_1 = require("./world/TerrainProvider");
const clampV = (v, a, b) => Math.max(a, Math.min(b, v));
const approachV = (v, t, d) => v + clampV(t - v, -d, d);
const roadLimit = 32;
const RANGE_RULES=Object.freeze({'-1':'Stationary',0:'AnySpeed',1:'Stationary',2:'Stationary'});
function rangeSelection(vehicle,requested){
 const rule=typeof requested==='number'&&Object.hasOwn(RANGE_RULES,requested)?RANGE_RULES[requested]:undefined;
 return rule===undefined?'Invalid':requested===vehicle.gear||rule==='AnySpeed'||vehicle.speed<.4?'Accepted':'Moving';
}
exports.rangeSelection=rangeSelection;
exports.defaultTerrain = new TerrainProvider_1.ProvingGround();
const roadHeight = (x, z) => exports.defaultTerrain.height(x, z);
exports.roadHeight = roadHeight;
class VehicleDynamics {
    constructor(specs, profile, terrain = exports.defaultTerrain) {
        this.terrain = terrain;
        this.mass = 1250;
        this.cgZ = .24;
        this.cgY = .53;
        this.gravity = 9.81;
        this.spring = 33000;
        this.damper = 3800;
        this.mu = 1.03;
        this.inertiaYaw = 1600;
        this.inertiaPitch = 1850;
        this.inertiaRoll = 580;
        this.x = 0;
        this.z = 0;
        this.heading = 0;
        this.vx = 0;
        this.vz = 0;
        this.yawRate = 0;
        this.heave = 0;
        this.verticalSpeed = 0;
        this.pitch = 0;
        this.pitchRate = 0;
        this.roll = 0;
        this.rollRate = 0;
        this.steer = 0;
        this.throttle = 0;
        this.brake = 0;
        this.gear = 1;
        this.distance = 0;
        this.time = 0;
        this.boundaryHits = 0;
        this.obstacleHits = 0;
        this.atWall = false;
        this.atObstacle = false;
        this.model = 'Advanced';
        this.powertrain = new Powertrain_1.Powertrain(profile);
        this.wheels = specs.map(w => ({ ...w, omega: 0, longSlip: 0, load: 0, travel: 0, spin: 0, contact: true, slip: 0, angle: 0 }));
        this.surfaceContact = {id:null,height:0,slopeX:0,slopeZ:0};
        this.surfaceOwner = null;
        this.wheels.forEach(w=>{w.surfaceContact={id:null,height:0,slopeX:0,slopeZ:0};});
        this.base = Math.abs(specs[0].z - specs[2].z);
        this.track = Math.abs(specs[0].x - specs[1].x);
        this.reset();
    }
    get speed() { return Math.hypot(this.vx, this.vz); }
    get forwardSpeed() { return this.vx * Math.sin(this.heading) + this.vz * Math.cos(this.heading); }
    staticLoad(w) { const rear = this.wheels[2].z, front = this.wheels[0].z, f = (this.cgZ - rear) / (front - rear); return this.mass * this.gravity * (w.front ? f : 1 - f) / 2; }
    reset() { this.resetSurfaceContacts(); this.x = this.z = this.heading = this.vx = this.vz = this.yawRate = this.heave = this.verticalSpeed = this.pitch = this.pitchRate = this.roll = this.rollRate = this.steer = this.throttle = this.brake = this.distance = this.time = this.boundaryHits = this.obstacleHits = 0; this.gear = 1; this.powertrain.reset(); this.atWall = this.atObstacle = false; for (const w of this.wheels) {
        w.load = this.staticLoad(w);
        w.travel = w.spin = w.slip = w.angle = w.omega = w.longSlip = 0;
        w.contact = true;
    } }
    // #region K5.18C — persistent surface contact identity
    resetSurfaceContacts(){this.surfaceOwner=this.terrain;this.surfaceContact.id=null;this.wheels.forEach(w=>{w.surfaceContact.id=null;});}
    resolveContact(x,z,y,record){return this.terrain.wheelSurface(x,z,y,record.id,record);}
    // #endregion
    // Set an initial pose on the authoritative contact plane; no settling drop from world zero.
    alignTerrain() { this.resetSurfaceContacts(); var _a, _b, _c, _d, _e, _f, _g, _h; const gx = (_d = (_c = (_b = (_a = this.terrain).slopeAtX) === null || _b === void 0 ? void 0 : _b.call(_a, this.x, this.z)) !== null && _c !== void 0 ? _c : this.terrain.slopeX) !== null && _d !== void 0 ? _d : 0, gz = (_h = (_g = (_f = (_e = this.terrain).slopeAtZ) === null || _f === void 0 ? void 0 : _f.call(_e, this.x, this.z)) !== null && _g !== void 0 ? _g : this.terrain.slopeZ) !== null && _h !== void 0 ? _h : 0, c = Math.cos(this.heading), s = Math.sin(this.heading); this.heave = this.terrain.height(this.x, this.z); this.roll = gx * c - gz * s; this.pitch = -(gx * s + gz * c); this.verticalSpeed = this.pitchRate = this.rollRate = 0; }
    step(dt, input) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l;
        if (!(dt > 0 && dt <= .025))
            return;
        if(this.surfaceOwner!==this.terrain)this.resetSurfaceContacts();
        const layered=this.terrain.hasLayeredSurfaces?.()===true;
        const center=layered?this.resolveContact(this.x,this.z,this.heave,this.surfaceContact):null;
        const requestedGear = input.gear;
        this.gear=rangeSelection(this,requestedGear)==='Accepted'?requestedGear:this.gear;
        const driveDirection=({2:0,0:0,1:1,'-1':-1})[this.gear];
        this.throttle = approachV(this.throttle, this.gear===2?0:clampV(input.throttle, 0, 1), dt * 4);
        this.brake = approachV(this.brake, this.gear===2?1:clampV(input.brake, 0, 1), dt * 8);
        const c = Math.cos(this.heading), s = Math.sin(this.heading), u = this.vx * c - this.vz * s, v = this.vx * s + this.vz * c;
        const maxSteer = 35 / (1 + Math.pow(Math.abs(v) / 13, 1.5));
        this.steer = approachV(this.steer, clampV(input.steer, -1, 1) * maxSteer, dt * 110);
        const a = (0, Steering_1.ackermann)(this.steer, this.base, this.track);
        const drivenTorque = this.powertrain.step(dt, this.brake > .05 ? 0 : this.throttle, (this.wheels[0].omega + this.wheels[1].omega) * .5, driveDirection, Math.max(Math.abs(this.wheels[0].longSlip), Math.abs(this.wheels[1].longSlip)));
        let fx = 0, fz = 0, fy = -this.mass * this.gravity, ty = 0, tx = 0, tz = 0;
        for (const w of this.wheels) {
            const lz = w.z - this.cgZ, wx = this.x + c * w.x + s * lz, wz = this.z - s * w.x + c * lz;
            const bottom = this.heave + this.roll * w.x - this.pitch * lz;
            const support=layered?this.resolveContact(wx,wz,bottom,w.surfaceContact):null;
            const ground = layered?(support?.height??bottom-1):this.terrain.height(wx,wz);
            const compression = ground - bottom, vertical = this.verticalSpeed + this.rollRate * w.x - this.pitchRate * lz;
            w.travel = clampV(compression, -.035, .055);
            w.contact = compression >= -.035;
            w.load = w.contact ? Math.max(0, this.staticLoad(w) + this.spring * compression - this.damper * vertical + Math.max(0, compression - .055) * 90000) : 0;
            w.contact = w.load > 0;
            fy += w.load;
            tx -= lz * w.load;
            tz += w.x * w.load;
            w.angle = w.front ? (w.x > 0 ? a[0] : a[1]) : 0;
            const rad = w.angle * Math.PI / 180, cs = Math.cos(rad), sn = Math.sin(rad);
            const localX = u + this.yawRate * lz, localZ = v - this.yawRate * w.x;
            const along = localX * sn + localZ * cs, side = localX * cs - localZ * sn;
            w.slip = Math.atan2(side, Math.max(1, Math.abs(along)));
            const cap = w.load * this.mu;
            let lat = -w.slip * 18000;
            let long = 0;
            if (this.model === 'Legacy') {
                const drive = w.front && this.brake < .05 ? driveDirection * this.throttle * 4200 / (1 + Math.abs(v) / 18) : 0;
                const resist = along === 0 ? 0 : -Math.sign(along) * (w.load * .014 + this.brake * (w.front ? 3700 : 2500));
                long = drive + clampV(resist, -Math.abs(along) * this.mass / (4 * dt), Math.abs(along) * this.mass / (4 * dt));
                const mag = Math.hypot(long, lat);
                if (mag > cap && mag > 0) {
                    long *= cap / mag;
                    lat *= cap / mag;
                }
                w.omega = along / w.radius;
            }
            else {
                lat = clampV(lat, -cap, cap);
                // Implicit longitudinal compliance: torque, angular inertia and contact share one bounded solve.
                const inertia = this.powertrain.profile.wheelInertia, r = w.radius, stiffness = 11500 / Math.max(1.5, Math.abs(along));
                const torque = w.front ? drivenTorque : 0;
                const absScale = this.powertrain.abs === 'Regulated' && Math.abs(along) > 2 ? clampV(1 - Math.max(0, -w.longSlip * Math.sign(along) - .18) * 2, .2, 1) : 1;
                const brakeT = (this.brake * (w.front ? 1500 : 950) * absScale + (this.powertrain.parking === 'Applied' && !w.front ? 1800 : 0));
                const free = w.omega + torque * dt / inertia;
                // Limit braking to the angular momentum available, including the contact impulse.
                const rollingTorque = w.load * .014 * r;
                const brakeSign = Math.sign(Math.abs(free) > .04 ? free : along);
                const net = free - brakeSign * Math.min(Math.abs(free), (brakeT + rollingTorque) * dt / inertia);
                const limit = Math.sqrt(Math.max(0, cap * cap - lat * lat));
                const desired = stiffness * (net * r - along) / (1 + stiffness * r * r * dt / inertia);
                long = clampV(desired, -limit, limit);
                w.omega = net - long * r * dt / inertia;
                // Static brake holds wheel at rest; reaction force prevents low-speed oscillation.
                if (brakeT > 0 && Math.abs(w.omega) * inertia / dt < brakeT) {
                    w.omega = 0;
                    long = clampV(-along * this.mass / (4 * dt), -limit, limit);
                }
                w.longSlip = (w.omega * r - along) / Math.max(1.5, Math.abs(along));
            }
            const X = lat * cs + long * sn, Z = long * cs - lat * sn;
            fx += X;
            fz += Z;
            ty += lz * X - w.x * Z;
            w.spin = (w.spin + w.omega * dt * 180 / Math.PI) % 360;
        }
        fz -= .42 * v * Math.abs(v);
        fx -= .5 * u * Math.abs(u);
        tx -= this.cgY * fz;
        tz += this.cgY * fx;
        this.vx += ((c * fx + s * fz) / this.mass - this.gravity * (layered?(center?.slopeX??0):((_d = (_c = (_b = (_a = this.terrain).slopeAtX) === null || _b === void 0 ? void 0 : _b.call(_a, this.x, this.z)) !== null && _c !== void 0 ? _c : this.terrain.slopeX) !== null && _d !== void 0 ? _d : 0))) * dt;
        this.vz += ((-s * fx + c * fz) / this.mass - this.gravity * (layered?(center?.slopeZ??0):((_h = (_g = (_f = (_e = this.terrain).slopeAtZ) === null || _f === void 0 ? void 0 : _f.call(_e, this.x, this.z)) !== null && _g !== void 0 ? _g : this.terrain.slopeZ) !== null && _h !== void 0 ? _h : 0))) * dt;
        const previousHeading = this.heading;
        this.yawRate += (ty / this.inertiaYaw - this.yawRate * .12) * dt;
        this.heading += this.yawRate * dt;
        this.verticalSpeed += (fy / this.mass) * dt;
        this.heave += this.verticalSpeed * dt;
        this.pitchRate += tx / this.inertiaPitch * dt;
        this.pitch += this.pitchRate * dt;
        this.rollRate += tz / this.inertiaRoll * dt;
        this.roll += this.rollRate * dt;
        // Bound extreme reduced-order poses; no visual geometry is changed.
        if (Math.abs(this.pitch) > .12) {
            this.pitch = clampV(this.pitch, -.12, .12);
            this.pitchRate = 0;
        }
        if (Math.abs(this.roll) > .12) {
            this.roll = clampV(this.roll, -.12, .12);
            this.rollRate = 0;
        }
        const supportAfter=layered?this.resolveContact(this.x,this.z,this.heave,this.surfaceContact):null;
        const floor = (layered?(supportAfter?.height??-Infinity):(this.terrain.slopeX !== undefined ? this.terrain.height(this.x, this.z) : 0)) - .11;
        if (this.heave < floor) {
            this.heave = floor;
            this.verticalSpeed = Math.max(0, this.verticalSpeed);
        }
        if (this.throttle < .001 && this.speed < .045 && Math.abs(this.yawRate) < .03) {
            this.vx = this.vz = this.yawRate = 0;
        }
        const nextX = this.x + this.vx * dt, nextZ = this.z + this.vz * dt;
        const blocked = (_l = (_k = (_j = this.terrain).blocked) === null || _k === void 0 ? void 0 : _k.call(_j, this.x, this.z, nextX, nextZ, this.heading, previousHeading)) !== null && _l !== void 0 ? _l : false;
        if (blocked) {
            if (!this.atObstacle)
                this.obstacleHits++;
            if (this.terrain.preserveHeadingOnBlock)
                this.heading = previousHeading;
            this.vx = this.vz = this.yawRate = 0;
        }
        else {
            this.x = nextX;
            this.z = nextZ;
            this.distance += this.speed * dt;
        }
        this.atObstacle = blocked;
        this.time += dt;
        // Conservative oriented chassis rectangle against the four test-pad walls.
        const ch = Math.abs(Math.cos(this.heading)), sh = Math.abs(Math.sin(this.heading)), ex = .965 * ch + 2.19 * sh, ez = .965 * sh + 2.19 * ch;
        const nx = clampV(this.x, -this.terrain.limit + ex, this.terrain.limit - ex), nz = clampV(this.z, -this.terrain.limit + ez, this.terrain.limit - ez);
        const hit = nx !== this.x || nz !== this.z;
        if (hit && !this.atWall)
            this.boundaryHits++;
        this.atWall = hit;
        if (nx !== this.x) {
            if (Math.sign(this.vx) === Math.sign(this.x))
                this.vx *= -.12;
            this.x = nx;
            this.yawRate *= .35;
        }
        if (nz !== this.z) {
            if (Math.sign(this.vz) === Math.sign(this.z))
                this.vz *= -.12;
            this.z = nz;
            this.yawRate *= .35;
        }
    }
}
exports.VehicleDynamics = VehicleDynamics;
// #endregion


}],
"packages/domains/vehicle/Steering.js":[{},function(require,module,exports){

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ackermann = ackermann;
function ackermann(input, base, track) { if (Math.abs(input) < 1e-7)
    return [0, 0]; const sign = Math.sign(input), r = base / Math.tan(Math.abs(input) * Math.PI / 180), inner = Math.atan2(base, r - track / 2) * 180 / Math.PI, outer = Math.atan2(base, r + track / 2) * 180 / Math.PI; return sign > 0 ? [inner, outer] : [-outer, -inner]; }


}],
"packages/domains/world/AssetImportService.js":[{"./SpatialAssetRegistry":"packages/domains/world/SpatialAssetRegistry.js"},function(require,module,exports){

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.compileStaticGLB = compileStaticGLB;
const SpatialAssetRegistry_1 = require("./SpatialAssetRegistry");
// #region Static opaque GLB subset for native colored triangle renderer
// Reject material/geometry features that cannot be represented faithfully by this renderer.
function compileStaticGLB(bytes, id, name) {
    if (bytes.byteLength < 28 || bytes.byteLength > 8_000_000)
        throw Error('GLB size out of range');
    const d = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength), u = (i) => d.getUint32(i, true);
    if (u(0) !== 0x46546c67 || u(4) !== 2 || u(8) !== bytes.length || u(16) !== 0x4e4f534a)
        throw Error('Invalid GLB header');
    const n = u(12), end = 20 + n;
    if (end + 8 > bytes.length || u(end + 4) !== 0x004e4942 || end + 8 + u(end) !== bytes.length)
        throw Error('GLB requires one embedded BIN chunk');
    const j = JSON.parse(new TextDecoder().decode(bytes.subarray(20, end))), bin = end + 8, binLength = u(end);
    if (j.asset?.version !== '2.0' || j.buffers?.length !== 1 || j.buffers[0].uri || j.buffers[0].byteLength > binLength || j.extensionsUsed?.length || j.animations?.length || j.skins?.length || j.images?.length || j.textures?.length || j.cameras?.length)
        throw Error('Unsupported GLB features: static opaque untextured geometry only');
    if (!Array.isArray(j.nodes) || j.nodes.length > 512 || !Array.isArray(j.meshes) || j.meshes.length > 256 || !Array.isArray(j.scenes) || !j.scenes[j.scene ?? 0])
        throw Error('Invalid scene');
    const mat = (a) => { const p = a?.pbrMetallicRoughness ?? {}; if (a?.alphaMode && a.alphaMode !== 'OPAQUE' || a?.doubleSided || a?.extensions || a?.normalTexture || a?.occlusionTexture || a?.emissiveTexture || a?.emissiveFactor?.some((x) => x !== 0) || p.baseColorTexture || p.metallicRoughnessTexture || p.metallicFactor !== undefined && p.metallicFactor !== 0 || p.roughnessFactor !== undefined && p.roughnessFactor !== 1)
        throw Error('Unsupported material; requires opaque matte base color'); const c = p.baseColorFactor ?? [1, 1, 1, 1]; if (c.length !== 4 || c[3] !== 1 || !c.every((x) => Number.isFinite(x) && x >= 0 && x <= 1))
        throw Error('Invalid base color'); return c.slice(0, 3); };
    const accessor = (i, position) => { const a = j.accessors?.[i], b = j.bufferViews?.[a?.bufferView]; if (!a || !b || b.buffer !== 0 || a.sparse || a.normalized || a.type !== (position ? 'VEC3' : 'SCALAR') || !Number.isInteger(a.count) || a.count < 1 || a.count > 180000)
        throw Error('Invalid accessor'); const size = { 5121: 1, 5123: 2, 5125: 4, 5126: 4 }[a.componentType]; if (!size || (position ? a.componentType !== 5126 : ![5121, 5123, 5125].includes(a.componentType)))
        throw Error('Unsupported component'); const packed = size * (position ? 3 : 1), stride = b.byteStride ?? packed, offset = (b.byteOffset ?? 0) + (a.byteOffset ?? 0); if (![stride, offset, b.byteLength, b.byteOffset ?? 0, a.byteOffset ?? 0].every(Number.isSafeInteger) || stride < packed || offset < 0 || (a.byteOffset ?? 0) < 0 || (b.byteOffset ?? 0) < 0 || offset + (a.count - 1) * stride + packed > (b.byteOffset ?? 0) + b.byteLength || offset + (a.count - 1) * stride + packed > binLength)
        throw Error('Accessor outside buffer'); const read = (k, c = 0) => { if (!Number.isInteger(k) || k < 0 || k >= a.count)
        throw Error('Index out of range'); const p = bin + offset + k * stride + c * size; return a.componentType === 5126 ? d.getFloat32(p, true) : size === 1 ? d.getUint8(p) : size === 2 ? d.getUint16(p, true) : d.getUint32(p, true); }; return { count: a.count, read }; };
    const I = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], mul = (a, b) => I.map((_, i) => { const r = i % 4, c = i - r; return a[r] * b[c] + a[r + 4] * b[c + 1] + a[r + 8] * b[c + 2] + a[r + 12] * b[c + 3]; });
    const local = (v) => { if (v.matrix) {
        if (v.matrix.length !== 16 || !v.matrix.every(Number.isFinite) || v.matrix[3] || v.matrix[7] || v.matrix[11] || v.matrix[15] !== 1)
            throw Error('Invalid node matrix');
        return v.matrix;
    } const [x, y, z, w] = v.rotation ?? [0, 0, 0, 1], [sx, sy, sz] = v.scale ?? [1, 1, 1], [tx, ty, tz] = v.translation ?? [0, 0, 0]; if (![x, y, z, w, sx, sy, sz, tx, ty, tz].every(Number.isFinite) || Math.abs(x * x + y * y + z * z + w * w - 1) > .001 || Math.min(Math.abs(sx), Math.abs(sy), Math.abs(sz)) < 1e-6)
        throw Error('Invalid node transform'); return [(1 - 2 * (y * y + z * z)) * sx, 2 * (x * y + z * w) * sx, 2 * (x * z - y * w) * sx, 0, 2 * (x * y - z * w) * sy, (1 - 2 * (x * x + z * z)) * sy, 2 * (y * z + x * w) * sy, 0, 2 * (x * z + y * w) * sz, 2 * (y * z - x * w) * sz, (1 - 2 * (x * x + y * y)) * sz, 0, tx, ty, tz, 1]; };
    const batches = [], seen = new Set();
    let triangles = 0;
    const walk = (index, parent, depth) => { const v = j.nodes[index]; if (!v || seen.has(index) || depth > 64 || v.skin !== undefined || v.weights || v.extensions)
        throw Error('Invalid or unsupported node hierarchy'); seen.add(index); const m = mul(parent, local(v)); const det = m[0] * (m[5] * m[10] - m[6] * m[9]) - m[4] * (m[1] * m[10] - m[2] * m[9]) + m[8] * (m[1] * m[6] - m[2] * m[5]); if (!Number.isFinite(det) || Math.abs(det) < 1e-10)
        throw Error('Degenerate node transform'); if (v.mesh !== undefined) {
        const mesh = j.meshes[v.mesh];
        if (!mesh || mesh.weights)
            throw Error('Invalid mesh');
        for (const p of mesh.primitives) {
            if ((p.mode ?? 4) !== 4 || p.targets || p.extensions || Object.keys(p.attributes ?? {}).some(k => !['POSITION', 'NORMAL', 'TEXCOORD_0', 'TEXCOORD_1'].includes(k)))
                throw Error('Unsupported mesh primitive');
            const a = accessor(p.attributes.POSITION, true), idx = p.indices === undefined ? null : accessor(p.indices, false), count = idx?.count ?? a.count;
            if (count % 3 || (triangles += count / 3) > 60000)
                throw Error('Triangle budget exceeded');
            const color = mat(p.material === undefined ? null : j.materials?.[p.material]);
            const out = new Float32Array(count * 3);
            for (let i = 0; i < count; i++) {
                const q = det < 0 ? i % 3 === 1 ? i + 1 : i % 3 === 2 ? i - 1 : i : i, k = idx ? idx.read(q) : q, x = a.read(k, 0), y = a.read(k, 1), z = a.read(k, 2);
                out.set([m[0] * x + m[4] * y + m[8] * z + m[12], m[1] * x + m[5] * y + m[9] * z + m[13], m[2] * x + m[6] * y + m[10] * z + m[14]], i * 3);
            }
            batches.push({ color, surface: 'Plain', vertices: out });
        }
    } for (const child of v.children ?? [])
        walk(child, m, depth + 1); };
    for (const root of j.scenes[j.scene ?? 0].nodes ?? [])
        walk(root, I, 0);
    return (0, SpatialAssetRegistry_1.makeAsset)(id, name, 'Props', batches);
}
// #endregion

}],
"packages/domains/world/EditTimeline.js":[{},function(require,module,exports){

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EditTimeline = void 0;
const last = (entries, domain) => { for (let i = entries.length - 1; i >= 0; i--)
    if (entries[i].domain === domain)
        return i; return -1; };
const LIMITS = { Entities: 64, Terrain: 32, Roads: 32, Infrastructure: 32 };
class EditTimeline {
    owner = null;
    document = null;
    past = [];
    future = [];
    sequence = 0;
    sync(owner, document) { if (owner === this.owner && document === this.document)
        return; this.owner = owner; this.document = document; this.past = []; this.future = []; this.sequence = 0; }
    get undo() { return this.past.at(-1); }
    get redo() { return this.future.at(-1); }
    get size() { return this.past.length; }
    append(domain, entry = Object.freeze({ sequence: ++this.sequence, domain })) { this.past.push(entry); const count = this.past.filter(e => e.domain === domain).length; if (count > LIMITS[domain])
        this.past.splice(this.past.findIndex(e => e.domain === domain), 1); }
    record(domain, kind) { switch (kind) {
        case 'commit':
            this.future.length = 0;
            this.append(domain);
            return;
        case 'undo': {
            const i = last(this.past, domain);
            if (i >= 0)
                this.future.push(this.past.splice(i, 1)[0]);
            else
                this.future.length = 0;
            return;
        }
        case 'redo': {
            const i = last(this.future, domain);
            this.append(domain, i >= 0 ? this.future.splice(i, 1)[0] : undefined);
            return;
        }
    } }
}
exports.EditTimeline = EditTimeline;
// #endregion

}],
"packages/domains/world/EnvironmentState.js":[{},function(require,module,exports){

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EnvironmentState = exports.DEFAULT_ENVIRONMENT = exports.SEASONS = exports.WEATHER = void 0;
exports.validateEnvironment = validateEnvironment;
// #region Deterministic environmental state — one fixed host clock
exports.WEATHER = ['Clear', 'Overcast', 'Rain', 'Fog', 'Snow'];
exports.SEASONS = ['Spring', 'Summer', 'Autumn', 'Winter'];
exports.DEFAULT_ENVIRONMENT = Object.freeze({ hour: 12, weather: 'Clear', season: 'Summer', clock: 'Fixed', lighting: 'Legacy' });
function validateEnvironment(value) { const v = value; if (!v || !Number.isFinite(v.hour) || v.hour < 0 || v.hour >= 24 || !exports.WEATHER.includes(v.weather) || !exports.SEASONS.includes(v.season) || !['Fixed', 'Cycle'].includes(v.clock) || !['Legacy', 'Dynamic'].includes(v.lighting))
    throw Error('Invalid environment recipe'); return Object.freeze({ hour: v.hour, weather: v.weather, season: v.season, clock: v.clock, lighting: v.lighting }); }
// Cloud, fog density, wetness, snow coverage; values used by the native shader.
const WEATHER_VALUES = { Clear: [0, .0018, 0, 0], Overcast: [.82, .004, 0, 0], Rain: [.94, .008, .85, 0], Fog: [.65, .035, 0, 0], Snow: [.86, .009, .2, .75] };
const SEASON_VALUES = { Spring: [.92, 1.04, .86, 0], Summer: [1, 1, 1, 0], Autumn: [1.24, .82, .53, 0], Winter: [.85, .91, 1.08, .35] };
const lerp = (a, b, t) => a + (b - a) * t;
class EnvironmentState {
    recipe = exports.DEFAULT_ENVIRONMENT;
    sun = new Float32Array([-.45, .85, .35]);
    sky = new Float32Array([.13, .36, .79]);
    haze = new Float32Array([.83, .72, .59]);
    weather = new Float32Array(WEATHER_VALUES.Clear);
    season = new Float32Array(SEASON_VALUES.Summer);
    light = new Float32Array([1, 0, 0, 0]);
    elapsed = 0;
    fromWeather = new Float32Array(this.weather);
    fromSeason = new Float32Array(this.season);
    fromHour = 12;
    hour = 12;
    targetHour = 12;
    phase = 'Settled';
    get displayedHour() { return Math.floor(this.phase === 'Transition' ? this.recipe.hour : this.hour); }
    get moving() { return this.phase === 'Transition' || this.recipe.lighting === 'Dynamic' && (this.recipe.clock === 'Cycle' || this.recipe.weather === 'Rain' || this.recipe.weather === 'Snow'); }
    snapshot() { return { ...this.recipe, hour: this.phase === 'Transition' ? this.recipe.hour : this.hour }; }
    set(raw, immediate = false) { const r = validateEnvironment(raw); this.fromWeather.set(this.weather); this.fromSeason.set(this.season); this.fromHour = this.hour; this.targetHour = this.hour + ((r.hour - this.hour + 36) % 24 - 12); this.recipe = r; this.elapsed = immediate ? 2 : 0; this.phase = 'Transition'; this.step(0); }
    step(dt) {
        if (!Number.isFinite(dt) || dt < 0 || dt > .1)
            throw Error('Invalid environmental timestep');
        if (this.phase === 'Settled' && (this.recipe.clock === 'Fixed' || this.recipe.lighting === 'Legacy'))
            return;
        if (this.phase === 'Transition') {
            this.elapsed = Math.min(2, this.elapsed + dt);
            const t = this.elapsed / 2, u = t * t * (3 - 2 * t);
            const w = WEATHER_VALUES[this.recipe.weather], s = SEASON_VALUES[this.recipe.season];
            for (let i = 0; i < 4; i++) {
                this.weather[i] = lerp(this.fromWeather[i], w[i], u);
                this.season[i] = lerp(this.fromSeason[i], s[i], u);
            }
            this.hour = (lerp(this.fromHour, this.targetHour, u) + 24) % 24;
            this.phase = this.elapsed === 2 ? 'Settled' : 'Transition';
        }
        else if (this.recipe.clock === 'Cycle' && this.recipe.lighting === 'Dynamic') {
            this.hour = (this.hour + dt / 30) % 24;
        }
        const a = (this.hour - 6) * Math.PI / 12, alt = Math.sin(a), day = Math.max(0, Math.min(1, alt * 3 + .12)), warm = (1 - Math.min(1, Math.abs(alt) * 4)) * day, cloud = this.weather[0];
        const sx = Math.cos(a) * .93, sy = Math.max(.08, alt), sz = .37, n = Math.hypot(sx, sy, sz);
        this.sun[0] = sx / n;
        this.sun[1] = sy / n;
        this.sun[2] = sz / n;
        this.sky[0] = lerp(.012, lerp(.13, .46, cloud), day);
        this.sky[1] = lerp(.021, lerp(.36, .49, cloud), day);
        this.sky[2] = lerp(.055, lerp(.79, .54, cloud), day);
        this.haze[0] = lerp(.035, .83, day) + warm * .25;
        this.haze[1] = lerp(.045, .72, day) - warm * .22;
        this.haze[2] = lerp(.09, .59, day) - warm * .20;
        this.light[0] = lerp(.16, 1, day) * (1 - .42 * cloud);
        this.light[1] = day * (1 - cloud * .85);
        this.light[2] = this.hour;
        this.light[3] = warm;
    }
}
exports.EnvironmentState = EnvironmentState;
// #endregion

}],
"packages/domains/world/GenerationCoordinator.js":[{},function(require,module,exports){

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GenerationCoordinator = exports.recipeKey = exports.structureKey = exports.regionAt = void 0;
exports.domainSeed = domainSeed;
exports.variantRandom = variantRandom;
exports.nextVariant = nextVariant;
const regionAt = (x, z) => `R:${Math.floor(x / 32)}:${Math.floor(z / 32)}`;
exports.regionAt = regionAt;
function domainSeed(seed, domain, address, version) {
    let hash = (2166136261 ^ seed) >>> 0;
    for (const c of `${domain}|${address}|${version}`) {
        hash = Math.imul(hash ^ c.charCodeAt(0), 16777619) >>> 0;
    }
    return hash;
}
function variantRandom(seed, variants, x, z, parcel) {
    const region = (0, exports.regionAt)(x, z), version = variants?.[region];
    if (!version)
        return undefined;
    let state = domainSeed(seed, 'Buildings', `${region}|${parcel}`, version);
    return () => { state = (state + 0x6D2B79F5) >>> 0; let t = state; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
const structureKey = (r) => JSON.stringify([r.theme, r.seed, r.topology ?? 'Circuit', r.terrain ?? 'Affine', r.grade ?? 0, r.metro ?? false, r.cornering ?? 'Legacy']);
exports.structureKey = structureKey;
const recipeKey = (r) => JSON.stringify(Object.keys(r).sort().map(k => [k, k === 'buildingVariants' ? Object.entries(r.buildingVariants ?? {}).sort() : r[k]]));
exports.recipeKey = recipeKey;
function nextVariant(r, region) {
    const next = (r.buildingVariants?.[region] ?? 0) + 1;
    if (next > 0xffffffff)
        throw Error('Region version limit reached');
    return Object.freeze({ ...r.buildingVariants, [region]: next });
}
const same = (a, b) => a.world === b.world && a.document === b.document && a.revision === b.revision && a.configuration === b.configuration;
class GenerationCoordinator {
    current = { kind: 'Idle' };
    get state() { return this.current; }
    get pending() { return this.current.kind === 'Ready' ? this.current.candidate : undefined; }
    stage(build) {
        if (this.current.kind === 'Planning' || this.current.kind === 'Committing')
            return false;
        this.current = { kind: 'Planning' };
        try {
            this.current = { kind: 'Ready', candidate: Object.freeze(build()) };
            return true;
        }
        catch (error) {
            this.current = { kind: 'Failed', reason: String(error instanceof Error ? error.message : error) };
            return false;
        }
    }
    commit(anchor, publish) {
        const candidate = this.pending;
        if (!candidate)
            return false;
        if (!same(candidate.anchor, anchor)) {
            this.current = { kind: 'Failed', reason: 'World or configuration changed; stage again' };
            return false;
        }
        this.current = { kind: 'Committing' };
        try {
            publish(candidate);
            this.current = { kind: 'Committed', summary: candidate.summary };
            return true;
        }
        catch (error) {
            this.current = { kind: 'Failed', reason: String(error instanceof Error ? error.message : error) };
            return false;
        }
    }
    cancel() { if (!this.pending)
        return false; this.current = { kind: 'Cancelled' }; return true; }
}
exports.GenerationCoordinator = GenerationCoordinator;
// #endregion


}],
"packages/domains/world/GradeField.js":[{},function(require,module,exports){

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GradeField = void 0;
// #region Exact affine terrain field: rendering and physics share a single elevation definition.
class GradeField {
    constructor(percent, seed) {
        this.percent = percent;
        const a = (seed % 360) * Math.PI / 180;
        this.slopeX = percent * .01 * Math.cos(a);
        this.slopeZ = percent * .01 * Math.sin(a);
    }
    height(x, z) { return this.slopeX * x + this.slopeZ * z; }
    project(vertices) { const result = vertices.slice(); for (let i = 0; i < result.length; i += 3)
        result[i + 1] += this.height(result[i], result[i + 2]); return result; }
}
exports.GradeField = GradeField;
// #endregion


}],
"packages/domains/world/InfrastructureDocument.js":[{},function(require,module,exports){

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InfrastructureDocument = exports.SceneryClearanceIndex = exports.validProfile = exports.EMPTY_PROFILE = exports.SIDES = exports.KINDS = void 0;
// #region Semantic infrastructure contracts
exports.KINDS = ['None', 'Bollards', 'Guardrails', 'Lamps', 'Gantry', 'Boulevard'];
exports.SIDES = ['Left', 'Right', 'Both'];
exports.EMPTY_PROFILE = Object.freeze({ kind: 'None', side: 'Both' });
const EMPTY_MESH = Object.freeze({ batches: [], obstacles: [], fixtures: [], skipped: [], clearance: null });
const HISTORY = 32, OUTER = 5.8;
const validProfile = (p) => exports.KINDS.includes(p.kind) && exports.SIDES.includes(p.side) && (p.kind !== 'Gantry' || p.side === 'Both');
exports.validProfile = validProfile;
const normalize = (p) => p.kind === 'None' ? exports.EMPTY_PROFILE : Object.freeze({ kind: p.kind, side: p.side });
const equal = (a, b) => a.kind === b.kind && a.side === b.side;
const palette = { steel: [.35, .40, .44], bright: [.64, .68, .70], dark: [.13, .17, .20], base: [.50, .51, .49], amber: [.96, .65, .16], white: [.89, .91, .84], red: [.65, .12, .09] };
// #endregion
// #region Conservative static scenery exclusion (built once, only on first authoring request)
// Ground, water and the navigable pavement are not solid scenery. RoadCapture's
// staticBase excludes the corridor strips. Remaining triangle bounds are indexed in
// 4 m cells. False positives are deliberately conservative: never cut donor geometry.
class SceneryClearanceIndex {
    cells = new Map();
    constructor(batches) { batches.forEach(b => { if (['Grass', 'Asphalt', 'Water'].includes(b.surface ?? ''))
        return; const v = b.vertices; for (let i = 0; i < v.length; i += 9) {
        const min = [Math.min(v[i], v[i + 3], v[i + 6]), Math.min(v[i + 1], v[i + 4], v[i + 7]), Math.min(v[i + 2], v[i + 5], v[i + 8])], max = [Math.max(v[i], v[i + 3], v[i + 6]), Math.max(v[i + 1], v[i + 4], v[i + 7]), Math.max(v[i + 2], v[i + 5], v[i + 8])], entry = { min, max };
        this.eachCell(entry, key => { const a = this.cells.get(key); if (a)
            a.push(entry);
        else
            this.cells.set(key, [entry]); });
    } }); }
    eachCell(b, visit) { for (let x = Math.floor(b.min[0] / 4); x <= Math.floor(b.max[0] / 4); x++)
        for (let z = Math.floor(b.min[2] / 4); z <= Math.floor(b.max[2] / 4); z++)
            visit(`${x}:${z}`); }
    blocked(b) { let hit = false; this.eachCell(b, key => { if (hit)
        return; hit = this.cells.get(key)?.some(q => q.min.every((v, i) => v < b.max[i] - 1e-5 && q.max[i] > b.min[i] + 1e-5)) ?? false; }); return hit; }
}
exports.SceneryClearanceIndex = SceneryClearanceIndex;
// #endregion
// #region Bounded procedural mesh kernels
// Stations are measured from the original junction; transverse positions follow the
// immutable sidewalk envelope, NOT the movable road centerline. All ground-contact
// solids remain outside the maximum K5.17 asphalt footprint (|cross| <= 5.5 m).
class CorridorCompiler {
    id;
    axis;
    height;
    scenery;
    obstacles = [];
    fixtures = [];
    skipped = [];
    groups = new Map();
    clearance = null;
    constructor(id, axis, height, scenery) {
        this.id = id;
        this.axis = axis;
        this.height = height;
        this.scenery = scenery;
    }
    point(s, c, y) { const { a, vertical } = this.axis; return vertical ? [a.x + c, y, a.z + s] : [a.x + s, y, a.z + c]; }
    floor(s, c) { const v = this.point(s, c, 0); return this.height(v[0], v[2]); }
    tri(p, a, b, c) { const v = this.groups.get(p) ?? []; if (!this.groups.has(p))
        this.groups.set(p, v); v.push(...a, ...b, ...c); }
    quad(p, a, b, c, d) { this.tri(p, a, b, c); this.tri(p, a, c, d); }
    // Closed box with independently elevated ends; used for rails and rigid crossbeams.
    prism(p, s0, s1, c0, c1, y0, y1, thickness) { const v = [this.point(s0, c0, y0), this.point(s1, c0, y1), this.point(s1, c1, y1), this.point(s0, c1, y0), this.point(s0, c0, y0 + thickness), this.point(s1, c0, y1 + thickness), this.point(s1, c1, y1 + thickness), this.point(s0, c1, y0 + thickness)]; [[0, 3, 2, 1], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]].forEach(([a, b, c, d]) => this.quad(p, v[a], v[b], v[c], v[d])); }
    cylinder(p, s, c, y, h, r0, r1 = r0) { const n = 12, lo = [], hi = []; for (let i = 0; i < n; i++) {
        const a = i * Math.PI * 2 / n;
        lo.push(this.point(s + Math.cos(a) * r0, c + Math.sin(a) * r0, y));
        hi.push(this.point(s + Math.cos(a) * r1, c + Math.sin(a) * r1, y + h));
    } const a = this.point(s, c, y), b = this.point(s, c, y + h); for (let i = 0; i < n; i++) {
        const j = (i + 1) % n;
        this.quad(p, lo[i], lo[j], hi[j], hi[i]);
        this.tri(p, a, lo[j], lo[i]);
        this.tri(p, b, hi[i], hi[j]);
    } }
    collision(s0, s1, c0, c1) { const a = this.point(s0, c0, 0), b = this.point(s1, c1, 0); this.obstacles.push({ x: (a[0] + b[0]) / 2, z: (a[2] + b[2]) / 2, hx: Math.abs(b[0] - a[0]) / 2, hz: Math.abs(b[2] - a[2]) / 2 }); }
    fixture(kind, s, side) { this.fixtures.push(Object.freeze({ id: `${this.id}:${kind}:${side}:${s}`, kind, station: s, side })); }
    base(s, c, r) { const ys = [-r, r].flatMap(ds => [-r, r].map(dc => this.floor(s + ds, c + dc))); const low = Math.min(...ys) - .04, high = Math.max(...ys) + .11; this.prism('base', s - r, s + r, c - r, c + r, low, low, high - low); return high; }
    post(s, c, top, r) { const y = this.base(s, c, .15); if (top <= y)
        throw Error('Infrastructure clearance invalid'); this.cylinder('steel', s, c, y, top - y, r, r * .82); }
    overhead(s, clear) { let high = -Infinity; for (let a = s - .65; a <= s + .65; a += .25)
        for (let c = -6; c <= 6; c += .25)
            high = Math.max(high, this.floor(a, c)); return high + clear + .15; }
    bollard(s, sign) { const c = sign * OUTER, y = this.base(s, c, .15); this.cylinder('dark', s, c, y, .72, .10, .09); this.cylinder('amber', s, c, y + .72, .12, .09); this.cylinder('bright', s, c, y + .84, .06, .09, .065); this.collision(s - .15, s + .15, c - .15, c + .15); this.fixture('Bollard', s, sign < 0 ? 'Left' : 'Right'); }
    rail(s, sign) { const c = sign * OUTER, end = s + 4; [s, end].forEach(x => { const y = this.floor(x, c) + .92; this.post(x, c, y, .07); }); for (let a = s; a < end; a += .5) {
        const b = a + .5, y0 = this.floor(a, c), y1 = this.floor(b, c);
        this.prism('steel', a, b, c - .09, c + .09, y0 + .61, y1 + .61, .20);
        this.prism('bright', a, b, c - .095, c + .095, y0 + .73, y1 + .73, .045);
    } this.prism('amber', s - .08, s + .08, c - .12, c + .12, this.floor(s, c) + .63, this.floor(s, c) + .63, .14); this.prism('amber', end - .08, end + .08, c - .12, c + .12, this.floor(end, c) + .63, this.floor(end, c) + .63, .14); this.collision(s - .15, end + .15, c - .15, c + .15); this.fixture('Guardrail', s, sign < 0 ? 'Left' : 'Right'); }
    lamp(s, sign) { const c = sign * OUTER, y = this.overhead(s, 4.8); this.post(s, c, y + .16, .085); const inner = sign * 4.25; this.prism('dark', s - .085, s + .085, Math.min(c, inner), Math.max(c, inner), y, y, .15); this.prism('steel', s - .28, s + .28, inner - .22, inner + .22, y - .04, y - .04, .18); this.prism('white', s - .22, s + .22, inner - .17, inner + .17, y - .06, y - .06, .02); this.collision(s - .15, s + .15, c - .15, c + .15); this.fixture('Lamp', s, sign < 0 ? 'Left' : 'Right'); this.clearance = Math.min(this.clearance ?? Infinity, 4.8); }
    gantry(s) { const y = this.overhead(s, 5.5); [-1, 1].forEach(sign => { const c = sign * OUTER; this.post(s, c, y + .45, .10); this.collision(s - .15, s + .15, c - .15, c + .15); }); this.prism('steel', s - .23, s + .23, -OUTER, OUTER, y, y, .34); this.prism('dark', s - .15, s + .15, -1.6, 1.6, y + .34, y + .34, .74); [-1, 1].forEach(sign => this.prism('amber', s - .18, s + .18, sign * 1.3 - .15, sign * 1.3 + .15, y + .46, y + .46, .4)); this.fixture('ClearanceGantry', s, 'Both'); this.clearance = 5.5; }
    // Transaction-local placement: record the exact emitted fixture volume, then
    // truncate only its newly emitted vertices on an occupied site. Original resources
    // and other accepted fixtures remain unchanged.
    attempt(build) { const lengths = new Map(Array.from(this.groups, ([k, v]) => [k, v.length])), obstacles = this.obstacles.length, fixtures = this.fixtures.length, clearance = this.clearance; build(); const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity]; this.groups.forEach((v, k) => { for (let i = lengths.get(k) ?? 0; i < v.length; i += 3)
        for (let a = 0; a < 3; a++) {
            min[a] = Math.min(min[a], v[i + a]);
            max[a] = Math.max(max[a], v[i + a]);
        } }); if (!this.scenery.blocked({ min: min, max: max }))
        return; this.skipped.push(...this.fixtures.slice(fixtures)); this.fixtures.length = fixtures; this.obstacles.length = obstacles; this.clearance = clearance; this.groups.forEach((v, k) => { const n = lengths.get(k); if (n === undefined)
        this.groups.delete(k);
    else
        v.length = n; }); }
    finish() { return Object.freeze({ batches: Array.from(this.groups, ([p, v]) => ({ color: palette[p], surface: p === 'base' ? 'Concrete' : 'Plain', vertices: Float32Array.from(v) })), obstacles: this.obstacles, fixtures: this.fixtures, skipped: this.skipped, clearance: this.clearance }); }
}
const generators = {
    Bollards: (c, s) => [12, 16, 28, 32].forEach(x => c.attempt(() => c.bollard(x, s))),
    Guardrails: (c, s) => [12, 28].forEach(x => c.attempt(() => c.rail(x, s))),
    Lamps: (c, s) => [14, 30].forEach(x => c.attempt(() => c.lamp(x, s))),
    Boulevard: (c, s) => { [13, 31].forEach(x => c.attempt(() => c.lamp(x, s))); [17, 27].forEach(x => c.attempt(() => c.bollard(x, s))); }
};
// #endregion
// #region Authoritative corridor document and bounded transactional history
class InfrastructureDocument {
    roads;
    height;
    ids;
    profiles = new Map();
    meshes = new Map();
    past = [];
    future = [];
    scenery;
    planned = new WeakMap();
    revision = 0;
    constructor(roads, height) {
        this.roads = roads;
        this.height = height;
        this.ids = Object.freeze(roads.ids.slice());
    }
    clearHistory() { this.past.length = 0; this.future.length = 0; }
    get editedCount() { return this.profiles.size; }
    get canUndo() { return this.past.length > 0; }
    get canRedo() { return this.future.length > 0; }
    profile(id) { return this.profiles.get(id) ?? exports.EMPTY_PROFILE; }
    mesh(id) { return this.meshes.get(id) ?? EMPTY_MESH; }
    edgeBatches(id) { return this.mesh(id).batches; }
    batches() { return this.ids.flatMap(id => this.edgeBatches(id)); }
    obstacles() { return this.ids.flatMap(id => this.mesh(id).obstacles); }
    get skippedCount() { return this.ids.reduce((n, id) => n + this.mesh(id).skipped.length, 0); }
    get fixtureCount() { return this.ids.reduce((n, id) => n + this.mesh(id).fixtures.length, 0); }
    compile(id, p) { if (p.kind === 'None')
        return EMPTY_MESH; const line = this.roads.centerline(id, { bow: 0, halfWidth: 4 }), a = line[0], b = line.at(-1); if (!a || !b || Math.abs(Math.hypot(b.x - a.x, b.z - a.z) - 44) > 1e-6)
        throw Error('Unsupported infrastructure corridor'); const c = new CorridorCompiler(id, { a, vertical: a.x === b.x }, this.height, this.scenery ??= new SceneryClearanceIndex(this.roads.staticBase)); if (p.kind === 'Gantry')
        c.attempt(() => c.gantry(16));
    else
        (p.side === 'Both' ? [-1, 1] : [p.side === 'Left' ? -1 : 1]).forEach(s => generators[p.kind](c, s)); return c.finish(); }
    plan(ids, profile, allowed) {
        if (!(0, exports.validProfile)(profile) || !ids.length || ids.some(id => !this.ids.includes(id) || !allowed(id) || (profile.kind !== 'None' && (this.roads.profile(id).rise ?? 0) > 0)))
            return null;
        const p = normalize(profile), wanted = new Set(ids), entries = this.ids.filter(id => wanted.has(id) && !equal(this.profile(id), p)).map(id => Object.freeze({ id, profile: p }));
        if (!entries.length)
            return null;
        // Staging compiles exact candidate geometry and counts without publishing any mesh.
        // A weak-keyed lease retains only candidates still referenced by the host; commit
        // consumes the prepared resources instead of recompiling them.
        const meshes = new Map(entries.map(e => [e.id, this.compile(e.id, e.profile)]));
        let accepted = 0, skipped = 0;
        meshes.forEach(m => { accepted += m.fixtures.length; skipped += m.skipped.length; });
        const candidate = Object.freeze({ revision: this.revision, entries: Object.freeze(entries), accepted, skipped });
        this.planned.set(candidate, meshes);
        return candidate;
    }
    transact(entries, allowed, publish, prepared) { if (entries.some(e => !allowed(e.id) || (e.profile.kind !== 'None' && (this.roads.profile(e.id).rise ?? 0) > 0)))
        return false; const oldP = this.profiles, oldM = this.meshes, nextP = new Map(oldP), nextM = new Map(oldM); entries.forEach(e => { const m = prepared?.get(e.id) ?? this.compile(e.id, e.profile); if (e.profile.kind === 'None') {
        nextP.delete(e.id);
        nextM.delete(e.id);
    }
    else {
        nextP.set(e.id, e.profile);
        nextM.set(e.id, m);
    } }); this.profiles = nextP; this.meshes = nextM; try {
        publish();
    }
    catch (error) {
        this.profiles = oldP;
        this.meshes = oldM;
        try {
            publish();
        }
        catch { }
        throw error;
    } this.revision++; return true; }
    commit(c, allowed, publish) { const prepared = this.planned.get(c); if (!prepared || c.revision !== this.revision || !c.entries.length || new Set(c.entries.map(e => e.id)).size !== c.entries.length || c.entries.some(e => !this.ids.includes(e.id) || !(0, exports.validProfile)(e.profile) || equal(this.profile(e.id), e.profile)))
        return false; const after = c.entries.map(e => ({ id: e.id, profile: normalize(e.profile) })), before = after.map(e => ({ id: e.id, profile: this.profile(e.id) })); if (!this.transact(after, allowed, publish, prepared))
        return false; this.planned.delete(c); this.past.push({ before, after }); if (this.past.length > HISTORY)
        this.past.shift(); this.future.length = 0; return true; }
    undo(allowed, publish) { const d = this.past.at(-1); if (!d || !this.transact(d.before, allowed, publish))
        return false; this.past.pop(); this.future.push(d); return true; }
    redo(allowed, publish) { const d = this.future.at(-1); if (!d || !this.transact(d.after, allowed, publish))
        return false; this.future.pop(); this.past.push(d); return true; }
    retain(previous) { if (this.ids.join('|') !== previous.ids.join('|'))
        throw Error('Incompatible infrastructure corridors'); const p = new Map(), m = new Map(); previous.profiles.forEach((v, id) => { if ((this.roads.profile(id).rise ?? 0) > 0)
        throw Error("Infrastructure conflicts with raised deck " + id); p.set(id, v); m.set(id, this.compile(id, v)); }); this.profiles = p; this.meshes = m; this.revision = previous.revision + 1; this.past.length = 0; this.future.length = 0; }
}
exports.InfrastructureDocument = InfrastructureDocument;
// #endregion

}],
"packages/domains/world/IntersectionSignals.js":[{},function(require,module,exports){

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IntersectionSignals = void 0;
class IntersectionSignals {
    constructor() {
        this.cycle = 30;
    }
    markers(nodes) { return nodes.flatMap(n => [{ junction: n.id, axis: 'X', x: n.x - 4.8, z: n.z - 4.8 }, { junction: n.id, axis: 'Z', x: n.x + 4.8, z: n.z - 4.8 }]); }
    aspect(junction, axis, time) { const phase = ((time + junction * 3 + (axis === 'Z' ? 15 : 0)) % this.cycle + this.cycle) % this.cycle; return phase < 11 ? 'Green' : phase < 13 ? 'Amber' : 'Red'; }
    compile(path, nodes) { const out = []; nodes.forEach(n => { const s = path.project(n.x, n.z, 0, path.length), pose = path.sample(s, { x: 0, z: 0, heading: 0 }); if (Math.hypot(pose.x - n.x, pose.z - n.z) > 5.5 || (!path.closed && (s < 8 || s > path.length - 3)))
        return; const stop = s - 8; path.sample(stop, pose); out.push({ junction: n.id, axis: Math.abs(Math.sin(pose.heading)) > .707 ? 'X' : 'Z', stop: (stop + path.length) % path.length }); }); return out.sort((a, b) => a.stop - b.stop); }
    distance(approaches, cursor, length, closed, time) { let nearest = Infinity; for (let i = 0; i < approaches.length; i++) {
        const a = approaches[i];
        let d = a.stop - cursor;
        if (closed && d < -.15)
            d += length;
        if (d >= -.15 && d < 22 && this.aspect(a.junction, a.axis, time) !== 'Green')
            nearest = Math.min(nearest, Math.max(0, d));
    } return nearest; }
}
exports.IntersectionSignals = IntersectionSignals;
// #endregion


}],
"packages/domains/world/MetroAssets.js":[{"./ProceduralWorld":"packages/domains/world/ProceduralWorld.js"},function(require,module,exports){

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MeshKit = exports.districtKinds = void 0;
exports.tree = tree;
exports.parcel = parcel;
const ProceduralWorld_1 = require("./ProceduralWorld");
// #region Semantic procedural asset recipes and stable parcel identities
exports.districtKinds = ['Downtown', 'Historic residential', 'River arts', 'Medical', 'University', 'Retail', 'Industrial', 'Civic', 'Hospitality', 'Recreation', 'Transit', 'Mixed use'];
class MeshKit {
    constructor() {
        this.groups = new Map();
    }
    triangle(c, s, a, b, d) { const key = c.join(',') + '|' + s; let g = this.groups.get(key); if (!g) {
        g = { color: c, surface: s, data: [] };
        this.groups.set(key, g);
    } g.data.push(...a, ...b, ...d); }
    quad(c, s, a, b, d, e) { this.triangle(c, s, a, b, d); this.triangle(c, s, a, d, e); }
    rect(c, s, x0, z0, x1, z1, y = 0) { this.quad(c, s, [x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]); }
    box(c, s, x, z, w, d, y, h) { const a = x - w / 2, b = x + w / 2, f = z - d / 2, g = z + d / 2, t = y + h; this.rect(c, s, a, f, b, g, t); this.quad(c, s, [a, y, f], [b, y, f], [b, t, f], [a, t, f]); this.quad(c, s, [b, y, g], [a, y, g], [a, t, g], [b, t, g]); this.quad(c, s, [a, y, g], [a, y, f], [a, t, f], [a, t, g]); this.quad(c, s, [b, y, f], [b, y, g], [b, t, g], [b, t, f]); }
    get triangles() { let count = 0; for (const g of this.groups.values())
        count += g.data.length / 9; return count; }
    batches() { return Array.from(this.groups.values(), g => ({ color: g.color, surface: g.surface, vertices: Float32Array.from(g.data) })); }
}
exports.MeshKit = MeshKit;
const brick = [.57, .30, .22], stone = [.72, .70, .64], trim = [.82, .80, .72], glass = [.16, .26, .32], roof = [.23, .28, .30], green = [.20, .39, .19], bark = [.38, .26, .18], dark = [.15, .18, .20], metal = [.49, .53, .54];
function tree(k, x, z, h) { k.box(bark, 'Bark', x, z, .30, .30, 0, h * .65); for (let tier = 0; tier < 3; tier++) {
    const y = h * (.37 + tier * .21), r = h * (.26 - tier * .055), top = y + h * .42;
    for (let j = 0; j < 10; j++) {
        const a = j * Math.PI / 5, b = (j + 1) * Math.PI / 5;
        k.triangle(green, 'Foliage', [x + r * Math.cos(a), y, z + r * Math.sin(a)], [x + r * Math.cos(b), y, z + r * Math.sin(b)], [x, top, z]);
    }
} }
function parcel(k, kind, id, seed, x, z, w, d) {
    const rand = (0, ProceduralWorld_1.seeded)(seed), start = k.triangles;
    let h = 0;
    const building = (width, depth, floors, color, pitched = false) => { h = floors * 3.1; k.box(color, 'Facade', x, z, width, depth, 0, h); k.box(stone, 'Facade', x, z, width + .2, depth + .2, 0, .25); for (let f = 0; f < floors; f++) {
        const y = f * 3.1 + .85;
        k.box(trim, 'Facade', x, z, width + .16, depth + .16, y - .24, .13);
        for (const sign of [-1, 1]) {
            for (let j = -Math.floor(width / 4); j <= Math.floor(width / 4); j++) {
                const xx = x + j * 1.9, zz = z + sign * (depth / 2 + .03);
                k.box(glass, 'Glass', xx, zz, 1.24, .05, y, 1.55);
                k.box(trim, 'Facade', xx, zz + sign * .035, 1.46, .11, y - .12, .10);
                k.box(trim, 'Facade', xx, zz + sign * .035, .06, .10, y, 1.55);
            }
            for (let j = -Math.floor(depth / 4); j <= Math.floor(depth / 4); j++) {
                const xx = x + sign * (width / 2 + .03), zz = z + j * 1.9;
                k.box(glass, 'Glass', xx, zz, .05, 1.24, y, 1.55);
            }
        }
    } k.box(roof, 'Facade', x, z, width + .3, depth + .3, h, .32); if (pitched) {
        const a = x - width / 2 - .2, b = x + width / 2 + .2, f = z - depth / 2 - .2, g = z + depth / 2 + .2, top = h + 2.4;
        k.triangle(roof, 'Facade', [a, h, f], [b, h, f], [x, top, f]);
        k.triangle(roof, 'Facade', [b, h, g], [a, h, g], [x, top, g]);
        k.quad(roof, 'Facade', [a, h, f], [x, top, f], [x, top, g], [a, h, g]);
        k.quad(roof, 'Facade', [x, top, f], [b, h, f], [b, h, g], [x, top, g]);
        k.box(brick, 'Facade', x + width * .23, z, .65, .65, h + 1.0, 1.8);
        h = top;
    }
    else {
        k.box(metal, 'Facade', x, z, width * .3, depth * .3, h + .32, .65);
        h += .97;
    } k.box(dark, 'Plain', x, z - depth / 2 - .06, 1.5, .1, 0, 2.1); };
    switch (kind) {
        case 'Recreation':
            k.rect([.27, .50, .24], 'Grass', x - w / 2, z - d / 2, x + w / 2, z + d / 2, .012);
            k.rect(stone, 'Concrete', x - 1, z - d / 2, x + 1, z + d / 2, .03);
            for (const dx of [-w * .32, w * .32])
                for (const dz of [-d * .30, d * .30])
                    tree(k, x + dx, z + dz, 4 + rand() * 3);
            k.box(roof, 'Plain', x + 3, z, 2, .5, .25, .2);
            k.box(brick, 'Facade', x + 3, z, 2, .1, .45, .5);
            break;
        case 'Industrial':
            building(w * .88, d * .85, 2, metal);
            for (const j of [-1, 0, 1]) {
                k.box(dark, 'Plain', x + j * 3, z - d * .425 - .1, 2.4, .15, 0, 2.8);
                k.box(trim, 'Facade', x + j * 3, z - d * .425 - .22, 2.7, .45, 2.8, .22);
            }
            break;
        case 'Historic residential':
            building(w * .64, d * .65, 1 + Math.floor(rand() * 2), rand() < .5 ? brick : stone, true);
            k.box(trim, 'Facade', x, z - d * .36, w * .50, 1.1, 0, .23);
            tree(k, x + w * .37, z + d * .35, 4 + rand() * 2);
            break;
        case 'Transit':
            building(w * .72, d * .62, 1, stone);
            k.box(roof, 'Facade', x, z - d * .39, w * .9, 2.3, 2.7, .18);
            for (const dx of [-w * .4, w * .4])
                k.box(metal, 'Plain', x + dx, z - d * .39, .18, .18, 0, 2.7);
            break;
        default: {
            const floors = kind === 'Downtown' ? 4 + Math.floor(rand() * 5) : kind === 'Medical' || kind === 'Hospitality' ? 3 + Math.floor(rand() * 3) : kind === 'River arts' || kind === 'Retail' ? 1 + Math.floor(rand() * 2) : 2 + Math.floor(rand() * 3);
            building(w * .84, d * .82, floors, kind === 'River arts' || kind === 'Downtown' ? brick : stone);
            if (kind === 'Retail' || kind === 'Mixed use' || kind === 'River arts') {
                const accent = [.24 + rand() * .4, .25 + rand() * .36, .24 + rand() * .32];
                k.box(accent, 'Facade', x, z - d * .44, w * .76, 1.25, 2.45, .22);
                for (const dx of [-w * .25, w * .25])
                    k.box(glass, 'Glass', x + dx, z - d * .41 - .05, w * .25, .12, .35, 1.8);
            }
            if (kind === 'Medical' || kind === 'Civic' || kind === 'University') {
                k.box(trim, 'Facade', x, z - d * .45, w * .55, 2.3, 2.65, .24);
                for (const dx of [-w * .23, w * .23])
                    k.box(stone, 'Facade', x + dx, z - d * .47, .22, .22, 0, 2.65);
            }
            break;
        }
    }
    return { id, kind, x, z, width: w, depth: d, height: h, seed, triangles: k.triangles - start };
}
// #endregion


}],
"packages/domains/world/MetroInfrastructure.js":[{"./ProceduralWorld":"packages/domains/world/ProceduralWorld.js"},function(require,module,exports){

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.infrastructureKinds = void 0;
exports.infrastructure = infrastructure;
const ProceduralWorld_1 = require("./ProceduralWorld");
// #region Deterministic roadside infrastructure, outside the paved envelope
exports.infrastructureKinds = ['Bus shelter', 'Bicycle rack', 'Fire hydrant', 'Utility cabinet', 'Recycling station', 'Wayfinding sign', 'River overlook', 'Rail signal'];
const metal = [.30, .35, .37], light = [.68, .71, .67], glass = [.29, .49, .55], wood = [.46, .29, .17], red = [.67, .15, .10], blue = [.12, .33, .55], green = [.23, .42, .29];
function infrastructure(k, seed, tile) {
    const records = [];
    for (let i = 0; i < exports.infrastructureKinds.length; i++) {
        const kind = exports.infrastructureKinds[i], variant = (seed ^ Math.imul(tile, 0x9e3779b1) ^ Math.imul(i + 1, 0x85ebca6b)) >>> 0, r = (0, ProceduralWorld_1.seeded)(variant), z = 8 + i * 10 + r() * 2, x = i === 6 ? -102.5 : i === 7 ? 65.5 : i % 2 === 0 ? -96 : 52;
        const before = k.triangles;
        const box = (c, w, d, y, h, dx = 0, dz = 0) => k.box(c, 'Facade', x + dx, z + dz, w, d, y, h);
        switch (kind) {
            case 'Bus shelter':
                box(light, 1.9, 4.4, 0, .12);
                for (const a of [-1, 1])
                    for (const b of [-1, 1])
                        box(metal, .12, .12, .12, 2.6, a * .83, b * 1.97);
                box(blue, 2.05, 4.6, 2.72, .18);
                box(glass, .08, 3.8, .45, 1.9, -.85);
                box(wood, .45, 2.8, .63, .12, -.42);
                for (const b of [-1, 1])
                    box(metal, .1, .1, .12, .51, -.42, b * 1.1);
                break;
            case 'Bicycle rack':
                for (let j = -1; j <= 1; j++) {
                    for (const a of [-1, 1])
                        box(metal, .12, .12, 0, .83, a * .33, j * .65);
                    box(metal, .78, .12, .78, .12, 0, j * .65);
                }
                break;
            case 'Fire hydrant':
                box(red, .38, .38, 0, .16);
                box(red, .23, .23, .16, .67);
                box(red, .33, .33, .79, .15);
                box(light, .42, .16, .48, .16);
                break;
            case 'Utility cabinet':
                box(light, 1.35, 1.2, 0, .14);
                box(green, 1.1, 1, .14, 1.25);
                box(metal, .035, .74, .32, .84, .56);
                box(light, .04, .1, .64, .22, .59, .2);
                break;
            case 'Recycling station':
                for (const j of [-1, 0, 1]) {
                    const c = j === -1 ? green : j === 0 ? blue : metal;
                    box(c, .72, .64, 0, .97, 0, j * .77);
                    box(light, .77, .69, .97, .09, 0, j * .77);
                    box(metal, .07, .32, .73, .1, .37, j * .77);
                }
                break;
            case 'Wayfinding sign':
                box(metal, .12, .12, 0, 2.8);
                box(blue, .10, 1.5, 2.12, .55);
                box(light, .12, 1.2, 2.23, .08);
                box(light, .12, .65, 2.42, .08);
                break;
            case 'River overlook':
                box(wood, 2.3, 4.4, .03, .13);
                for (let j = -2; j <= 2; j++)
                    box(metal, .10, .10, .16, 1.03, -1.02, j * .95);
                box(metal, .13, 4.15, 1.16, .12, -1.02);
                box(wood, .5, 1.8, .58, .1, .37);
                for (const a of [-1, 1])
                    box(metal, .1, .1, .16, .42, .37, a * .65);
                break;
            case 'Rail signal':
                box(light, .5, .5, 0, .15);
                box(metal, .19, .19, .15, 3.3);
                box(metal, .27, .42, 3.14, .85);
                box(red, .30, .23, 3.65, .23);
                box(light, .30, .23, 3.29, .23);
                break;
        }
        records.push({ id: `${seed}:${tile}:infrastructure:${i}`, kind, x, z, seed: variant, triangles: k.triangles - before });
    }
    return records;
}
// #endregion


}],
"packages/domains/world/MetroWorld.js":[{"./MetroInfrastructure":"packages/domains/world/MetroInfrastructure.js","./ProceduralWorld":"packages/domains/world/ProceduralWorld.js","./RoadNetwork":"packages/domains/world/RoadNetwork.js","./RoadEnvelope":"packages/domains/world/RoadEnvelope.js","./MetroAssets":"packages/domains/world/MetroAssets.js"},function(require,module,exports){

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MetroWorld = exports.REBASE_TILES = exports.TILE_LENGTH = void 0;
exports.generateDistrict = generateDistrict;
const MetroInfrastructure_1 = require("./MetroInfrastructure");
const ProceduralWorld_1 = require("./ProceduralWorld");
const RoadNetwork_1 = require("./RoadNetwork");
const RoadEnvelope_1 = require("./RoadEnvelope");
const MetroAssets_1 = require("./MetroAssets");
exports.TILE_LENGTH = 88, exports.REBASE_TILES = 8;
const asphalt = [.18, .205, .23], walk = [.55, .55, .53], white = [.88, .88, .83], yellow = [.93, .72, .28], ground = [.33, .45, .30], dark = [.22, .24, .26];
const tileSeed = (seed, id) => (seed ^ Math.imul(id, 0x9e3779b1)) >>> 0;
const kindAt = (seed, id) => MetroAssets_1.districtKinds[((id + seed % MetroAssets_1.districtKinds.length) % MetroAssets_1.districtKinds.length + MetroAssets_1.districtKinds.length) % MetroAssets_1.districtKinds.length];
// #region Chunk compilation. Each chunk has the same two arterial seam connections.
function generateDistrict(seed, id) {
    const kind = kindAt(seed, id), rnd = (0, ProceduralWorld_1.seeded)(tileSeed(seed, id)), k = new MetroAssets_1.MeshKit(), roads = [], assets = [];
    const rect = (x0, z0, x1, z1) => { roads.push({ x0, z0, x1, z1 }); k.rect(asphalt, 'Asphalt', x0, z0, x1, z1); };
    k.rect(ground, 'Grass', -104, 0, 64, exports.TILE_LENGTH, -.02);
    // A regional river/greenway corridor with consistent seams. Water stays outside the road envelope.
    k.rect([.13, .42, .56], 'Water', -116, 0, -104, exports.TILE_LENGTH, -.20);
    k.rect([.58, .60, .53], 'Concrete', -104, 0, -101, exports.TILE_LENGTH, .025);
    k.rect([.46, .46, .42], 'Concrete', -101, 0, -98, exports.TILE_LENGTH, .035);
    // Rail right-of-way backdrop; rail is decorative until a transport graph is implemented.
    k.rect([.32, .31, .29], 'Plain', 59, 0, 63, exports.TILE_LENGTH, .015);
    for (const x of [60, 62])
        k.rect([.57, .58, .60], 'Plain', x - .045, 0, x + .045, exports.TILE_LENGTH, .055);
    for (let z = 1; z < 88; z += 1.8)
        k.rect([.32, .23, .16], 'Plain', 59.5, z, 62.5, z + .16, .035);
    // Continuous north/south streets, four junctions per cross street. Avoid coplanar duplicates.
    for (const x of [-88, -44, 0, 44]) {
        for (const [a, b] of [[0, 22 - RoadEnvelope_1.JUNCTION_HALF], [22 + RoadEnvelope_1.JUNCTION_HALF, 66 - RoadEnvelope_1.JUNCTION_HALF], [66 + RoadEnvelope_1.JUNCTION_HALF, 88]]) {
            rect(x - RoadEnvelope_1.ROAD_HALF, a, x + RoadEnvelope_1.ROAD_HALF, b);
            for (const sign of [-1, 1]) {
                k.rect(walk, 'Concrete', x + sign * 5 - 1, a, x + sign * 5 + 1, b, .08);
                k.rect(white, 'Plain', x + sign * 3.7 - .04, a, x + sign * 3.7 + .04, b, .009);
            }
            for (let z = a + 1; z + 2 < b; z += 5)
                k.rect(yellow, 'Plain', x - .05, z, x + .05, z + 2, .009);
        }
        for (const z of [22, 66]) {
            rect(x - RoadEnvelope_1.JUNCTION_HALF, z - RoadEnvelope_1.JUNCTION_HALF, x + RoadEnvelope_1.JUNCTION_HALF, z + RoadEnvelope_1.JUNCTION_HALF);
            for (const dx of [-1, 1])
                for (const dz of [-1, 1])
                    k.rect(walk, 'Concrete', x + dx * 7.5 - .95, z + dz * 7.5 - .95, x + dx * 7.5 + .95, z + dz * 7.5 + .95, .08);
            for (const dx of [-1, 1]) {
                k.box(dark, 'Plain', x + dx * 7.3, z + 7.3, .16, .16, 0, 4.4);
                k.box(dark, 'Plain', x + dx * 7.3, z + 7.3, .9, .15, 4.25, .15);
            }
        }
    }
    for (const z of [22, 66])
        for (const x of [-88, -44, 0]) {
            const a = x + RoadEnvelope_1.JUNCTION_HALF, b = x + 44 - RoadEnvelope_1.JUNCTION_HALF;
            rect(a, z - 4, b, z + 4);
            for (const sign of [-1, 1]) {
                k.rect(walk, 'Concrete', a, z + sign * 5 - 1, b, z + sign * 5 + 1, .08);
                k.rect(white, 'Plain', a, z + sign * 3.7 - .04, b, z + sign * 3.7 + .04, .009);
            }
            for (let q = a + 1; q + 2 < b; q += 5)
                k.rect(yellow, 'Plain', q, z - .05, q + 2, z + .05, .009);
            for (const q of [a + 1, b - 2])
                for (let l = -3.4; l < 3.5; l += .85)
                    k.rect(white, 'Plain', q, z + l, q + 1, z + l + .35, .012);
        }
    // Mixed parcels: twelve identifiable land-use families, generated only on demand.
    let n = 0;
    for (const x of [-66, -22, 22])
        for (const z of [10, 44, 78]) {
            for (const side of [-1, 1]) {
                const w = 12 + rnd() * 2, d = z === 44 ? 15 : 10, px = x + side * 8;
                const type = n % 4 === 3 ? MetroAssets_1.districtKinds[(MetroAssets_1.districtKinds.indexOf(kind) + 1 + Math.floor(rnd() * 11)) % MetroAssets_1.districtKinds.length] : kind;
                assets.push((0, MetroAssets_1.parcel)(k, type, `${seed}:${id}:${n}`, tileSeed(seed, id * 64 + n), px, z, w, d));
                n++;
            }
        }
    for (const x of [-100, 57])
        for (let z = 4; z < 88; z += 11) {
            (0, MetroAssets_1.tree)(k, x, z, 5 + rnd() * 4);
        }
    // Distant Blue Ridge silhouettes outside developed parcels. No road obstruction.
    for (let z = 0; z < 88; z += 22) {
        const x = 63, w = 11 + rnd() * 8, h = 8 + rnd() * 12;
        k.triangle([.30, .39, .34], 'Facade', [x, 0, z], [x + w, 0, z + 22], [x + w * .55, h, z + 11]);
        k.triangle([.25, .35, .30], 'Facade', [x + w, 0, z + 22], [x + w * 1.5, 0, z], [x + w * .55, h, z + 11]);
    }
    return { id, kind, assets, infrastructure: (0, MetroInfrastructure_1.infrastructure)(k, seed, id), roads, batches: k.batches() };
}
// #endregion
// #region Bounded rolling window, route extension and floating origin
class MetroWorld extends ProceduralWorld_1.ProceduralWorld {
    constructor(spec) {
        super({ ...spec, metro: true, topology: 'Network', cornering: 'Precision', tour: 'Endless', grade: 0, terrain: 'Affine', signals: 'Central', trafficPattern: 'Perimeter' }, true);
        this.limit = 1024;
        this.preserveHeadingOnBlock = true;
        this.batches = [];
        this.cache = new Map();
        this.baseTile = 0;
        this.currentTile = 0;
        this.revision = 0;
        this.generated = 0;
        this.pavement = new RoadEnvelope_1.RoadEnvelope([]);
        this.assetRecords = [];
        this.roadRects = [];
        this.refresh(0, true);
    }
    height(_x, _z) { return 0; }
    get district() { return kindAt(this.spec.seed, this.currentTile); }
    get residentTiles() { return this.cache.size; }
    get infrastructureRecords() { return this.residentChunks.flatMap(tile => tile.infrastructure.map(a => ({ ...a, z: a.z + (tile.id - this.baseTile) * exports.TILE_LENGTH }))); }
    get residentChunks() { return Array.from(this.cache.values()).sort((a, b) => a.id - b.id); }
    side(id) { const choice = tileSeed(this.spec.seed, id) >>> 24; return choice % 5 === 0 ? 0 : choice % 2 ? 44 : -44; }
    refresh(z, force = false) {
        const id = this.baseTile + Math.floor(z / exports.TILE_LENGTH);
        if (!force && id === this.currentTile)
            return { changed: false, shift: 0 };
        this.currentTile = id;
        let shift = 0;
        if (Math.abs(id - this.baseTile) >= exports.REBASE_TILES) {
            shift = (id - this.baseTile) * exports.TILE_LENGTH;
            this.baseTile = id;
        }
        const first = id - 1, last = id + 3;
        for (const key of this.cache.keys())
            if (key < first || key > last)
                this.cache.delete(key);
        for (let key = first; key <= last; key++)
            if (!this.cache.has(key)) {
                this.cache.set(key, generateDistrict(this.spec.seed, key));
                this.generated++;
            }
        const geometry = [], rects = [], records = [], nodes = [];
        const push = (x, z) => { const p = nodes[nodes.length - 1]; if (!p || p.x !== x || p.z !== z)
            nodes.push({ id: nodes.length, x, z }); };
        for (let key = first; key <= last; key++) {
            const tile = this.cache.get(key), offset = (key - this.baseTile) * exports.TILE_LENGTH;
            for (const b of tile.batches) {
                const vertices = b.vertices.slice();
                for (let i = 2; i < vertices.length; i += 3)
                    vertices[i] += offset;
                geometry.push({ ...b, vertices });
            }
            for (const r of tile.roads)
                rects.push({ ...r, z0: r.z0 + offset, z1: r.z1 + offset });
            for (const a of tile.assets)
                records.push({ ...a, z: a.z + offset });
            const side = this.side(key);
            push(0, offset);
            push(0, offset + 22);
            push(side, offset + 22);
            push(side, offset + 66);
            push(0, offset + 66);
            push(0, offset + 88);
        }
        // The union test also joins seam-spanning road rectangles to avoid a false curb at tile edges.
        for (const x of [-88, -44, 0, 44])
            rects.push({ x0: x - 4, x1: x + 4, z0: (first - this.baseTile) * 88, z1: (last + 1 - this.baseTile) * 88 });
        for (let key = first; key <= last; key++)
            for (const z of [22, 66])
                rects.push({ x0: -92, x1: 48, z0: (key - this.baseTile) * 88 + z - 4, z1: (key - this.baseTile) * 88 + z + 4 });
        this.batches = geometry;
        this.roadRects = rects;
        this.assetRecords = records;
        this.pavement = new RoadEnvelope_1.RoadEnvelope(rects);
        this.path = new RoadNetwork_1.LanePath({ nodes }, nodes.map(n => n.id), false, true);
        this.revision++;
        return { changed: true, shift };
    }
    resetStream() { if (this.baseTile === 0 && this.currentTile === 0)
        return; this.baseTile = 0; this.currentTile = 0; this.refresh(0, true); }
    blocked(x0, z0, x1, z1, heading, previousHeading = heading) { return this.pavement.blocked(x0, z0, x1, z1, heading, previousHeading); }
}
exports.MetroWorld = MetroWorld;
// #endregion


}],
"packages/domains/world/PlacementService.js":[{"./GenerationCoordinator":"packages/domains/world/GenerationCoordinator.js"},function(require,module,exports){

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.protectedFootprint = protectedFootprint;
exports.supportFootprint = supportFootprint;
exports.planPlacement = planPlacement;
exports.commitPlacement = commitPlacement;
const GenerationCoordinator_1 = require("./GenerationCoordinator");
// #region Surface tickets and conservative full-footprint constraints
function protectedFootprint(doc, b) { for (let x = Math.floor(b.min[0] / 32); x <= Math.floor(b.max[0] / 32); x++)
    for (let z = Math.floor(b.min[2] / 32); z <= Math.floor(b.max[2] / 32); z++)
        if (doc.regionLocked((0, GenerationCoordinator_1.regionAt)(x * 32, z * 32)))
            return true; return false; }
function supportFootprint(world, b) { const h = b.max[1] - b.min[1]; let lo = Infinity, hi = -Infinity; const nx = Math.max(1, Math.ceil((b.max[0] - b.min[0]) / 1)), nz = Math.max(1, Math.ceil((b.max[2] - b.min[2]) / 1)); if (nx * nz > 1024)
    return null; for (let i = 0; i <= nx; i++)
    for (let j = 0; j <= nz; j++) {
        const x = b.min[0] + (b.max[0] - b.min[0]) * i / nx, z = b.min[2] + (b.max[2] - b.min[2]) * j / nz, s = world.resolveSurfaceAnchor({ surface: 'ground', x, z, offset: 0 }, h + .35);
        if (!s)
            return null;
        lo = Math.min(lo, s.y);
        hi = Math.max(hi, s.y);
    } return hi - lo <= .35 ? { lo, hi } : null; }
function planPlacement(world, source, position, rotation, scale) { const asset = { id: source.id, placement: source.category, origin: [0, 0, 0], bounds: source.bounds, batches: source.batches }; const x = position[0], z = position[2], transform = { position: [x, 0, z], rotation: [0, rotation, 0], scale: typeof scale === 'number' ? [scale, scale, scale] : scale }; const b = world.document.previewAsset(asset, transform); if (!b)
    return null; const support = supportFootprint(world, b); if (!support)
    return null; const t = { ...transform, position: [x, support.hi - b.min[1], z] }; const ticket = world.stageSurfaceAnchor({ surface: 'ground', x, z, offset: 0 }, b.max[1] - b.min[1] + .35); return ticket && world.document.canPlace(asset, t) ? Object.freeze({ asset, transform: t, ticket }) : null; }
function commitPlacement(world, items, publish) { if (!items.length || items.some(i => !world.validateSurfaceAnchor(i.ticket)))
    return false; return world.document.transact(d => d.placeMany(items), publish); }
// #endregion

}],
"packages/domains/world/ProceduralWorld.js":[{"./GenerationCoordinator":"packages/domains/world/GenerationCoordinator.js","./WorldDocument":"packages/domains/world/WorldDocument.js"},function(require,module,exports){

"use strict";
const regionalVariantRandom=require("./GenerationCoordinator").variantRandom;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProceduralWorld = exports.wrap = exports.themes = void 0;
exports.validateWorld = validateWorld;
exports.seeded = seeded;
// #region Deterministic finite world, road graph and static geometry
exports.themes = ['Vice Coast', 'Alpine GP', 'Tokyo Midnight', 'British Heritage', 'Motorsport GP', 'Desert Horizon', 'STRATA Industrial', 'Proving Grounds'];
const tau = 2 * Math.PI;
const wrap = (a) => (a % tau + tau) % tau;
exports.wrap = wrap;
const palettes = {
    'Vice Coast': { ground: [.42, .52, .43], build: [.84, .65, .55], accent: [.21, .81, .83], radius: 43, density: 34, trees: 48, height: 11 },
    'Alpine GP': { ground: [.36, .46, .37], build: [.64, .59, .49], accent: [.82, .83, .8], radius: 48, density: 9, trees: 72, height: 5 },
    'Tokyo Midnight': { ground: [.17, .21, .28], build: [.28, .33, .45], accent: [.85, .24, .65], radius: 42, density: 58, trees: 10, height: 21 },
    'British Heritage': { ground: [.39, .54, .32], build: [.66, .49, .34], accent: [.84, .78, .59], radius: 38, density: 24, trees: 46, height: 5 },
    'Motorsport GP': { ground: [.29, .48, .32], build: [.47, .5, .56], accent: [.94, .23, .2], radius: 50, density: 12, trees: 12, height: 5 },
    'Desert Horizon': { ground: [.66, .48, .29], build: [.75, .52, .33], accent: [.95, .8, .5], radius: 52, density: 8, trees: 8, height: 4 },
    'STRATA Industrial': { ground: [.34, .36, .38], build: [.47, .52, .58], accent: [.94, .48, .15], radius: 41, density: 22, trees: 8, height: 8 },
    'Proving Grounds': { ground: [.35, .43, .36], build: [.54, .57, .61], accent: [.95, .73, .25], radius: 35, density: 5, trees: 6, height: 4 }
};
function validateWorld(v) { const p = v; const variants=p?.buildingVariants;if(variants!==undefined&&(!variants||typeof variants!=='object'||Array.isArray(variants)||Object.keys(variants).length>64||Object.entries(variants).some(([k,n])=>!/^R:-?[0-9]{1,2}:-?[0-9]{1,2}$/.test(k)||!Number.isInteger(n)||n<1||n>0xffffffff)))throw Error('Invalid building variants'); if (!p || !exports.themes.includes(p.theme) || !Number.isSafeInteger(p.seed) || p.seed < 0 || p.seed > 0xffffffff || !Number.isInteger(p.traffic) || p.traffic < 0 || p.traffic > 12)
    throw Error('Invalid world profile'); if (p.topology !== undefined && !['Circuit', 'Network'].includes(p.topology))
    throw Error('Invalid topology'); if (p.destination !== undefined && (!Number.isInteger(p.destination) || p.destination < 1 || p.destination > 8))
    throw Error('Invalid destination'); if (p.signals !== undefined && !['Central', 'Coordinated'].includes(p.signals))
    throw Error('Invalid signals'); if (p.terrain !== undefined && !['Affine', 'Relief'].includes(p.terrain))
    throw Error('Invalid terrain profile'); if (p.trafficPattern !== undefined && !['Perimeter', 'District', 'FairDistrict'].includes(p.trafficPattern))
    throw Error('Invalid traffic pattern'); if (p.lighting !== undefined && !['Classic', 'Atmospheric'].includes(p.lighting))
    throw Error('Invalid lighting profile'); if (p.cornering !== undefined && !['Legacy', 'Precision'].includes(p.cornering))
    throw Error('Invalid cornering mode'); if (p.tour !== undefined && !['Destination', 'Endless'].includes(p.tour))
    throw Error('Invalid tour mode'); if (p.metro !== undefined && typeof p.metro !== 'boolean')
    throw Error('Invalid metro mode'); if (p.grade !== undefined && (!Number.isFinite(p.grade) || p.grade < 0 || p.grade > 5))
    throw Error('Invalid grade (0–5%)'); return { theme: p.theme, seed: p.seed, traffic: p.traffic, ...(p.topology ? { topology: p.topology } : {}), ...(p.destination !== undefined ? { destination: p.destination } : {}), ...(p.grade !== undefined ? { grade: p.grade } : {}), ...(p.signals ? { signals: p.signals } : {}), ...(p.terrain ? { terrain: p.terrain } : {}), ...(p.trafficPattern ? { trafficPattern: p.trafficPattern } : {}), ...(p.lighting ? { lighting: p.lighting } : {}), ...(p.cornering ? { cornering: p.cornering } : {}), ...(p.tour ? { tour: p.tour } : {}), ...(p.metro !== undefined ? { metro: p.metro } : {}), ...(variants!==undefined?{buildingVariants:Object.freeze({...variants})}:{}) }; }
function seeded(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
class ProceduralWorld {
    constructor(spec, deferGeometry = false) {
        this.obstacles = [];
        this.signalAngle = Math.PI;
        this.spec = validateWorld(spec);
        this.style = palettes[spec.theme];
        this.radius = this.style.radius;
        this.laneRadius = this.radius - 2;
        this.limit = this.radius + 32;
        this.nodes = Array.from({ length: 96 }, (_, id) => { const a = id * tau / 96; return { id, x: this.laneRadius * Math.sin(a), z: this.laneRadius * Math.cos(a), next: (id + 1) % 96, speed: 9 }; });
        this.batches = deferGeometry ? [] : this.compile();
    }
    height(x, z) { const d = Math.abs(Math.hypot(x, z) - this.radius); return Math.min(.14, Math.max(0, d - 6) * .008) * (.5 + .5 * Math.sin(x * .12 + this.spec.seed % 19) * Math.cos(z * .13)); }
    blocked(x0,z0,x1,z1,heading){return this.editedSpatial?.blocked(x0,z0,x1,z1,heading)??false;}
    signalPhase(seconds) { return seconds % 24 < 15 ? 'Green' : 'Red'; }
    pose(a, r = this.laneRadius) { return [r * Math.sin(a), 0, r * Math.cos(a)]; }
    angle(x, z) { return (0, exports.wrap)(Math.atan2(x, z)); }
    route(from, to) { const n = this.nodes.length; if (!Number.isInteger(from) || !Number.isInteger(to) || from < 0 || from >= n || to < 0 || to >= n)
        throw Error('Invalid lane node'); return Array.from({ length: (to - from + n) % n + 1 }, (_, i) => this.nodes[(from + i) % n]); }
    compile() {
        const groups = new Map(); const capture=new (require("./WorldDocument").EntityCapture)();
        const bucket = (color) => { var _a; const k = color.join(','); const b = (_a = groups.get(k)) !== null && _a !== void 0 ? _a : { color, data: [] }; groups.set(k, b); return b.data; };
        const quad = (c, a, b, d, e) => bucket(c).push(...a, ...b, ...d, ...a, ...d, ...e);
        const tri = (c, a, b, d) => bucket(c).push(...a, ...b, ...d);
        const rnd = seeded(this.spec.seed);
        const st = this.style;
        const ground = (x, z) => [x, this.height(x, z) - .012, z];
        const lim = this.limit;
        for (let z = -lim; z < lim; z += 2)
            for (let x = -lim; x < lim; x += 2)
                quad(st.ground, ground(x, z), ground(x + 2, z), ground(x + 2, z + 2), ground(x, z + 2));
        const p = (r, a, h) => [r * Math.sin(a), h, r * Math.cos(a)];
        const band = (c, r0, r1, h, a, b) => quad(c, p(r0, a, h), p(r1, a, h), p(r1, b, h), p(r0, b, h));
        const asphalt = [.21, .235, .27], curb = [.58, .59, .59], white = [.87, .88, .83], yellow = [.89, .7, .27];
        for (let i = 0; i < 384; i++) {
            const a = i * tau / 384, b = (i + 1) * tau / 384;
            band(asphalt, this.radius - 4, this.radius + 4, 0, a, b);
            band(curb, this.radius - 5, this.radius - 4, .012, a, b);
            band(curb, this.radius + 4, this.radius + 5, .012, a, b);
            band(white, this.radius - 3.78, this.radius - 3.68, .006, a, b);
            band(white, this.radius + 3.68, this.radius + 3.78, .006, a, b);
            if (i % 8 < 4)
                band(yellow, this.radius - .06, this.radius + .06, .008, a, b);
        }
        const box = (x, z, w, d, y, h, c) => { const a = x - w / 2, b = x + w / 2, f = z - d / 2, g = z + d / 2, t = y + h; quad(c, [a, t, f], [b, t, f], [b, t, g], [a, t, g]); quad(c, [a, y, f], [b, y, f], [b, t, f], [a, t, f]); quad(c, [b, y, g], [a, y, g], [a, t, g], [b, t, g]); quad(c, [a, y, g], [a, y, f], [a, t, f], [a, t, g]); quad(c, [b, y, f], [b, y, g], [b, t, g], [b, t, f]); };
        const windows = [.18, .29, .36];
        for (let i = 0; i < st.density; i++) {
            const a = tau * (i + .2 * rnd()) / st.density;
            const r = this.radius + 13 + (i % 2) * 10;
            const [x, , z] = p(r, a, 0);
            const w = 3 + rnd() * 4, d = 3 + rnd() * 4, legacyHeight = 2 + rnd() * st.height, variant=regionalVariantRandom(this.spec.seed,this.spec.buildingVariants,x,z,`circuit:${i}`),h=variant?2+variant()*st.height:legacyHeight,y = this.height(x, z);
            if (Math.abs(x) + w / 2 > lim || Math.abs(z) + d / 2 > lim)
                continue;
            capture.begin(groups);
            box(x, z, w, d, y, h, st.build);
            box(x, z, w + .2, d + .2, y + h, .25, st.accent);
            this.obstacles.push({ x, z, hx: w / 2, hz: d / 2 });
            for (let j = 1; j < h - .4; j += 1.65) {
                quad(windows, [x - w * .34, y + j, z - d / 2 - .012], [x + w * .34, y + j, z - d / 2 - .012], [x + w * .34, y + j + .62, z - d / 2 - .012], [x - w * .34, y + j + .62, z - d / 2 - .012]);
                quad(windows, [x + w * .34, y + j, z + d / 2 + .012], [x - w * .34, y + j, z + d / 2 + .012], [x - w * .34, y + j + .62, z + d / 2 + .012], [x + w * .34, y + j + .62, z + d / 2 + .012]);
                quad(windows, [x - w / 2 - .012, y + j, z - d * .34], [x - w / 2 - .012, y + j, z + d * .34], [x - w / 2 - .012, y + j + .62, z + d * .34], [x - w / 2 - .012, y + j + .62, z - d * .34]);
                quad(windows, [x + w / 2 + .012, y + j, z + d * .34], [x + w / 2 + .012, y + j, z - d * .34], [x + w / 2 + .012, y + j + .62, z - d * .34], [x + w / 2 + .012, y + j + .62, z + d * .34]);
                box(x, z, w + .08, d + .08, y + j - .1, .09, st.accent);
            }
            capture.end(groups,`circuit:building:${i}`,x,z);
        }
        const bark = [.36, .25, .16], leaf = [.18, .42, .24];
        for (let i = 0; i < st.trees; i++) {
            const a = tau * (i + .5 * rnd()) / st.trees, r = this.radius - 9 - rnd() * 12;
            const [x, , z] = p(r, a, 0), y = this.height(x, z), h = 2 + rnd() * 2;
            box(x, z, .18, .18, y, h, bark);
            for (let k = 0; k < 7; k++) {
                const t = k * tau / 7;
                tri(leaf, [x, y + h + .3, z], [x + Math.cos(t - .22) * 1.4, y + h - .4, z + Math.sin(t - .22) * 1.4], [x + Math.cos(t + .22) * 1.4, y + h - .4, z + Math.sin(t + .22) * 1.4]);
            }
        }
        // Theme-specific architecture and scenery, compiled only when the world is generated.
        const dark = [.16, .18, .22], light = [.91, .78, .54];
        const theme = this.spec.theme;
        switch (theme) {
            case 'Vice Coast': {
                const water = [.16, .48, .58];
                const beach = [.75, .64, .46];
                for (let i = 0; i < 96; i++) {
                    const a = i * tau / 96, b = (i + 1) * tau / 96;
                    band(water, 0, this.radius - 25, .16, a, b);
                    band(beach, this.radius - 25, this.radius - 22, .17, a, b);
                }
                for (let i = 0; i < 14; i++) {
                    const a = i * tau / 14;
                    const [x, , z] = p(this.radius - 7, a, 0);
                    const y = this.height(x, z);
                    box(x, z, .18, .18, y, 4.1, bark);
                    for (let k = 0; k < 9; k++) {
                        const t = k * tau / 9;
                        tri(leaf, [x, y + 4.2, z], [x + Math.cos(t - .22) * 2, y + 3.6, z + Math.sin(t - .22) * 2], [x + Math.cos(t + .22) * 2, y + 3.6, z + Math.sin(t + .22) * 2]);
                    }
                }
                break;
            }
            case 'Alpine GP':
            case 'Desert Horizon': {
                const rock = theme === 'Alpine GP' ? [.45, .49, .51] : [.68, .39, .23];
                const peak = theme === 'Alpine GP' ? [.83, .87, .9] : [.83, .57, .32];
                for (let i = 0; i < 12; i++) {
                    const a = i * tau / 12;
                    const [x, , z] = p(this.radius - 17, a, 0);
                    const h = 8 + rnd() * 13, w = 5 + rnd() * 4;
                    const y = this.height(x, z);
                    for (let k = 0; k < 6; k++) {
                        const t = k * tau / 6, u = (k + 1) * tau / 6;
                        const A = [x + w * Math.cos(t), y, z + w * Math.sin(t)], B = [x + w * Math.cos(u), y, z + w * Math.sin(u)], C = [x + w * .3 * Math.cos(t), y + h * .72, z + w * .3 * Math.sin(t)], D = [x + w * .3 * Math.cos(u), y + h * .72, z + w * .3 * Math.sin(u)];
                        quad(rock, A, B, D, C);
                        tri(peak, C, D, [x, y + h, z]);
                    }
                }
                break;
            }
            case 'Tokyo Midnight': {
                for (let i = 0; i < 24; i++) {
                    const a = i * tau / 24;
                    const [x, , z] = p(this.radius - 13, a, 0);
                    box(x, z, 3.5, 3.5, 0, 8 + rnd() * 14, dark);
                    box(x, z, 3.7, 3.7, 5, .2, st.accent);
                }
                break;
            }
            case 'British Heritage': {
                for (let i = 0; i < 12; i++) {
                    const a = i * tau / 12;
                    const [x, , z] = p(this.radius - 12, a, 0);
                    box(x, z, 4, 3, 0, 2.3, st.build);
                    tri(dark, [x - 2, 2.3, z - 1.5], [x + 2, 2.3, z - 1.5], [x, 4, z - 1.5]);
                    tri(dark, [x + 2, 2.3, z + 1.5], [x - 2, 2.3, z + 1.5], [x, 4, z + 1.5]);
                    quad(dark, [x - 2, 2.3, z - 1.5], [x, 4, z - 1.5], [x, 4, z + 1.5], [x - 2, 2.3, z + 1.5]);
                    quad(dark, [x, 4, z - 1.5], [x + 2, 2.3, z - 1.5], [x + 2, 2.3, z + 1.5], [x, 4, z + 1.5]);
                }
                break;
            }
            case 'Motorsport GP': {
                for (let i = 0; i < 5; i++) {
                    box(-11 + i * 5, this.radius - 13, 4.8, 6, 0, .5 + i * .3, st.build);
                    box(-11 + i * 5, this.radius - 13, 4.8, .35, .5 + i * .3, .3, st.accent);
                }
                break;
            }
            case 'STRATA Industrial': {
                for (let i = 0; i < 5; i++) {
                    box(-16 + i * 8, 0, 7, 17, 0, 6, st.build);
                    box(-16 + i * 8, 0, 7.2, 17.2, 6, .25, st.accent);
                    box(-16 + i * 8, 8.55, 4, .14, 0, 3, dark);
                }
                break;
            }
            case 'Proving Grounds': {
                for (let i = 0; i < 9; i++) {
                    const x = -12 + i * 3;
                    box(x, 5, .55, .55, 0, .65, st.accent);
                }
                break;
            }
        }
        // Visible checkpoint infrastructure; signal state is drawn separately by renderer.
        const [sx, , sz] = p(this.radius + 4.7, this.signalAngle, 0);
        box(sx, sz, .18, .18, 0, 3.4, dark);
        box(sx, sz, .55, .48, 3.4, .9, dark);
        for (let i = 0; i < 6; i++) {
            const a = this.signalAngle - .11;
            band(white, this.radius - 3.65 + i * 1.2, this.radius - 3.15 + i * 1.2, .009, a, a + .012);
        }
        const batches=Array.from(groups.values(), b => ({ color: b.color, vertices: Float32Array.from(b.data) }));
        this.document=capture.finish(groups,batches,this.limit,b=>{const near=Math.hypot(Math.max(0,b.min[0],-b.max[0]),Math.max(0,b.min[2],-b.max[2])),far=Math.hypot(Math.max(Math.abs(b.min[0]),Math.abs(b.max[0])),Math.max(Math.abs(b.min[2]),Math.abs(b.max[2])));return near<this.radius+6&&far>this.radius-6;});return batches;
    }
}
exports.ProceduralWorld = ProceduralWorld;
// #endregion


}],
"packages/domains/world/ReliefField.js":[{},function(require,module,exports){

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReliefField = void 0;
// #region Piecewise-planar terrain, shared by the mesh compiler and vehicle solver
// Bands are continuous at their boundaries; slope is constant inside each band.
// Only generation uses polygon clipping. Runtime queries are scalar and allocation-free.
class ReliefField {
    constructor(percent, seed) {
        this.percent = percent;
        this.step = 8;
        this.min = -64;
        this.max = 64;
        const g = percent * .01, phase = (seed % 360) * Math.PI / 180;
        this.slopeZ = g * .3 * Math.sin(phase);
        this.heights = Float64Array.from({ length: 17 }, (_, i) => g * .7 * 20 * Math.sin((i * 8 - 64) / 20 + phase));
        this.slopes = Float64Array.from({ length: 16 }, (_, i) => (this.heights[i + 1] - this.heights[i]) / this.step);
    }
    index(x) { return Math.max(0, Math.min(15, Math.floor((x - this.min) / this.step))); }
    slopeAtX(x) { return this.slopes[this.index(x)]; }
    height(x, z) { const i = this.index(x); return this.heights[i] + (x - this.min - i * this.step) * this.slopes[i] + z * this.slopeZ; }
    bounds(x, z, w, d) {
        const left = x - w / 2, right = x + w / 2, front = z - d / 2, back = z + d / 2;
        let low = Infinity, high = -Infinity;
        const sample = (p) => { const a = this.height(p, front), b = this.height(p, back); low = Math.min(low, a, b); high = Math.max(high, a, b); };
        sample(left);
        sample(right);
        for (let k = this.min + this.step; k < right; k += this.step)
            if (k > left)
                sample(k);
        return [low, high];
    }
    // Sutherland–Hodgman clipping to each plane band. Keep original winding and offsets.
    appendTriangle(out, a, b, c) {
        const clip = (poly, edge, sign) => { const next = []; poly.forEach((p, i) => { const q = poly[(i + 1) % poly.length], inside = (p[0] - edge) * sign >= 0, other = (q[0] - edge) * sign >= 0; if (inside)
            next.push(p); if (inside !== other) {
            const t = (edge - p[0]) / (q[0] - p[0]);
            next.push([edge, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t]);
        } }); return next; };
        const start = this.index(Math.min(a[0], b[0], c[0])), end = this.index(Math.max(a[0], b[0], c[0]));
        const emit = (p) => out.push(p[0], p[1] + this.height(p[0], p[2]), p[2]);
        for (let band = start; band <= end; band++) {
            const lo = this.min + band * this.step, hi = lo + this.step;
            let poly = [a, b, c];
            if (band > start)
                poly = clip(poly, lo, 1);
            if (band < end)
                poly = clip(poly, hi, -1);
            for (let k = 1; k + 1 < poly.length; k++) {
                const p = poly[0], q = poly[k], r = poly[k + 1];
                const ux = q[0] - p[0], uy = q[1] - p[1], uz = q[2] - p[2], vx = r[0] - p[0], vy = r[1] - p[1], vz = r[2] - p[2];
                if (Math.hypot(uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx) < 1e-10)
                    continue;
                emit(p);
                emit(q);
                emit(r);
            }
        }
    }
}
exports.ReliefField = ReliefField;
// #endregion


}],
"packages/domains/world/RoadDocument.js":[{},function(require,module,exports){

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoadDocument = exports.RoadCapture = exports.validProfile = exports.edgeId = exports.DEFAULT_PROFILE = exports.MAX_RAMP_SLOPE = exports.deckRise = exports.MAX_DECK_RISE = exports.DECK_END = exports.DECK_START = void 0;
exports.deckInfluence = deckInfluence;
exports.deckDerivative = deckDerivative;
exports.influence = influence;
exports.lateral = lateral;
const STEP = .5, START = 10, MIDDLE = 22, END = 34, OUTER = 6, HISTORY = 32;
// #region Accessible raised deck profile; junction approaches stay at ground level.
exports.DECK_START = 8, exports.DECK_END = 36, exports.MAX_DECK_RISE = .75;
const deckRise = (p) => p.rise ?? 0;
exports.deckRise = deckRise;
const deckCubic = (s) => { const t = Math.max(0, 1 - Math.abs(s - MIDDLE) / (MIDDLE - exports.DECK_START)); return t * t * (3 - 2 * t); };
function deckInfluence(s) { const a = Math.floor(s / STEP) * STEP, t = (s - a) / STEP; return deckCubic(a) + (deckCubic(a + STEP) - deckCubic(a)) * t; }
function deckDerivative(s) { const a = Math.floor(s / STEP) * STEP; return (deckCubic(a + STEP) - deckCubic(a)) / STEP; }
exports.MAX_RAMP_SLOPE = 1.5 / (MIDDLE - exports.DECK_START);
// #endregion
exports.DEFAULT_PROFILE = Object.freeze({ bow: 0, halfWidth: 4 });
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const edgeId = (a, b) => `${Math.min(a, b)}-${Math.max(a, b)}`;
exports.edgeId = edgeId;
const validProfile = (p) => Number.isFinite(p.bow) && Math.abs(p.bow) <= 1 && Number.isFinite(p.halfWidth) && p.halfWidth >= 3.5 && p.halfWidth <= 4.5 && Number.isFinite((0, exports.deckRise)(p)) && (0, exports.deckRise)(p) >= 0 && (0, exports.deckRise)(p) <= exports.MAX_DECK_RISE;
exports.validProfile = validProfile;
const same = (a, b) => a.bow === b.bow && a.halfWidth === b.halfWidth && (0, exports.deckRise)(a) === (0, exports.deckRise)(b);
const immutable = (p) => Object.freeze({ bow: p.bow, halfWidth: p.halfWidth, ...((0, exports.deckRise)(p) > 0 ? { rise: (0, exports.deckRise)(p) } : {}) });
// Two cubic Hermite spans, zero endpoint and midpoint derivatives. Sampling is shared
// by the strip compiler and all runtime consumers, so the rendered polyline is authoritative.
function cubic(s) { const t = clamp(1 - Math.abs(s - MIDDLE) / (MIDDLE - START), 0, 1); return t * t * (3 - 2 * t); }
function influence(s) { const a = Math.floor(s / STEP) * STEP, t = (s - a) / STEP; return cubic(a) + (cubic(a + STEP) - cubic(a)) * t; }
function lateral(s, cross, p) { const f = influence(s), center = p.bow * f, w = 4 + (p.halfWidth - 4) * f; if (Math.abs(cross) <= 4)
    return center + cross * w / 4; return cross > 0 ? center + w + (cross - 4) * (OUTER - center - w) / 2 : center - w + (cross + 4) * (OUTER + center - w) / 2; }
const vertical = (e) => e.a.x === e.b.x;
const station = (e, x, z) => vertical(e) ? z - e.a.z : x - e.a.x;
const cross = (e, x, z) => vertical(e) ? x - e.a.x : z - e.a.z;
function point(e, s, c, p, y = 0) { const l = lateral(s, c, p), h = y + ((0, exports.deckRise)(p) > 0 ? (0, exports.deckRise)(p) * deckInfluence(s) : 0); return vertical(e) ? [e.a.x + l, h, e.a.z + s] : [e.a.x + s, h, e.a.z + l]; }
// #endregion
// #region Capture original strips before entity extraction; no change to baseline generation
class RoadCapture {
    corridors = [];
    current;
    begin(groups, a, b) { this.current = { a, b, strips: [], starts: new Map(Array.from(groups, ([k, g]) => [k, g.data.length])) }; }
    strip(color, left, right, start, end, offset) { this.current?.strips.push({ color, left, right, start, end, offset }); }
    end(groups) { const c = this.current; if (!c)
        throw Error('Road capture not begun'); const spans = []; groups.forEach((g, key) => { const start = c.starts.get(key) ?? 0; if (g.data.length > start)
        spans.push({ key, start, end: g.data.length }); }); this.corridors.push({ id: (0, exports.edgeId)(c.a.id, c.b.id), a: c.a, b: c.b, strips: c.strips, spans }); this.current = undefined; }
    build(base, project, deckAllowed) { return new RoadDocument(base, this.corridors, project, deckAllowed); }
}
exports.RoadCapture = RoadCapture;
// #endregion
// #region Transactional source preservation and localized mesh compilation
class RoadDocument {
    project;
    deckAllowed;
    staticBase;
    ids;
    corridors = new Map();
    original = new Map();
    compiled = new Map();
    profiles = new Map();
    raised = [];
    past = [];
    future = [];
    revision = 0;
    constructor(base, corridors, project, deckAllowed = () => false) {
        this.project = project;
        this.deckAllowed = deckAllowed;
        const byKey = new Map(base.map(b => [b.color.join(','), b]));
        const ranges = new Map();
        corridors.forEach(e => { this.corridors.set(e.id, e); const parts = e.spans.map(s => { const b = byKey.get(s.key); if (!b || s.start < 0 || s.end > b.vertices.length || s.start % 9 || s.end % 9)
            throw Error('Invalid captured road span ' + e.id); const all = ranges.get(s.key) ?? []; all.push(s); ranges.set(s.key, all); return { ...b, vertices: b.vertices.slice(s.start, s.end) }; }); this.original.set(e.id, parts); this.compiled.set(e.id, parts); });
        this.ids = Object.freeze(Array.from(this.corridors.keys()));
        this.staticBase = base.map(b => { const spans = ranges.get(b.color.join(',')); if (!spans?.length)
            return b; const sorted = spans.slice().sort((a, b) => a.start - b.start); const out = new Float32Array(b.vertices.length - sorted.reduce((n, s) => n + s.end - s.start, 0)); let from = 0, to = 0; sorted.forEach(s => { if (s.start < from)
            throw Error('Overlapping road spans'); const v = b.vertices.subarray(from, s.start); out.set(v, to); to += v.length; from = s.end; }); out.set(b.vertices.subarray(from), to); return { ...b, vertices: out }; }).filter(b => b.vertices.length);
    }
    // #region Surface queries and bounded deck eligibility
    canProfile(id, p) { return this.has(id) && (0, exports.validProfile)(p) && ((0, exports.deckRise)(p) === 0 || this.deckAllowed(id, (0, exports.deckRise)(p))); }
    refreshRaised() { this.raised = Array.from(this.profiles, ([id, p]) => ({ edge: this.corridors.get(id), rise: (0, exports.deckRise)(p) })).filter(p => p.rise > 0); }
    // Stable identity snapshot replaced only by a committed/rolled-back profile mutation.
    surfaceRecords() { return this.raised; }
    deckAt(x, z) { for (const r of this.raised) {
        const s = station(r.edge, x, z);
        if (s > exports.DECK_START && s < exports.DECK_END && Math.abs(cross(r.edge, x, z)) <= OUTER)
            return r;
    } return undefined; }
    deckOffset(x, z) { const r = this.deckAt(x, z); return r ? r.rise * deckInfluence(station(r.edge, x, z)) : 0; }
    deckSlope(x, z, axis) { const r = this.deckAt(x, z); return r && (vertical(r.edge) ? axis === 'Z' : axis === 'X') ? r.rise * deckDerivative(station(r.edge, x, z)) : 0; }
    proposedOffset(id, x, z, p) { const e = this.corridors.get(id); return e && Math.abs(cross(e, x, z)) <= OUTER ? (0, exports.deckRise)(p) * deckInfluence(station(e, x, z)) : 0; }
    nearDeck(id, x, z, padding = 0) { const e = this.corridors.get(id); return !!e && station(e, x, z) >= exports.DECK_START - padding && station(e, x, z) <= exports.DECK_END + padding && Math.abs(cross(e, x, z)) <= OUTER + padding; }
    // #endregion
    clearHistory() { this.past.length = 0; this.future.length = 0; }
    get editedCount() { return this.profiles.size; }
    get canUndo() { return this.past.length > 0; }
    get canRedo() { return this.future.length > 0; }
    profile(id) { return this.profiles.get(id) ?? exports.DEFAULT_PROFILE; }
    has(id) { return this.corridors.has(id); }
    batches() { return Array.from(this.compiled.values()).flat(); }
    edgeBatches(id) { return this.compiled.get(id); }
    // Conservative bounds: all geometry stays inside the original 12m corridor.
    centerline(id, p = this.profile(id)) { const e = this.corridors.get(id); if (!e)
        return []; return Array.from({ length: 89 }, (_, i) => { const v = point(e, i * STEP, 0, p); return { x: v[0], z: v[2] }; }); }
    midpoint(id, p = this.profile(id)) { const e = this.corridors.get(id); return e ? point(e, MIDDLE, 0, p) : null; }
    lateralAt(id, x, z) { const e = this.corridors.get(id); return e ? cross(e, x, z) : 0; }
    pick(x, z) { let id, best = Infinity; this.corridors.forEach(e => { const s = station(e, x, z); if (s < START || s > END)
        return; const c = Math.abs(cross(e, x, z) - this.profile(e.id).bow * influence(s)); if (c <= 6 && c < best) {
        best = c;
        id = e.id;
    } }); return id; }
    regions(id, regionAt) { const e = this.corridors.get(id); if (!e)
        return []; const out = new Set(); for (let s = exports.DECK_START; s <= exports.DECK_END; s += STEP)
        for (const c of [-6, 0, 6]) {
            const v = point(e, s, c, exports.DEFAULT_PROFILE);
            out.add(regionAt(v[0], v[2]));
        } return [...out]; }
    // Graph consumers warp only the middle of each corridor. All junction connectors remain unchanged.
    warp(p) { for (const [id, profile] of this.profiles) {
        const e = this.corridors.get(id);
        const s = station(e, p.x, p.z), c = cross(e, p.x, p.z);
        if (s <= START || s >= END || Math.abs(c) > 4)
            continue;
        const v = point(e, s, c, profile);
        p.x = v[0];
        p.z = v[2];
        return;
    } }
    clearance(id, x, z) { const e = this.corridors.get(id); if (!e)
        return -Infinity; const p = this.profile(id), s = station(e, x, z), c = cross(e, x, z), f = influence(s); return Math.min(s + 4, 48 - s, 4 + (p.halfWidth - 4) * f - Math.abs(c - p.bow * f)) / 1.2; }
    length(id) { const points = this.centerline(id); let n = 0; for (let i = 1; i < points.length; i++)
        n += Math.hypot(points[i].x - points[i - 1].x, points[i].z - points[i - 1].z); return n; }
    compile(id, p) {
        if (same(p, exports.DEFAULT_PROFILE))
            return this.original.get(id);
        const e = this.corridors.get(id), out = new Map();
        this.original.get(id).forEach(b => out.set(b.color.join(','), { source: b, data: [] }));
        // Each descriptor uses the same globally aligned station lattice, including markings.
        // Reuse the existing relief plane clipper; only changed edge triangles are compiled.
        for (const strip of e.strips) {
            const target = out.get(strip.color.join(',')).data;
            let a = strip.start;
            while (a < strip.end - 1e-8) {
                const b = Math.min(strip.end, (Math.floor(a / STEP + 1e-8) + 1) * STEP);
                const q0 = point(e, a, strip.left, p, strip.offset), q1 = point(e, a, strip.right, p, strip.offset), q2 = point(e, b, strip.right, p, strip.offset), q3 = point(e, b, strip.left, p, strip.offset);
                if (vertical(e)) {
                    this.project(target, q0, q1, q2);
                    this.project(target, q0, q2, q3);
                }
                else {
                    this.project(target, q0, q3, q2);
                    this.project(target, q0, q2, q1);
                }
                a = b;
            }
        }
        const parts = Array.from(out.values(), x => ({ ...x.source, vertices: Float32Array.from(x.data) }));
        // Retaining faces close the raised corridor down to the preserved ground. No accessible underpass.
        if ((0, exports.deckRise)(p) > 0) {
            const wall = [];
            for (const side of [-OUTER, OUTER])
                for (let a = exports.DECK_START; a < exports.DECK_END; a += STEP) {
                    const b = a + STEP, lo0 = point(e, a, side, exports.DEFAULT_PROFILE, -.015), lo1 = point(e, b, side, exports.DEFAULT_PROFILE, -.015), hi0 = point(e, a, side, p, .08), hi1 = point(e, b, side, p, .08);
                    const outward = vertical(e) ? side > 0 : side < 0;
                    if (outward) {
                        this.project(wall, lo0, hi0, hi1);
                        this.project(wall, lo0, hi1, lo1);
                    }
                    else {
                        this.project(wall, lo0, hi1, hi0);
                        this.project(wall, lo0, lo1, hi1);
                    }
                }
            parts.push({ surface: 'Concrete', color: [.38, .40, .40], vertices: Float32Array.from(wall) });
        }
        return parts;
    }
    // Expose the exact next transition for host preflight; no mutation or compilation.
    transition(kind, id, p) { const d = kind === 'undo' ? this.past.at(-1) : kind === 'redo' ? this.future.at(-1) : p ? { id, before: this.profile(id), after: p } : undefined; return d ? { id: d.id, before: this.profile(d.id), after: kind === 'undo' ? d.before : d.after } : null; }
    transact(d, forward, publish) { const next = forward ? d.after : d.before, previous = this.profile(d.id), old = this.compiled.get(d.id); const geometry = this.compile(d.id, next); const write = (p, b) => { same(p, exports.DEFAULT_PROFILE) ? this.profiles.delete(d.id) : this.profiles.set(d.id, p); this.compiled.set(d.id, b); this.refreshRaised(); }; write(next, geometry); try {
        publish();
    }
    catch (e) {
        write(previous, old);
        try {
            publish();
        }
        catch { }
        throw e;
    } this.revision++; return true; }
    commit(id, p, revision, allowed, publish) { if (revision !== this.revision || !this.canProfile(id, p) || same(this.profile(id), p) || !allowed(id))
        return false; const d = { id, before: this.profile(id), after: immutable(p) }; this.transact(d, true, publish); this.past.push(d); if (this.past.length > HISTORY)
        this.past.shift(); this.future.length = 0; return true; }
    undo(allowed, publish) { const d = this.past.at(-1); if (!d || !allowed(d.id) || !this.canProfile(d.id, d.before))
        return false; this.transact(d, false, publish); this.past.pop(); this.future.push(d); return true; }
    redo(allowed, publish) { const d = this.future.at(-1); if (!d || !allowed(d.id) || !this.canProfile(d.id, d.after))
        return false; this.transact(d, true, publish); this.future.pop(); this.past.push(d); return true; }
    retain(previous) { if (this.ids.join('|') !== previous.ids.join('|'))
        throw Error('Incompatible road graph'); previous.profiles.forEach((p, id) => { if (!this.canProfile(id, p))
        throw Error("Incompatible raised deck " + id); this.profiles.set(id, p); this.compiled.set(id, this.compile(id, p)); }); this.refreshRaised(); this.revision = previous.revision + 1; }
}
exports.RoadDocument = RoadDocument;
// #endregion

}],
"packages/domains/world/RoadEnvelope.js":[{"./RoadDocument":"packages/domains/world/RoadDocument.js"},function(require,module,exports){

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoadEnvelope = exports.JUNCTION_HALF = exports.ROAD_HALF = void 0;
exports.networkEnvelope = networkEnvelope;
// #region Pavement clearance from the same road dimensions used by the mesh compiler
exports.ROAD_HALF = 4, exports.JUNCTION_HALF = 6.5;const RoadSpline_1=require("./RoadDocument");
class RoadEnvelope {
    key(x, z) { return x * 65536 + z; }
    constructor(rectangles) {
        this.rectangles = rectangles;
        this.bins = new Map();
        for (const r of rectangles) {
            const a = Math.floor((r.x0 - 5) / 16), b = Math.floor((r.x1 + 5) / 16), c = Math.floor((r.z0 - 5) / 16), d = Math.floor((r.z1 + 5) / 16);
            for (let x = a; x <= b; x++)
                for (let z = c; z <= d; z++) {
                    const key = this.key(x, z);
                    const bin = this.bins.get(key);
                    if (bin)
                        bin.push(r);
                    else
                        this.bins.set(key, [r]);
                }
        }
    }
    candidates(x, z) { var _a; return (_a = this.bins.get(this.key(Math.floor(x / 16), Math.floor(z / 16)))) !== null && _a !== void 0 ? _a : this.rectangles; }
    evaluate(x, z, rects) { let best = -Infinity; for (const r of rects) {
        const o=r.original??r;const d=r.roadEdit?r.roadEdit.clearance(r.id,x,z):Math.min(x-o.x0,o.x1-x,z-o.z0,o.z1-z);
        if (d > best)
            best = d;
    } return best; }
    clearance(x, z) { return this.evaluate(x, z, this.candidates(x, z)); }
    // Signed conservative pavement-union clearance, measured from the sampled chassis perimeter.
    footprint(x, z, heading, margin = 0) { const c = Math.cos(heading), s = Math.sin(heading), w = 1.02 + margin, l = 2.19 + margin, rects = this.candidates(x, z); let min = Infinity; for (let i = 0; i <= 14; i++) {
        const v = -l + 2 * l * i / 14;
        min = Math.min(min, this.evaluate(x - c * w + s * v, z + s * w + c * v, rects), this.evaluate(x + c * w + s * v, z - s * w + c * v, rects));
    } for (let i = 0; i <= 6; i++) {
        const u = -w + 2 * w * i / 6;
        min = Math.min(min, this.evaluate(x + c * u - s * l, z - s * u - c * l, rects), this.evaluate(x + c * u + s * l, z - s * u + c * l, rects));
    } return min; }
    /** Conservative sweep: sampled perimeter plus spatial/temporal Lipschitz allowance.
     * The max-of-rectangle signed distance is 1-Lipschitz. Between samples no point
     * can travel more than translation + chassis radius times heading change.
     * The perimeter spacing is <= 0.313 m; cover it with a 0.16 m allowance.
     * This deliberately rejects near-boundary moves rather than simulating curb impact.
     */
    blocked(x0, z0, x1, z1, heading, previousHeading = heading) {
        const rotation = Math.atan2(Math.sin(heading - previousHeading), Math.cos(heading - previousHeading));
        const travel = Math.hypot(x1 - x0, z1 - z0) + Math.hypot(1.02, 2.19) * Math.abs(rotation);
        const samples = Math.max(1, Math.ceil(travel / .20));
        const margin = .16 + travel / (2 * samples);
        for (let i = 0; i <= samples; i++) {
            const t = i / samples;
            if (this.footprint(x0 + (x1 - x0) * t, z0 + (z1 - z0) * t, previousHeading + rotation * t) < margin)
                return true;
        }
        return false;
    }
}
exports.RoadEnvelope = RoadEnvelope;
RoadEnvelope.cell = 16;
RoadEnvelope.reach = 5;
function networkEnvelope(nodes, edges, roadEdit) { const r = nodes.map(n => ({ x0: n.x - exports.JUNCTION_HALF, x1: n.x + exports.JUNCTION_HALF, z0: n.z - exports.JUNCTION_HALF, z1: n.z + exports.JUNCTION_HALF })); for (const e of edges) {
    if (e.from > e.to)
        continue;
    const a = nodes[e.from], b = nodes[e.to];
    const original={x0:Math.min(a.x,b.x)-4,x1:Math.max(a.x,b.x)+4,z0:Math.min(a.z,b.z)-4,z1:Math.max(a.z,b.z)+4},id=RoadSpline_1.edgeId(e.from,e.to);r.push(roadEdit&&roadEdit.profile(id)!==RoadSpline_1.DEFAULT_PROFILE?{x0:original.x0-1,x1:original.x1+1,z0:original.z0-1,z1:original.z1+1,original,roadEdit,id}:original);
} return new RoadEnvelope(r); }
// #endregion


}],
"packages/domains/world/RoadNetwork.js":[{"./GenerationCoordinator":"packages/domains/world/GenerationCoordinator.js","./RoadEnvelope":"packages/domains/world/RoadEnvelope.js","./IntersectionSignals":"packages/domains/world/IntersectionSignals.js","./ReliefField":"packages/domains/world/ReliefField.js","./GradeField":"packages/domains/world/GradeField.js","./SpatialObstacles":"packages/domains/world/SpatialObstacles.js","./ProceduralWorld":"packages/domains/world/ProceduralWorld.js","./RoadDocument":"packages/domains/world/RoadDocument.js","./InfrastructureDocument":"packages/domains/world/InfrastructureDocument.js","./SurfaceRegistry":"packages/domains/world/SurfaceRegistry.js","./TerrainDocument":"packages/domains/world/TerrainDocument.js","./WorldDocument":"packages/domains/world/WorldDocument.js"},function(require,module,exports){

"use strict";
const regionalVariantRandom=require("./GenerationCoordinator").variantRandom;
Object.defineProperty(exports, "__esModule", { value: true });
exports.NetworkWorld = exports.LanePath = exports.RoadGraph = void 0;
const RoadEnvelope_1 = require("./RoadEnvelope");
const IntersectionSignals_1 = require("./IntersectionSignals");
const ReliefField_1 = require("./ReliefField");
const GradeField_1 = require("./GradeField");
const SpatialObstacles_1 = require("./SpatialObstacles");
const ProceduralWorld_1 = require("./ProceduralWorld");
const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
class RoadGraph {
    constructor(spacing = 44) {
        this.spacing = spacing;
        this.nodes = Array.from({ length: 9 }, (_, id) => ({ id, x: (id % 3 - 1) * spacing, z: (Math.floor(id / 3) - 1) * spacing }));
        this.adjacency = this.nodes.map(n => [n.id + 3, n.id + 1, n.id - 3, n.id - 1].filter(id => this.nodes[id] && distance(n, this.nodes[id]) === spacing).map(to => ({ from: n.id, to, length: spacing, speed: 8 })));
        this.edges = this.adjacency.flat();
    }
    route(from, to, avoid = -1) { if (!this.nodes[from] || !this.nodes[to])
        throw Error('Invalid junction'); const open = new Set([from]), came = new Map(), g = new Map([[from, 0]]); while (open.size) {
        const cur = Array.from(open).sort((a, b) => (g.get(a) + distance(this.nodes[a], this.nodes[to])) - (g.get(b) + distance(this.nodes[b], this.nodes[to])) || a - b)[0];
        if (cur === to) {
            const path = [cur];
            while (came.has(path[0]))
                path.unshift(came.get(path[0]));
            return path;
        }
        open.delete(cur);
        this.adjacency[cur].filter(e => e.to !== avoid).forEach(e => { var _a; const cost = g.get(cur) + e.length; if (cost < ((_a = g.get(e.to)) !== null && _a !== void 0 ? _a : Infinity)) {
            came.set(e.to, cur);
            g.set(e.to, cost);
            open.add(e.to);
        } });
    } throw Error('No connected route'); }
}
exports.RoadGraph = RoadGraph;
// Lane offset in the right-hand direction, smooth corner connectors sampled once.
class LanePath {
    constructor(graph, ids, closed = false, precision = false) {
        if (ids.length < 2)
            throw Error('Route needs two junctions');
        this.closed = closed;
        const n = ids.map(id => graph.nodes[id]);
        const pts = [];
        const add = (x, z) => { var _a; const prev = pts[pts.length - 1]; const d = prev ? Math.hypot(x - prev.x, z - prev.z) : 0; if (prev && d < 1e-7)
            return; pts.push({ x, z, s: ((_a = prev === null || prev === void 0 ? void 0 : prev.s) !== null && _a !== void 0 ? _a : 0) + d, heading: 0 }); };
        const unit = (a, b) => { const d = distance(a, b); return { x: (b.x - a.x) / d, z: (b.z - a.z) / d }; };
        const lane = precision ? 1.55 : 2;
        const offset = (p, d, along) => ({ x: p.x + d.x * along + d.z * lane, z: p.z + d.z * along - d.x * lane });
        const line = (a, b) => { const count = Math.max(1, Math.ceil(distance(a, b) / .5)); Array.from({ length: count + 1 }, (_, i) => i / count).forEach(t => add(a.x + (b.x - a.x) * t, a.z + (b.z - a.z) * t)); };
        let last;
        const first = unit(n[0], n[1]);
        last = offset(n[0], first, closed ? 7 : 8);
        add(last.x, last.z);
        const count = closed ? n.length : n.length - 1;
        for (let i = 1; i <= count; i++) {
            const prev = n[(i - 1) % n.length], cur = n[i % n.length], incoming = unit(prev, cur);
            if (!closed && i === n.length - 1) {
                line(last, offset(cur, incoming, -7));
                break;
            }
            const next = n[(i + 1) % n.length], out = unit(cur, next), dot = incoming.x * out.x + incoming.z * out.z;
            if (precision && Math.abs(dot) < .1) {
                const r = 6.2, c = { x: cur.x + incoming.z * lane + out.z * lane, z: cur.z - incoming.x * lane - out.x * lane };
                const a = { x: c.x - incoming.x * r, z: c.z - incoming.z * r }, b = { x: c.x + out.x * r, z: c.z + out.z * r };
                line(last, a);
                for (let j = 1; j <= 32; j++) {
                    const t = j * Math.PI / 64;
                    add(c.x - incoming.x * r * (1 - Math.sin(t)) + out.x * r * (1 - Math.cos(t)), c.z - incoming.z * r * (1 - Math.sin(t)) + out.z * r * (1 - Math.cos(t)));
                }
                last = b;
                continue;
            }
            const a = offset(cur, incoming, -7), b = offset(cur, out, 7);
            line(last, a);
            const c = dot > .5 ? offset(cur, incoming, 0) : { x: cur.x + incoming.z * 2 + out.z * 2, z: cur.z - incoming.x * 2 - out.x * 2 };
            Array.from({ length: 24 }, (_, j) => (j + 1) / 24).forEach(t => { const u = 1 - t; add(u * u * a.x + 2 * u * t * c.x + t * t * b.x, u * u * a.z + 2 * u * t * c.z + t * t * b.z); });
            last = b;
        }
        if(graph.roadEdit?.editedCount){pts.forEach((p,i)=>{graph.roadEdit.warp(p);p.s=i?pts[i-1].s+distance(pts[i-1],p):0;});}
        this.points = pts;
        this.length = pts[pts.length - 1].s;
        pts.forEach((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)]; p.heading = Math.atan2(b.x - a.x, b.z - a.z); });
    }
    sample(s, out) { const v = this.closed ? ((s % this.length) + this.length) % this.length : clamp(s, 0, this.length); let lo = 0, hi = this.points.length - 1; while (hi - lo > 1) {
        const mid = (lo + hi) >>> 1;
        this.points[mid].s <= v ? lo = mid : hi = mid;
    } const a = this.points[lo], b = this.points[hi], t = (v - a.s) / (b.s - a.s); out.x = a.x + (b.x - a.x) * t; out.z = a.z + (b.z - a.z) * t; out.heading = Math.atan2(b.x - a.x, b.z - a.z); return out; }
    // Bounded projection; no temporary vector allocation in the controller.
    project(x, z, near, range = 18) { let best = Infinity, result = near; const p = this.points; const lower = (v) => { let l = 0, h = p.length - 1; while (h - l > 1) {
        const m = (l + h) >>> 1;
        p[m].s < v ? l = m : h = m;
    } return l; }; const scan = (start, end) => { for (let i = lower(start); i < p.length - 1 && p[i].s <= end; i++) {
        const a = p[i], b = p[i + 1], dx = b.x - a.x, dz = b.z - a.z, t = clamp(((x - a.x) * dx + (z - a.z) * dz) / (dx * dx + dz * dz), 0, 1), d = (x - a.x - t * dx) ** 2 + (z - a.z - t * dz) ** 2;
        if (d < best) {
            best = d;
            result = a.s + (b.s - a.s) * t;
        }
    } }; scan(Math.max(0, near - range), Math.min(this.length, near + range)); if (this.closed && near - range < 0)
        scan(Math.max(0, this.length + near - range), this.length); if (this.closed && near + range > this.length)
        scan(0, Math.min(this.length, near + range - this.length)); return result; }
}
exports.LanePath = LanePath;
// #endregion
// #region Original procedural streets and facade geometry, compiled only on generation
const style = {
    'Vice Coast': { ground: [.36, .48, .37], wall: [.83, .72, .64], trim: [.26, .75, .79], roof: [.82, .45, .52], floors: 3, tree: [.19, .43, .25] },
    'Tokyo Midnight': { ground: [.19, .22, .27], wall: [.32, .38, .48], trim: [.82, .26, .62], roof: [.24, .3, .4], floors: 7, tree: [.18, .34, .28] },
    'Alpine GP': { ground: [.35, .48, .32], wall: [.69, .61, .48], trim: [.83, .83, .77], roof: [.35, .23, .17], floors: 2, tree: [.14, .35, .2] },
    'British Heritage': { ground: [.42, .55, .33], wall: [.65, .47, .34], trim: [.83, .78, .65], roof: [.29, .25, .24], floors: 2, tree: [.24, .45, .21] },
    'Desert Horizon': { ground: [.64, .48, .3], wall: [.79, .58, .4], trim: [.91, .78, .58], roof: [.66, .36, .22], floors: 1, tree: [.33, .42, .23] },
    'Motorsport GP': { ground: [.31, .46, .32], wall: [.52, .56, .62], trim: [.92, .22, .21], roof: [.28, .31, .34], floors: 2, tree: [.2, .39, .21] },
    'STRATA Industrial': { ground: [.34, .36, .37], wall: [.49, .53, .58], trim: [.92, .48, .18], roof: [.29, .32, .35], floors: 1, tree: [.22, .35, .24] },
    'Proving Grounds': { ground: [.34, .43, .35], wall: [.56, .58, .61], trim: [.92, .73, .24], roof: [.29, .32, .35], floors: 1, tree: [.2, .37, .24] }
};
class NetworkWorld {
    get preserveHeadingOnBlock() { return !!this.pavement; }
    get slopeX() { return this.grade.slopeX; }
    get slopeZ() { return this.grade.slopeZ; }
    constructor(spec) {
        var _a, _b;
        this.graph = new RoadGraph();
        this.nodes = this.graph.nodes;
        this.limit = 64;
        this.obstacles = [];
        this.foundations = [];
        this.signals = new IntersectionSignals_1.IntersectionSignals();
        this.signalMarkers = this.signals.markers(this.nodes);
        this.spec = (0, ProceduralWorld_1.validateWorld)(spec);
        this.pavement = this.spec.cornering === 'Precision' ? (0, RoadEnvelope_1.networkEnvelope)(this.nodes, this.graph.edges) : undefined;
        this.grade = new GradeField_1.GradeField((_a = this.spec.grade) !== null && _a !== void 0 ? _a : 0, this.spec.seed);
        this.relief = this.spec.terrain === 'Relief' ? new ReliefField_1.ReliefField((_b = this.spec.grade) !== null && _b !== void 0 ? _b : 0, this.spec.seed) : undefined;
        this.waterLevel = this.relief ? this.relief.bounds(54, 0, 0, 128)[0] + .025 : .025;
        this.signalPosition = [-4.8, 3.8 + this.height(-4.8, -4.8), -4.8];
        this.perimeter = new LanePath(this.graph, [0, 3, 6, 7, 8, 5, 2, 1], true, !!this.pavement);
        this.batches = this.compile();
        this.spatial = new SpatialObstacles_1.SpatialObstacles(this.obstacles);
        this.terrainFoundationBounds=this.document.snapshot().map(e=>e.bounds);
    }
    editableRoads(){return this.roadEdit??=this.roadCapture.build(this.document.base,(out,a,b,c)=>{if(this.relief)this.relief.appendTriangle(out,a,b,c);else for(const p of [a,b,c])out.push(p[0],p[1]+this.grade.height(p[0],p[2]),p[2]);},(id,rise)=>this.deckAllowed(id,rise));}
    // #region K5.18B — Ground/deck contract and conservative eligibility
    deckAllowed(id,rise){
        if(rise===0)return true;
        if(this.spec.cornering!=='Precision'||!this.roadEdit?.has(id)||this.infrastructureEdit?.profile(id).kind&&this.infrastructureEdit.profile(id).kind!=='None')return false;
        const {MAX_RAMP_SLOPE,DECK_START,DECK_END}=require('./RoadDocument');
        const line=this.roadEdit.centerline(id,{bow:0,halfWidth:4}),a=line[0],b=line.at(-1),vertical=a.x===b.x;
        // Conservative bound of base gradient plus the ramp's maximum longitudinal grade.
        const gx=this.relief?Math.max(...Array.from(this.relief.slopes,Math.abs)):Math.abs(this.grade.slopeX),gz=Math.abs(this.relief?.slopeZ??this.grade.slopeZ);
        if(Math.hypot(gx+(vertical?0:rise*MAX_RAMP_SLOPE),gz+(vertical?rise*MAX_RAMP_SLOPE:0))>.105)return false;
        const index=this.deckScenery??=new (require('./InfrastructureDocument').SceneryClearanceIndex)(this.roadEdit.staticBase);
        // Conservative occupied-volume test against immutable scenery plus authored buildings.
        // Check only the raised interval, with a small margin for retaining faces and curb tops.
        const x0=vertical?a.x-6:a.x+DECK_START,x1=vertical?a.x+6:a.x+DECK_END,z0=vertical?a.z+DECK_START:a.z-6,z1=vertical?a.z+DECK_END:a.z+6;
        const bounds=this.relief?this.relief.bounds((x0+x1)/2,(z0+z1)/2,x1-x0,z1-z0):[Math.min(this.baseHeight(x0,z0),this.baseHeight(x0,z1),this.baseHeight(x1,z0),this.baseHeight(x1,z1)),Math.max(this.baseHeight(x0,z0),this.baseHeight(x0,z1),this.baseHeight(x1,z0),this.baseHeight(x1,z1))];
        const volume={min:[x0,bounds[0]-.02,z0],max:[x1,bounds[1]+rise+.09,z1]};
        return !index.blocked(volume)&&!this.document.snapshot().some(e=>e.bounds.min.every((v,i)=>v<volume.max[i]-1e-5&&e.bounds.max[i]>volume.min[i]+1e-5));
    }
    surfaceHeight(x,z,surface='Accessible'){return surface==='Ground'?this.groundHeight(x,z):surface==='Deck'?(this.roadEdit?.deckAt(x,z)?this.height(x,z):null):surface==='Accessible'?this.height(x,z):null;}
// #endregion
// #region K5.18C — Authoritative surface registry adapter
    surfaceRegistry(){
        const records=this.roadEdit?.surfaceRecords()??null;
        if(this.surfaceRegistryCache?.records===records)return this.surfaceRegistryCache.registry;
        const {SurfaceRegistry}=require('./SurfaceRegistry'),{DECK_START,DECK_END,deckInfluence,deckDerivative}=require('./RoadDocument');
        const ground=(x,z)=>this.groundHeight(x,z),gx=(x,z)=>this.groundSlopeX(x,z),gz=(x,z)=>this.groundSlopeZ(x,z);
        const surfaces=[{id:'ground',kind:'Ground',bounds:{minX:-64,maxX:this.relief&&this.spec.theme==='Vice Coast'?54:64,minZ:-64,maxZ:64},height:ground,slopeX:gx,slopeZ:gz,thickness:0,accessible:(x,z)=>!this.roadEdit?.deckAt(x,z)}],connections=[];
        for(const {edge:e,rise} of records??[]){
            const vertical=e.a.x===e.b.x,station=(x,z)=>vertical?z-e.a.z:x-e.a.x,id='deck:'+e.id;
            const rect=(a,b)=>vertical?{minX:e.a.x-6,maxX:e.a.x+6,minZ:e.a.z+a,maxZ:e.a.z+b}:{minX:e.a.x+a,maxX:e.a.x+b,minZ:e.a.z-6,maxZ:e.a.z+6};
            surfaces.push({id,kind:'RoadDeck',bounds:rect(DECK_START,DECK_END),contains:(x,z)=>station(x,z)>DECK_START&&station(x,z)<DECK_END,height:(x,z)=>ground(x,z)+rise*deckInfluence(station(x,z)),slopeX:(x,z)=>gx(x,z)+(vertical?0:rise*deckDerivative(station(x,z))),slopeZ:(x,z)=>gz(x,z)+(vertical?rise*deckDerivative(station(x,z)):0),thickness:0});
            for(const gate of [rect(DECK_START-2,DECK_START+2),rect(DECK_END-2,DECK_END+2)]){connections.push({from:'ground',to:id,gate,maxStep:.25},{from:id,to:'ground',gate,maxStep:.25});}
        }
        const registry=new SurfaceRegistry(surfaces,connections);this.surfaceRegistryCache={records,registry};return registry;
    }
    // A current-world anchor resolves against the same geometry as driving; ground under a filled deck is not accessible.
    resolveSurfaceAnchor(anchor,height){return this.surfaceRegistry().anchor(anchor,height);}
    // P13 staging boundary. Support/vertical clearance only; the future placement service must still validate full occupancy.
    stageSurfaceAnchor(anchor,height){const support=this.resolveSurfaceAnchor(anchor,height);if(!support)return null;return Object.freeze({world:this,registry:this.surfaceRegistry(),document:this.document,documentRevision:this.document.revision,roadRevision:this.roadEdit?.revision??0,terrainRevision:this.terrainEdit?.revision??0,infrastructureRevision:this.infrastructureEdit?.revision??0,anchor:Object.freeze({...anchor}),height,support});}
    validateSurfaceAnchor(ticket){return ticket?.world===this&&ticket.registry===this.surfaceRegistry()&&ticket.document===this.document&&ticket.documentRevision===this.document.revision&&ticket.roadRevision===(this.roadEdit?.revision??0)&&ticket.terrainRevision===(this.terrainEdit?.revision??0)&&ticket.infrastructureRevision===(this.infrastructureEdit?.revision??0)?this.resolveSurfaceAnchor(ticket.anchor,ticket.height):null;}
    hasLayeredSurfaces(){return (this.roadEdit?.surfaceRecords().length??0)>0;}
    wheelSurface(x,z,reference,previous,out){const registry=this.surfaceRegistry();return registry.resolve(x,z,reference,previous,out);}
// #endregion
    retainRoadsFrom(previous){this.editableRoads().retain(previous.roadEdit);this.rebuildRoadGraph();}
    editableInfrastructure(){return this.infrastructureEdit??=new (require('./InfrastructureDocument').InfrastructureDocument)(this.editableRoads(),(x,z)=>this.baseHeight(x,z));}
    retainInfrastructureFrom(previous){this.editableInfrastructure().retain(previous.infrastructureEdit);const items=this.document.obstacles().concat(this.infrastructureEdit.obstacles());this.obstacles=items;this.spatial=new SpatialObstacles_1.SpatialObstacles(items);}

    rebuildRoadGraph(){const d=this.roadEdit,graph=new RoadGraph();graph.roadEdit=d;const id=require('./RoadDocument').edgeId;graph.edges.forEach(e=>{e.length=d.length(id(e.from,e.to));});this.graph=graph;this.nodes=graph.nodes;this.pavement=this.spec.cornering==='Precision'?(0,RoadEnvelope_1.networkEnvelope)(graph.nodes,graph.edges,d):undefined;this.perimeter=new LanePath(graph,[0,3,6,7,8,5,2,1],true,!!this.pavement);}
    roadCenterline(e){return this.roadEdit?.editedCount?this.roadEdit.centerline(require('./RoadDocument').edgeId(e.from,e.to)):[this.nodes[e.from],this.nodes[e.to]];}
    baseHeight(x,z){return this.relief?.height(x,z)??this.grade.height(x,z);}
    editableTerrain(){return this.terrainEdit??=new (require('./TerrainDocument').TerrainDocument)(-64,this.relief&&this.spec.theme==='Vice Coast'?54:64,-64,64,(x,z)=>this.baseHeight(x,z),this.document.base,this.terrainGroundLength,this.terrainFoundationBounds);}
    retainTerrainFrom(previous){this.editableTerrain().retain(previous.terrainEdit);}
    groundHeight(x,z){const f=this.terrainEdit;return f?.revision>0&&f.contains(x,z)?f.sample(x,z):this.baseHeight(x,z);}
    height(x,z){return this.groundHeight(x,z)+(this.roadEdit?.deckOffset(x,z)??0);}
    groundSlopeX(x, z) { const f=this.terrainEdit;if(f?.revision>0&&f.contains(x,z))return f.slope(x,z,'X');var _a, _b; return (_b = (_a = this.relief) === null || _a === void 0 ? void 0 : _a.slopeAtX(x)) !== null && _b !== void 0 ? _b : this.grade.slopeX; }
    slopeAtX(x,z){return this.groundSlopeX(x,z)+(this.roadEdit?.deckSlope(x,z,'X')??0);}
    groundSlopeZ(x, z) { const f=this.terrainEdit;if(f?.revision>0&&f.contains(x,z))return f.slope(x,z,'Z');var _a, _b; return (_b = (_a = this.relief) === null || _a === void 0 ? void 0 : _a.slopeZ) !== null && _b !== void 0 ? _b : this.grade.slopeZ; }
    slopeAtZ(x,z){return this.groundSlopeZ(x,z)+(this.roadEdit?.deckSlope(x,z,'Z')??0);}
    blocked(x0, z0, x1, z1, heading, previousHeading = heading) { var _a, _b; return (this.relief !== undefined && this.spec.theme === 'Vice Coast' && x1 > 52) || this.spatial.blocked(x0, z0, x1, z1, heading) || ((_b = (_a = this.pavement) === null || _a === void 0 ? void 0 : _a.blocked(x0, z0, x1, z1, heading, previousHeading)) !== null && _b !== void 0 ? _b : false); }
    signalPhase(seconds) { return seconds % 24 < 15 ? 'Green' : 'Red'; }
    mission(destination = 8) { const tail = this.graph.route(3, destination, 0); if (destination === 0 || tail[1] === 0)
        throw Error('Destination requires a U-turn; choose another junction'); return new LanePath(this.graph, [0, ...tail], false, !!this.pavement); }
    // Candidate routes are compiled at mission-request time; reject off-lane and reverse alignment.
    routeFrom(x, z, heading, destination) {
        if (!this.nodes[destination])
            throw Error('Invalid destination');
        const pose = { x: 0, z: 0, heading: 0 };
        let best;
        this.graph.edges.forEach(e => { try {
            const tail = this.graph.route(e.to, destination, e.from);
            const path = new LanePath(this.graph, [e.from, ...tail], false, !!this.pavement);
            const cursor = path.project(x, z, 0, path.length);
            path.sample(cursor, pose);
            const error = distance(pose, { x, z }), alignment = Math.cos(pose.heading - heading);
            if (error > 2.0 || alignment < .75 || path.length - cursor < 1.5)
                return;
            const cost = error * 30 + (1 - alignment) * 20 + path.length - cursor;
            if (!best || cost < best.cost)
                best = { path, cursor, cost };
        }
        catch { /* Unreachable without a U-turn. */ } });
        if (!best)
            throw Error('No forward route from this position; align with a road lane');
        return best;
    }
    compile() {
        const st = style[this.spec.theme], rnd = (0, ProceduralWorld_1.seeded)(this.spec.seed), groups = new Map(); const capture=new (require("./WorldDocument").EntityCapture)(); const roadCapture=new (require("./RoadDocument").RoadCapture)();
        const bucket = (c) => { var _a; const k = c.join(','); const b = (_a = groups.get(k)) !== null && _a !== void 0 ? _a : { color: c, data: [] }; groups.set(k, b); return b.data; };
        let datum;
        const tri = (c, a, b, d) => { const target = bucket(c); if (!this.relief) {
            target.push(...a, ...b, ...d);
            return;
        } if (datum !== undefined) {
            [a, b, d].forEach(p => target.push(p[0], p[1] + datum, p[2]));
            return;
        } this.relief.appendTriangle(target, a, b, d); };
        const quad = (c, a, b, d, e) => { tri(c, a, b, d); tri(c, a, d, e); };
        const rect = (c, x0, z0, x1, z1, y = 0) => quad(c, [x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]);
        const box = (c, x, z, w, d, y, h) => { const a = x - w / 2, b = x + w / 2, f = z - d / 2, g = z + d / 2, t = y + h; rect(c, a, f, b, g, t); quad(c, [a, y, f], [b, y, f], [b, t, f], [a, t, f]); quad(c, [b, y, g], [a, y, g], [a, t, g], [b, t, g]); quad(c, [a, y, g], [a, y, f], [a, t, f], [a, t, g]); quad(c, [b, y, f], [b, y, g], [b, t, g], [b, t, f]); };
        const asphalt = [.18, .205, .23], walk = [.55, .55, .53], white = [.88, .88, .83], yellow = [.93, .72, .28], glass = [.17, .28, .37], dark = [.24, .27, .3];
        rect(st.ground, -64, -64, this.relief && this.spec.theme === 'Vice Coast' ? 54 : 64, 64, -.015);
        this.terrainGroundLength=bucket(st.ground).length;
        // Foundation uses the extremal terrain heights under the complete footprint. The superstructure is translated, never sheared.
        const anchor = (x, z, w = 0, d = 0, foundation = false) => { if (!this.relief)
            return; const [low, high] = this.relief.bounds(x, z, w, d); datum = high; if (foundation) {
            this.foundations.push({ x, z, w, d, low, high });
            box(walk, x, z, w, d, low - high - .08, high - low + .08);
        } };
        const release = () => { datum = undefined; };
        // Junction squares + disjoint edge strips: no coplanar overlap at intersections.
        const jh = this.pavement ? RoadEnvelope_1.JUNCTION_HALF : 4;
        this.graph.nodes.forEach(n => { rect(asphalt, n.x - jh, n.z - jh, n.x + jh, n.z + jh); [-1, 1].forEach(side => { [-1, 1].forEach(t => rect(walk, n.x + side * (jh + 1) - .95, n.z + t * (jh + 1) - .95, n.x + side * (jh + 1) + .95, n.z + t * (jh + 1) + .95, .08)); }); });
        this.graph.edges.filter(e => e.from < e.to).forEach(e => { const a = this.nodes[e.from], b = this.nodes[e.to], vertical = a.x === b.x; roadCapture.begin(groups,a,b); const strip = (c,l,r,start,end,y=0)=>{roadCapture.strip(c,l,r,start,end,y);return vertical?rect(c,a.x+l,a.z+start,a.x+r,a.z+end,y):rect(c,a.x+start,a.z+l,a.x+end,a.z+r,y);}; strip(asphalt, -4, 4, jh, 44 - jh); strip(walk, -6, -4, jh, 44 - jh, .08); strip(walk, 4, 6, jh, 44 - jh, .08); [-3.7, 3.7].forEach(v => strip(white, v - .045, v + .045, jh, 44 - jh, .008)); for (let j = 10; j < 37; j += 5)
            strip(yellow, -.055, .055, j, j + 2.5, .008); [jh + 1, 43 - jh - 1].forEach(z => { for (let j = -3.5; j < 3.5; j += .8)
            strip(white, j, j + .35, z, z + 1, .009); }); [-1, 1].forEach(sign => { for (let j = 13; j < 35; j += 7) {
            strip(white, sign * 3.1 - .035, sign * 3.1 + .035, j, j + 4, .009);
        } }); roadCapture.end(groups); });
        // Four buildable blocks with facade bays, cornices, stepped roof masses and planters.
        [-22, 22].forEach(cx => [-22, 22].forEach(cz => {
            [-1, 1].forEach(ix => [-1, 1].forEach(iz => { const x = cx + ix * 8, z = cz + iz * 8, w = 9 + rnd() * 2, d = 9 + rnd() * 2, legacyFloors = 1 + Math.floor(rnd() * st.floors), variant=regionalVariantRandom(this.spec.seed,this.spec.buildingVariants,x,z,`network:${x}:${z}`),floors=variant?1+Math.floor(variant()*st.floors):legacyFloors,roofRise=variant?.()??null,h = floors * 2.8; capture.begin(groups); anchor(x, z, w, d, true); box(st.wall, x, z, w, d, 0, h); box(st.trim, x, z, w + .32, d + .32, h, .32); box(st.roof, x, z, w * .68, d * .68, h + .32, roofRise===null?1.05:.65+roofRise*.8); box(st.wall, x, z, w * .42, d * .42, roofRise===null?h+1.37:h+.32+.65+roofRise*.8, .55); this.obstacles.push({ x, z, hx: w / 2, hz: d / 2 }); for (let f = 0; f < floors; f++) {
                const y = .75 + f * 2.8;
                box(st.trim, x, z, w + .12, d + .12, y - .18, .1);
                for (let j = -1; j <= 1; j++) {
                    const xx = x + j * w * .27, zz = z + j * d * .27;
                    [z - d / 2 - .015, z + d / 2 + .015].forEach(v => { quad(glass, [xx - .72, y, v], [xx + .72, y, v], [xx + .72, y + 1.55, v], [xx - .72, y + 1.55, v]); quad(st.trim, [xx - .035, y, v - .002], [xx + .035, y, v - .002], [xx + .035, y + 1.55, v - .002], [xx - .035, y + 1.55, v - .002]); });
                    [x - w / 2 - .015, x + w / 2 + .015].forEach(v => quad(glass, [v, y, zz - .72], [v, y, zz + .72], [v, y + 1.55, zz + .72], [v, y + 1.55, zz - .72]));
                }
            } box(dark, x, z - d / 2 - .02, 1.5, .12, 0, 2.25); box(st.trim, x, z - d / 2 - .45, 2.7, 1.1, 2.3, .2); box(st.roof, x, z, w * .28, d * .26, h + 1.92, .18); [-1, 1].forEach(side => { const px = x + side * (w / 2 - .16); box(st.trim, px, z - d / 2 - .055, .15, .11, 0, h); box(st.trim, px, z + d / 2 + .055, .15, .11, 0, h); }); for (let f = 0; f < floors; f++) {
                const y = .75 + f * 2.8;
                for (let j = -1; j <= 1; j++) {
                    const xx = x + j * w * .27;
                    [-1, 1].forEach(side => { const zz = z + side * (d / 2 + .05); box(st.trim, xx, zz, 1.64, .12, y - .1, .09); box(st.trim, xx, zz, 1.64, .12, y + 1.55, .09); [-.76, .76].forEach(k => box(st.trim, xx + k, zz, .09, .12, y, 1.55)); });
                }
            } release(); capture.end(groups,`network:building:${x}:${z}`,x,z); }));
            const bark = [.36, .25, .17], barkLight = [.46, .34, .22], leafLight = [st.tree[0] * 1.18, st.tree[1] * 1.18, st.tree[2] * 1.12];
            // Layered crown with tapered trunk, curved rachis and individual paired leaflets.
            [-1, 1].forEach(dx => [-1, 1].forEach(dz => {
                const x = cx + dx * 16, z = cz + dz * 1.8, h = 3.7 + rnd();
                anchor(x, z, 2, 2, true);
                box(walk, x, z, 2, 2, 0, .15);
                const trunk = (a, y, r) => [x + Math.cos(a) * r, y, z + Math.sin(a) * r];
                for (let j = 0; j < 8; j++) {
                    const y = .15 + h * j / 8, y1 = .15 + h * (j + 1) / 8, r = .18 - .065 * j / 8, r1 = .18 - .065 * (j + 1) / 8;
                    for (let k = 0; k < 8; k++) {
                        const a = k * Math.PI / 4, b = (k + 1) * Math.PI / 4;
                        quad((j + k) % 4 === 0 ? barkLight : bark, trunk(a, y, r), trunk(b, y, r), trunk(b, y1, r1), trunk(a, y1, r1));
                    }
                }
                for (let k = 0; k < 12; k++) {
                    const a = k * Math.PI / 6 + rnd() * .12, len = 1.7 + rnd() * .65, cy = h + .15;
                    const p = (t, side) => [x + Math.cos(a) * len * t - Math.sin(a) * side, cy + .65 * Math.sin(Math.PI * t) - .45 * t * t, z + Math.sin(a) * len * t + Math.cos(a) * side];
                    for (let j = 0; j < 10; j++) {
                        const t = j / 10, t1 = (j + 1) / 10;
                        quad(leafLight, p(t, -.027), p(t, .027), p(t1, .019), p(t1, -.019));
                        const width = .42 * Math.sin(Math.PI * (t + .06)) + .025;
                        [-1, 1].forEach(side => { const root = p(t, 0), tip = p(Math.min(1, t + .22), width * side), end = p(t1, 0); tri((j + k) % 3 === 0 ? leafLight : st.tree, root, tip, end); });
                    }
                }
                release();
            }));
        }));
        // Theme-specific landmark kit outside the navigable grid. No geometry is regenerated on tick.
        switch (this.spec.theme) {
            case 'Vice Coast': {
                const sea = [.13, .42, .56], sand = [.76, .65, .47], foam = [.58, .78, .78];
                if (this.relief)
                    datum = this.waterLevel - .025;
                rect(sea, 54, -64, 64, 64, .025);
                release();
                rect(sand, 50, -64, 54, 64, .035);
                box(walk, 50.4, 0, .5, 126, .04, .22);
                for (let z = -58; z < 60; z += 4) {
                    if (this.relief)
                        datum = this.waterLevel - .025;
                    rect(foam, 54.15, z, 54.34, z + 2.4, .038);
                    release();
                    anchor(51.8, z);
                    box(st.trim, 51.8, z, .16, .16, .04, .85);
                    release();
                }
                if (this.relief) {
                    const top0 = this.height(54, -64), top1 = this.height(54, 64);
                    quad(walk, [54, this.waterLevel - top0, -64], [54, 0, -64], [54, 0, 64], [54, this.waterLevel - top1, 64]);
                }
                for (let z = -30; z <= 30; z += 20) {
                    const x = -53;
                    anchor(x, z, 9.4, 12.4, true);
                    box(st.wall, x, z, 9, 12, 0, 8.4);
                    box(st.trim, x, z, 9.4, 12.4, 8.4, .3);
                    box(st.wall, x, z, 7.8, 10.8, 8.7, 2.5);
                    box(st.roof, x, z, 5.5, 8, 11.2, 1.3);
                    for (let f = 0; f < 3; f++) {
                        const y = .8 + f * 2.8;
                        box(glass, x + 4.52, z, .06, 8, y, 1.3);
                        box(st.trim, x + 4.58, z, .09, 8.3, y + 1.4, .1);
                        for (let k = -3; k <= 3; k++)
                            box(st.wall, x + 4.6, z + k, .1, .08, y, 1.3);
                    }
                    box(st.trim, x + 4.68, z, .2, 2.1, 2.4, .3);
                    release();
                }
                break;
            }
            case 'Alpine GP':
            case 'Desert Horizon': {
                const rock = this.spec.theme === 'Alpine GP' ? [.46, .49, .5] : [.67, .4, .24], peak = this.spec.theme === 'Alpine GP' ? [.84, .86, .88] : [.78, .56, .36];
                for (let i = 0; i < 9; i++) {
                    const z = -52 + i * 13, x = -57 + rnd() * 2, h = 7 + rnd() * 12, r = 5 + rnd() * 2;
                    anchor(x, z);
                    for (let k = 0; k < 8; k++) {
                        const a = k * Math.PI / 4, b = (k + 1) * Math.PI / 4;
                        const p = (t, scale, y) => [x + Math.cos(t) * r * scale, y, z + Math.sin(t) * r * scale];
                        quad(rock, p(a, 1, 0), p(b, 1, 0), p(b, .34, h * .7), p(a, .34, h * .7));
                        tri(peak, p(a, .34, h * .7), p(b, .34, h * .7), [x, h, z]);
                    }
                    release();
                }
                break;
            }
            case 'Tokyo Midnight': {
                for (let z = -45; z <= 45; z += 15) {
                    anchor(55, z, 10, 11, true);
                    box(st.wall, 55, z, 10, 11, 0, 19 + rnd() * 10);
                    for (let y = 2; y < 18; y += 2.4) {
                        box(glass, 49.97, z, .09, 8, y, 1.4);
                        box(st.trim, 49.87, z - 3, .08, .13, y, .9);
                    }
                    box(st.trim, 49.8, z - 4, .2, .8, 4, 9);
                    release();
                }
                break;
            }
            case 'British Heritage': {
                for (let z = -42; z <= 42; z += 12) {
                    const x = 55;
                    anchor(x, z, 8, 8, true);
                    box(st.wall, x, z, 8, 8, 0, 3.2);
                    tri(st.roof, [x - 4, 3.2, z - 4], [x + 4, 3.2, z - 4], [x, 5.5, z - 4]);
                    tri(st.roof, [x + 4, 3.2, z + 4], [x - 4, 3.2, z + 4], [x, 5.5, z + 4]);
                    quad(st.roof, [x - 4, 3.2, z - 4], [x, 5.5, z - 4], [x, 5.5, z + 4], [x - 4, 3.2, z + 4]);
                    quad(st.roof, [x, 5.5, z - 4], [x + 4, 3.2, z - 4], [x + 4, 3.2, z + 4], [x, 5.5, z + 4]);
                    box(st.roof, x + 2, z + 1, .7, .7, 3.8, 2);
                    release();
                }
                break;
            }
            case 'Motorsport GP': {
                anchor(56, 0, 12, 48, true);
                for (let i = 0; i < 8; i++) {
                    box(st.wall, 51 + i * 1.3, 0, 1.28, 48, 0, .45 + i * .43);
                    box(st.trim, 51 + i * 1.3, 0, 1.25, 47, .45 + i * .43, .12);
                }
                release();
                break;
            }
            case 'STRATA Industrial': {
                for (let z = -40; z <= 40; z += 20) {
                    anchor(55, z, 10.3, 17.3, true);
                    box(st.wall, 55, z, 10, 17, 0, 6);
                    box(st.trim, 55, z, 10.3, 17.3, 6, .28);
                    for (let k = -1; k <= 1; k++) {
                        box(dark, 49.96, z + k * 5, .08, 3.2, .2, 3.5);
                        box(st.trim, 49.8, z + k * 5, .2, 3.6, 3.7, .2);
                    }
                    release();
                }
                break;
            }
            case 'Proving Grounds': {
                for (let z = -40; z <= 40; z += 8) {
                    anchor(54, z);
                    box(st.trim, 54, z, .6, .6, 0, .8);
                    release();
                    rect(white, 53.2, z - .5, 54.8, z + .5, .006);
                }
                break;
            }
        }
        // Street furniture and a visible central signal; geometry is static.
        this.nodes.forEach(n => { [-1, 1].forEach(sign => { const x = n.x + sign * 5.4, z = n.z + 5.4; anchor(x, z); box(dark, x, z, .16, .16, 0, 4.2); box(dark, x - sign * .5, z, 1.15, .2, 4.15, .12); box(white, x - sign, z, .28, .32, 4.08, .14); release(); }); });
        (this.spec.signals === 'Coordinated' ? this.signalMarkers : [{ x: -4.8, z: -4.8 }]).forEach(m => { anchor(m.x, m.z); box(dark, m.x, m.z, .18, .18, 0, 3.6); box(dark, m.x, m.z, .5, .48, 3.5, .9); release(); });
        const batches=Array.from(groups.values(), b => ({ color: b.color, surface: b.color === asphalt ? 'Asphalt' : b.color === walk ? 'Concrete' : b.color === st.ground ? 'Grass' : b.color[0] === .13 && b.color[1] === .42 ? 'Water' : this.relief ? b.color === glass ? 'Glass' : b.color === st.wall || b.color === st.roof ? 'Facade' : b.color === st.tree || (b.color[0] === st.tree[0] * 1.18 && b.color[1] === st.tree[1] * 1.18 && b.color[2] === st.tree[2] * 1.12) ? 'Foliage' : (b.color[0] === .36 && b.color[1] === .25 && b.color[2] === .17) || (b.color[0] === .46 && b.color[1] === .34 && b.color[2] === .22) ? 'Bark' : 'Plain' : 'Plain', vertices: this.relief ? Float32Array.from(b.data) : this.grade.project(Float32Array.from(b.data)) }));
        this.document=capture.finish(groups,batches,this.limit,b=>[-44,0,44].some(v=>b.min[0]<v+6&&b.max[0]>v-6||b.min[2]<v+6&&b.max[2]>v-6));this.roadCapture=roadCapture;return batches;
    }
}
exports.NetworkWorld = NetworkWorld;
// #endregion


}],
"packages/domains/world/SpatialAssetRegistry.js":[{"./GenerationCoordinator":"packages/domains/world/GenerationCoordinator.js"},function(require,module,exports){

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BIOMES = exports.DISTRICTS = void 0;
exports.makeAsset = makeAsset;
exports.building = building;
exports.plant = plant;
exports.builtins = builtins;
exports.distribution = distribution;
const GenerationCoordinator_1 = require("./GenerationCoordinator");
const LIMIT = 60000;
function makeAsset(id, name, category, batches) {
    let count = 0;
    const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
    for (const b of batches) {
        if (b.vertices.length % 9 || b.color.length < 3 || !b.color.every(v => Number.isFinite(v) && v >= 0 && v <= 1))
            throw Error('Invalid mesh batch');
        count += b.vertices.length / 9;
        for (let i = 0; i < b.vertices.length; i++) {
            const v = b.vertices[i], k = i % 3;
            if (!Number.isFinite(v) || Math.abs(v) > 128)
                throw Error('Invalid asset coordinate');
            lo[k] = Math.min(lo[k], v);
            hi[k] = Math.max(hi[k], v);
        }
    }
    if (!count || count > LIMIT || hi.some((v, k) => v - lo[k] < 1e-4))
        throw Error('Unsupported asset bounds or triangle budget');
    // Normalize the support pivot without changing the original relative triangles.
    const origin = [(lo[0] + hi[0]) / 2, lo[1], (lo[2] + hi[2]) / 2];
    const parts = batches.map(b => ({ ...b, color: b.color.slice(), vertices: b.vertices.map((v, i) => v - origin[i % 3]) }));
    return Object.freeze({ id, name, category, batches: parts, bounds: { min: lo.map((v, i) => v - origin[i]), max: hi.map((v, i) => v - origin[i]) } });
}
class MeshBuilder {
    groups = new Map();
    tri(c, a, b, d) { const k = c.join(','), g = this.groups.get(k) ?? { color: c, v: [] }; this.groups.set(k, g); g.v.push(...a, ...b, ...d); }
    quad(c, a, b, d, e) { this.tri(c, a, b, d); this.tri(c, a, d, e); }
    box(c, x, y, z, w, h, d) { const a = x - w / 2, b = x + w / 2, l = z - d / 2, r = z + d / 2, t = y + h; const v = [[a, y, l], [b, y, l], [b, y, r], [a, y, r], [a, t, l], [b, t, l], [b, t, r], [a, t, r]]; [[0, 1, 2, 3], [4, 7, 6, 5], [0, 4, 5, 1], [1, 5, 6, 2], [2, 6, 7, 3], [3, 7, 4, 0]].forEach(([i, j, k, m]) => this.quad(c, v[i], v[j], v[k], v[m])); }
    frustum(c, y, h, r0, r1, n = 16) { for (let i = 0; i < n; i++) {
        const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n, p = [Math.cos(a) * r0, y, Math.sin(a) * r0], q = [Math.cos(b) * r0, y, Math.sin(b) * r0], s = [Math.cos(b) * r1, y + h, Math.sin(b) * r1], t = [Math.cos(a) * r1, y + h, Math.sin(a) * r1];
        this.tri(c, [0, y, 0], p, q);
        this.tri(c, [0, y + h, 0], s, t);
        if (r1 > 0)
            this.quad(c, p, t, s, q);
        else
            this.tri(c, p, t, q);
    } }
    finish(id, name, category) { return makeAsset(id, name, category, Array.from(this.groups.values(), g => ({ color: g.color, surface: 'Plain', vertices: Float32Array.from(g.v) }))); }
}
exports.DISTRICTS = ['Residential', 'Commercial', 'Industrial'];
exports.BIOMES = ['Temperate', 'Alpine', 'Mediterranean'];
function building(profile, seed, variant = 0) { const m = new MeshBuilder(), hash = (0, GenerationCoordinator_1.domainSeed)(seed, 'District', profile, variant), floor = profile === 'Residential' ? 2 : profile === 'Commercial' ? 4 : 1, w = profile === 'Industrial' ? 5 : 3.6, d = profile === 'Industrial' ? 4.8 : 3.4, h = floor * 1.65; const wall = [.47 + (hash % 7) * .035, .47 + ((hash >>> 8) % 6) * .035, .46 + ((hash >>> 16) % 5) * .025], trim = [.22, .25, .27], glass = [.16, .32, .43]; m.box(trim, 0, 0, 0, w + .16, .16, d + .16); m.box(wall, 0, .16, 0, w, h, d); m.box(trim, 0, h + .16, 0, w + .2, .18, d + .2); for (let f = 0; f < floor; f++)
    for (const x of [-w * .26, w * .26]) {
        m.box(glass, x, .48 + f * 1.65, d / 2 + .025, w * .28, .77, .05);
        m.box(glass, x, .48 + f * 1.65, -d / 2 - .025, w * .28, .77, .05);
    } m.box(trim, 0, .16, d / 2 + .03, .65, 1.25, .07); if (profile === 'Industrial')
    m.box([.48, .49, .5], 0, .18, d / 2 + .06, 1.6, 1.35, .08); return m.finish(`proc:building:${profile}:${hash}`, profile, 'Buildings'); }
function plant(biome, seed, variant = 0) { const m = new MeshBuilder(), h = (0, GenerationCoordinator_1.domainSeed)(seed, 'Biome', biome, variant), color = biome === 'Alpine' ? [.15, .29, .19] : biome === 'Mediterranean' ? [.36, .44, .19] : [.22, .43, .22], r = .7 + (h % 5) * .06; m.frustum([.27, .18, .10], 0, 1.65, .14, .085); if (biome === 'Alpine') {
    [0, 1, 2].forEach(i => m.frustum(color, .85 + i * .65, 1.5, r * (1 - i * .19), .02));
}
else {
    m.frustum(color, 1.1, .65, r * .55, r);
    m.frustum(color, 1.75, .9, r, r * .1);
} return m.finish(`proc:plant:${biome}:${h}`, biome + ' tree', 'Vegetation'); }
function builtins() { const m = new MeshBuilder(); m.box([.34, .35, .37], 0, 0, 0, .42, .12, .42); m.frustum([.44, .45, .46], .12, .9, .13, .10); m.frustum([.92, .65, .21], .77, .12, .11, .11); return [...exports.DISTRICTS.map(p => building(p, 2606)), ...exports.BIOMES.map(p => plant(p, 2606)), m.finish('proc:bollard', 'Bollard', 'Props')]; }
// #endregion
// #region Deterministic bounded candidates (no random stream shared with world generation)
function distribution(seed, domain, region, count, center, radius) { return Array.from({ length: Math.min(64, count) }, (_, i) => { const a = (0, GenerationCoordinator_1.domainSeed)(seed, domain, region, i), b = (0, GenerationCoordinator_1.domainSeed)(seed, domain, region, i + 1000); return [center[0] + (a / 4294967296 * 2 - 1) * radius, 0, center[2] + (b / 4294967296 * 2 - 1) * radius]; }); }
// #endregion

}],
"packages/domains/world/SpatialObstacles.js":[{},function(require,module,exports){

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SpatialObstacles = void 0;
// #region Immutable uniform spatial grid, allocation-free conservative swept bounds query.
class SpatialObstacles {
    constructor(items, cellSize = 8) {
        this.cellSize = cellSize;
        this.cells = new Map();
        this.stride = 1024;
        this.origin = 512;
        const build = new Map();
        items.forEach(o => { var _a; for (let x = this.cell(o.x - o.hx); x <= this.cell(o.x + o.hx); x++)
            for (let z = this.cell(o.z - o.hz); z <= this.cell(o.z + o.hz); z++) {
                const key = this.key(x, z), arr = (_a = build.get(key)) !== null && _a !== void 0 ? _a : [];
                arr.push(o);
                build.set(key, arr);
            } });
        build.forEach((v, k) => this.cells.set(k, v));
    }
    cell(v) { return Math.floor(v / this.cellSize); }
    key(x, z) { return (x + this.origin) * this.stride + z + this.origin; }
    // Ray against inflated building AABBs, in metres. Direction is normalized by caller.
    // Grid range is bounded by the finite ray; duplicate cell entries do not affect the minimum.
    rayDistance(x, z, dx, dz, range, padding = 0) {
        let best = Infinity;
        const x1 = x + dx * range, z1 = z + dz * range;
        for (let ix = this.cell(Math.min(x, x1) - padding); ix <= this.cell(Math.max(x, x1) + padding); ix++)
            for (let iz = this.cell(Math.min(z, z1) - padding); iz <= this.cell(Math.max(z, z1) + padding); iz++) {
                const list = this.cells.get(this.key(ix, iz));
                if (!list)
                    continue;
                for (let i = 0; i < list.length; i++) {
                    const o = list[i], l = o.x - o.hx - padding, r = o.x + o.hx + padding, f = o.z - o.hz - padding, b = o.z + o.hz + padding;
                    if (Math.abs(dx) < 1e-10 && (x < l || x > r) || Math.abs(dz) < 1e-10 && (z < f || z > b))
                        continue;
                    const ax = Math.abs(dx) < 1e-10 ? -Infinity : (l - x) / dx, bx = Math.abs(dx) < 1e-10 ? Infinity : (r - x) / dx, az = Math.abs(dz) < 1e-10 ? -Infinity : (f - z) / dz, bz = Math.abs(dz) < 1e-10 ? Infinity : (b - z) / dz;
                    const enter = Math.max(0, Math.min(ax, bx), Math.min(az, bz)), exit = Math.min(range, Math.max(ax, bx), Math.max(az, bz));
                    if (enter <= exit)
                        best = Math.min(best, enter);
                }
            }
        return best;
    }
    // Expanded obstacle AABB vs swept center segment. Conservative, not rigid-body contact resolution.
    blocked(x0, z0, x1, z1, heading) { const c = Math.abs(Math.cos(heading)), s = Math.abs(Math.sin(heading)), hx = .965 * c + 2.19 * s, hz = .965 * s + 2.19 * c; const minX = Math.min(x0, x1) - hx, maxX = Math.max(x0, x1) + hx, minZ = Math.min(z0, z1) - hz, maxZ = Math.max(z0, z1) + hz; for (let x = this.cell(minX); x <= this.cell(maxX); x++)
        for (let z = this.cell(minZ); z <= this.cell(maxZ); z++) {
            const list = this.cells.get(this.key(x, z));
            if (!list)
                continue;
            for (let i = 0; i < list.length; i++) {
                const o = list[i];
                if (minX < o.x + o.hx && maxX > o.x - o.hx && minZ < o.z + o.hz && maxZ > o.z - o.hz)
                    return true;
            }
        } return false; }
}
exports.SpatialObstacles = SpatialObstacles;
// #endregion


}],
"packages/domains/world/SurfaceRegistry.js":[{},function(require,module,exports){

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SurfaceRegistry = exports.contactRecord = void 0;
const contactRecord = () => ({ id: null, height: 0, slopeX: 0, slopeZ: 0 });
exports.contactRecord = contactRecord;
const inside = (r, x, z) => x >= r.minX && x <= r.maxX && z >= r.minZ && z <= r.maxZ;
const validRect = (r) => [r.minX, r.maxX, r.minZ, r.maxZ].every(Number.isFinite) && r.minX <= r.maxX && r.minZ <= r.maxZ;
const covers = (s, x, z) => inside(s.bounds, x, z) && (s.contains?.(x, z) ?? true);
const accessible = (s, x, z) => covers(s, x, z) && (s.accessible?.(x, z) ?? true);
// #endregion
// #region Immutable revision registry. Small bounded list; no allocations in contact resolution.
class SurfaceRegistry {
    ids;
    entries;
    byId;
    links;
    constructor(surfaces, connections) {
        if (!surfaces.length || surfaces.length > 64 || connections.length > 256)
            throw Error('Surface registry capacity exceeded');
        const byId = new Map();
        surfaces.forEach(s => { if (!s.id || byId.has(s.id) || !validRect(s.bounds) || !Number.isFinite(s.thickness) || s.thickness < 0)
            throw Error('Invalid surface ' + s.id); byId.set(s.id, Object.freeze({ ...s, bounds: Object.freeze({ ...s.bounds }) })); });
        const links = new Map();
        connections.forEach(c => { if (c.from === c.to || !byId.has(c.from) || !byId.has(c.to) || !validRect(c.gate) || !Number.isFinite(c.maxStep) || c.maxStep < 0 || c.maxStep > .25)
            throw Error('Invalid surface connection'); const list = links.get(c.from) ?? []; list.push(Object.freeze({ ...c, gate: Object.freeze({ ...c.gate }) })); links.set(c.from, list); });
        this.byId = byId;
        this.links = links;
        this.ids = Object.freeze([...byId.keys()]);
        this.entries = Object.freeze([...byId.values()]);
    }
    describe(id) { const s = this.byId.get(id); return s ? { id: s.id, kind: s.kind, bounds: s.bounds, thickness: s.thickness } : null; }
    connections(id) { return Object.freeze([...(this.links.get(id) ?? [])]); }
    height(id, x, z) { const s = this.byId.get(id); const h = s && covers(s, x, z) ? s.height(x, z) : NaN; return Number.isFinite(h) ? h : null; }
    write(s, x, z, out) { const h = s.height(x, z), gx = s.slopeX(x, z), gz = s.slopeZ(x, z); if (!Number.isFinite(h) || !Number.isFinite(gx) || !Number.isFinite(gz))
        return null; out.id = s.id; out.height = h; out.slopeX = gx; out.slopeZ = gz; return out; }
    // Explicit spawn may select a layer. Existing contact identity never jumps to an unconnected layer.
    resolve(x, z, reference, previous, out) {
        if (!Number.isFinite(x) || !Number.isFinite(z) || !Number.isFinite(reference))
            return null;
        const old = previous === null ? undefined : this.byId.get(previous);
        if (old && accessible(old, x, z))
            return this.write(old, x, z, out);
        let best, score = Infinity;
        if (old) {
            const links = this.links.get(old.id);
            if (links)
                for (const c of links) {
                    const s = this.byId.get(c.to);
                    if (!inside(c.gate, x, z) || !accessible(s, x, z))
                        continue;
                    const d = Math.abs(s.height(x, z) - reference);
                    if (d <= c.maxStep && d < score) {
                        best = s;
                        score = d;
                    }
                }
        }
        else if (previous === null) {
            for (const s of this.entries) {
                if (!accessible(s, x, z))
                    continue;
                const d = Math.abs(s.height(x, z) - reference);
                if (d < score) {
                    best = s;
                    score = d;
                }
            }
        }
        return best ? this.write(best, x, z, out) : null;
    }
    // Explicit route-requested transition, including overlap where both surfaces remain accessible.
    transition(from, to, x, z, reference, out) {
        const target = this.byId.get(to), links = this.links.get(from);
        if (!target || !links || !Number.isFinite(reference) || !accessible(target, x, z))
            return null;
        for (const c of links) {
            if (c.to === to && inside(c.gate, x, z) && Math.abs(target.height(x, z) - reference) <= c.maxStep)
                return this.write(target, x, z, out);
        }
        return null;
    }
    // Height-specific support and overhead clearance for placement and future grade-separated routes.
    clearance(id, x, z) {
        const s = this.byId.get(id);
        if (!s || !accessible(s, x, z))
            return null;
        const y = s.height(x, z);
        if (!Number.isFinite(y))
            return null;
        let gap = Infinity;
        for (const upper of this.entries) {
            if (upper === s || !covers(upper, x, z))
                continue;
            const h = upper.height(x, z);
            if (!Number.isFinite(h))
                return null;
            if (h > y)
                gap = Math.min(gap, Math.max(0, h - upper.thickness - y));
        }
        return gap;
    }
    anchor(a, objectHeight) { const s = this.byId.get(a.surface); if (!s || !accessible(s, a.x, a.z) || !Number.isFinite(a.offset) || a.offset < 0 || !Number.isFinite(objectHeight) || objectHeight < 0)
        return null; const gap = this.clearance(a.surface, a.x, a.z); if (gap === null || a.offset + objectHeight > gap)
        return null; const h = s.height(a.x, a.z), gx = s.slopeX(a.x, a.z), gz = s.slopeZ(a.x, a.z); if (!Number.isFinite(h) || !Number.isFinite(gx) || !Number.isFinite(gz))
        return null; return Object.freeze({ surface: s.id, x: a.x, y: h + a.offset, z: a.z, clearance: gap, slopeX: gx, slopeZ: gz }); }
}
exports.SurfaceRegistry = SurfaceRegistry;
// #endregion

}],
"packages/domains/world/TerrainDocument.js":[{},function(require,module,exports){

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TerrainDocument = void 0;
const STEP = 2, HISTORY = 32, MAX_DELTA = 8, MAX_PATH = 1024, CHUNK = 8;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const modes = new Set(['Raise', 'Lower', 'Flatten', 'Smooth', 'Grade']);
class TerrainDocument {
    minX;
    maxX;
    minZ;
    maxZ;
    width;
    depth;
    heights;
    original;
    fixed;
    vertices;
    indices;
    staticBatches;
    ground;
    chunks = [];
    undoStack = [];
    redoStack = [];
    revision = 0;
    editedCount = 0;
    weights;
    constructor(minX, maxX, minZ, maxZ, base, source, groundLength, foundationBounds) {
        this.minX = minX;
        this.maxX = maxX;
        this.minZ = minZ;
        this.maxZ = maxZ;
        this.width = (maxX - minX) / STEP + 1;
        this.depth = (maxZ - minZ) / STEP + 1;
        const n = this.width * this.depth;
        if (!Number.isInteger(this.width) || !Number.isInteger(this.depth) || n > 65535 || !source[0] || groundLength < 9 || groundLength > source[0].vertices.length)
            throw Error('Invalid terrain source');
        this.ground = { ...source[0], vertices: source[0].vertices.subarray(0, groundLength) };
        this.staticBatches = [{ ...source[0], vertices: source[0].vertices.subarray(groundLength) }, ...source.slice(1)].filter(b => b.vertices.length);
        this.original = new Float32Array(n);
        this.heights = new Float32Array(n);
        this.fixed = new Uint8Array(n);
        this.vertices = new Float32Array(n * 7);
        this.weights = new Float32Array(n);
        for (let j = 0; j < this.depth; j++)
            for (let i = 0; i < this.width; i++) {
                const k = j * this.width + i, x = minX + i * STEP, z = minZ + j * STEP, h = base(x, z);
                this.original[k] = this.heights[k] = h;
                this.vertices.set([x, h - .015, z, ...this.ground.color, 4], k * 7);
                if (i === 0 || j === 0 || i === this.width - 1 || j === this.depth - 1)
                    this.fixed[k] = 1;
            }
        this.staticBatches.forEach(({ vertices: v }) => { for (let k = 0; k < v.length; k += 9)
            this.mark(this.fixed, Math.min(v[k], v[k + 3], v[k + 6]), Math.max(v[k], v[k + 3], v[k + 6]), Math.min(v[k + 2], v[k + 5], v[k + 8]), Math.max(v[k + 2], v[k + 5], v[k + 8])); });
        foundationBounds.forEach(b => this.mark(this.fixed, b.min[0], b.max[0], b.min[2], b.max[2]));
        const triangles = new Uint16Array((this.width - 1) * (this.depth - 1) * 6);
        let p = 0;
        for (let j = 0; j < this.depth - 1; j++)
            for (let i = 0; i < this.width - 1; i++) {
                const a = j * this.width + i, b = a + 1, c = a + this.width, d = c + 1;
                triangles.set([a, b, d, a, d, c], p);
                p += 6;
            }
        this.indices = triangles;
    }
    mark(mask, x0, x1, z0, z1) { const i0 = clamp(Math.ceil((x0 - STEP - this.minX) / STEP), 0, this.width - 1), i1 = clamp(Math.floor((x1 + STEP - this.minX) / STEP), 0, this.width - 1), j0 = clamp(Math.ceil((z0 - STEP - this.minZ) / STEP), 0, this.depth - 1), j1 = clamp(Math.floor((z1 + STEP - this.minZ) / STEP), 0, this.depth - 1); for (let j = j0; j <= j1; j++)
        mask.fill(1, j * this.width + i0, j * this.width + i1 + 1); }
    mask(bounds, locked) { const m = this.fixed.slice(); bounds.forEach(b => this.mark(m, b.min[0], b.max[0], b.min[2], b.max[2])); for (let j = 0; j < this.depth; j++)
        for (let i = 0; i < this.width; i++) {
            const x = this.minX + i * STEP, z = this.minZ + j * STEP;
            if (locked(x - STEP, z - STEP) || locked(x + STEP, z - STEP) || locked(x - STEP, z + STEP) || locked(x + STEP, z + STEP) || locked(x, z))
                m[j * this.width + i] = 1;
        } return m; }
    contains(x, z) { return x >= this.minX && x <= this.maxX && z >= this.minZ && z <= this.maxZ; }
    // Scalar sampling on the native physics path: no temporary vectors or arrays.
    sample(x, z) { const u = clamp((x - this.minX) / STEP, 0, this.width - 1), v = clamp((z - this.minZ) / STEP, 0, this.depth - 1), i = Math.min(this.width - 2, Math.floor(u)), j = Math.min(this.depth - 2, Math.floor(v)), a = j * this.width + i, b = a + 1, c = a + this.width, d = c + 1, h = this.heights, fu = u - i, fv = v - j; return fu >= fv ? h[a] + fu * (h[b] - h[a]) + fv * (h[d] - h[b]) : h[a] + fu * (h[d] - h[c]) + fv * (h[c] - h[a]); }
    slope(x, z, axis) { const u = clamp((x - this.minX) / STEP, 0, this.width - 1), v = clamp((z - this.minZ) / STEP, 0, this.depth - 1), i = Math.min(this.width - 2, Math.floor(u)), j = Math.min(this.depth - 2, Math.floor(v)), a = j * this.width + i, b = a + 1, c = a + this.width, d = c + 1, h = this.heights, upper = u - i >= v - j; return (axis === 'X' ? (upper ? h[b] - h[a] : h[d] - h[c]) : (upper ? h[d] - h[b] : h[c] - h[a])) / STEP; }
    // XZ slab clipping and DDA traversal; exactly test the two triangles of each traversed cell.
    ray(origin, direction) {
        const [ox, oy, oz] = origin, [dx, dy, dz] = direction;
        if (!origin.every(Number.isFinite) || !direction.every(Number.isFinite) || Math.hypot(dx, dy, dz) < 1e-9)
            return null;
        const slab = (o, d, lo, hi) => Math.abs(d) < 1e-10 ? (o < lo || o > hi ? [Infinity, -Infinity] : [-Infinity, Infinity]) : [Math.min((lo - o) / d, (hi - o) / d), Math.max((lo - o) / d, (hi - o) / d)];
        const ax = slab(ox, dx, this.minX, this.maxX), az = slab(oz, dz, this.minZ, this.maxZ);
        let enter = Math.max(0, ax[0], az[0]);
        const exit = Math.min(ax[1], az[1]);
        if (enter > exit || !Number.isFinite(enter))
            return null;
        const stepX = Math.abs(dx) < 1e-10 ? 0 : Math.sign(dx), stepZ = Math.abs(dz) < 1e-10 ? 0 : Math.sign(dz), h = this.heights;
        let i = clamp(Math.floor((ox + dx * enter - this.minX) / STEP), 0, this.width - 2), j = clamp(Math.floor((oz + dz * enter - this.minZ) / STEP), 0, this.depth - 2);
        const advanceX = stepX ? STEP / Math.abs(dx) : Infinity, advanceZ = stepZ ? STEP / Math.abs(dz) : Infinity;
        let nextX = stepX ? (this.minX + (i + Number(stepX > 0)) * STEP - ox) / dx : Infinity, nextZ = stepZ ? (this.minZ + (j + Number(stepZ > 0)) * STEP - oz) / dz : Infinity;
        for (let visits = 0; visits <= this.width + this.depth && i >= 0 && i < this.width - 1 && j >= 0 && j < this.depth - 1 && enter <= exit + 1e-8; visits++) {
            const a = j * this.width + i, b = a + 1, c = a + this.width, d = c + 1, x = this.minX + i * STEP, z = this.minZ + j * STEP, end = Math.min(exit, nextX, nextZ);
            let nearest = Infinity;
            for (let side = 0; side < 2; side++) {
                const sx = (side === 0 ? h[b] - h[a] : h[d] - h[c]) / STEP, sz = (side === 0 ? h[d] - h[b] : h[c] - h[a]) / STEP, den = dy - sx * dx - sz * dz;
                if (Math.abs(den) < 1e-9)
                    continue;
                const t = (h[a] - .015 + sx * (ox - x) + sz * (oz - z) - oy) / den;
                if (t < Math.max(0, enter - 1e-8) || t > end + 1e-8 || t >= nearest)
                    continue;
                const u = (ox + dx * t - x) / STEP, v = (oz + dz * t - z) / STEP;
                if (u >= -1e-8 && v >= -1e-8 && u <= 1 + 1e-8 && v <= 1 + 1e-8 && (side === 0 ? u >= v - 1e-8 : v >= u - 1e-8))
                    nearest = t;
            }
            if (Number.isFinite(nearest))
                return [ox + dx * nearest, oy + dy * nearest, oz + dz * nearest];
            if (!Number.isFinite(end) || end >= exit)
                return null;
            const crossX = nextX <= nextZ + 1e-10, crossZ = nextZ <= nextX + 1e-10;
            if (crossX) {
                i += stepX;
                nextX += advanceX;
            }
            if (crossZ) {
                j += stepZ;
                nextZ += advanceZ;
            }
            enter = end;
        }
        return null;
    }
    // A stroke's maximum radial influence is evaluated from its polyline, not pointer event count or frame rate.
    plan(path, brush, mask) {
        if (!path.length || path.length > MAX_PATH || mask.length !== this.heights.length || !modes.has(brush.mode) || !Number.isFinite(brush.radius) || brush.radius < 4 || brush.radius > 16 || !Number.isFinite(brush.strength) || brush.strength < .25 || brush.strength > 2 || !Number.isFinite(brush.grade) || Math.abs(brush.grade) > 10 || path.some(p => !this.contains(p[0], p[1])))
            return null;
        const w = this.weights;
        w.fill(0);
        const r = brush.radius;
        for (let s = 0; s < path.length; s++) {
            const a = path[Math.max(0, s - 1)], b = path[s], dx = b[0] - a[0], dz = b[1] - a[1], l = dx * dx + dz * dz;
            const i0 = clamp(Math.ceil((Math.min(a[0], b[0]) - r - this.minX) / STEP), 0, this.width - 1), i1 = clamp(Math.floor((Math.max(a[0], b[0]) + r - this.minX) / STEP), 0, this.width - 1), j0 = clamp(Math.ceil((Math.min(a[1], b[1]) - r - this.minZ) / STEP), 0, this.depth - 1), j1 = clamp(Math.floor((Math.max(a[1], b[1]) + r - this.minZ) / STEP), 0, this.depth - 1);
            for (let j = j0; j <= j1; j++)
                for (let i = i0; i <= i1; i++) {
                    const k = j * this.width + i;
                    if (mask[k])
                        continue;
                    const x = this.minX + i * STEP - a[0], z = this.minZ + j * STEP - a[1], t = l ? clamp((x * dx + z * dz) / l, 0, 1) : 0, d = Math.hypot(x - dx * t, z - dz * t) / r, q = clamp(1 - d, 0, 1);
                    w[k] = Math.max(w[k], q * q * (3 - 2 * q));
                }
        }
        const ids = [], before = [], after = [], h = this.heights, anchor = this.sample(path[0][0], path[0][1]);
        const targets = { Raise: k => h[k] + brush.strength, Lower: k => h[k] - brush.strength, Flatten: () => anchor, Grade: (_k, x) => anchor + (x - path[0][0]) * brush.grade * .01, Smooth: k => (h[k - 1] + h[k + 1] + h[k - this.width] + h[k + this.width]) * .25 };
        for (let k = 0; k < w.length; k++) {
            if (w[k] === 0)
                continue;
            const x = this.minX + (k % this.width) * STEP, alpha = w[k] * (brush.mode === 'Raise' || brush.mode === 'Lower' ? 1 : Math.min(1, brush.strength)), target = targets[brush.mode](k, x), next = Math.fround(clamp(h[k] + (target - h[k]) * alpha, this.original[k] - MAX_DELTA, this.original[k] + MAX_DELTA));
            if (next !== h[k]) {
                ids.push(k);
                before.push(h[k]);
                after.push(next);
            }
        }
        return ids.length ? { indices: Uint32Array.from(ids), before: Float32Array.from(before), after: Float32Array.from(after) } : null;
    }
    // #region Atomic publication and bounded history
    write(change, values) { change.indices.forEach((k, i) => { const old = this.heights[k]; this.editedCount += Number(values[i] !== this.original[k]) - Number(old !== this.original[k]); this.heights[k] = values[i]; this.vertices[k * 7 + 1] = values[i] - .015; }); }
    ranges(indices) { const ranges = []; indices.forEach(k => { const last = ranges[ranges.length - 1]; if (last && k === last.start + last.count)
        last.count++;
    else
        ranges.push({ start: k, count: 1 }); }); return ranges; }
    transact(c, forward, publish) { const next = forward ? c.after : c.before, previous = forward ? c.before : c.after, ranges = this.ranges(c.indices); this.write(c, next); try {
        publish(ranges);
    }
    catch (e) {
        this.write(c, previous);
        try {
            publish(ranges);
        }
        catch { }
        throw e;
    } this.revision++; return true; }
    commit(c, mask, publish) { const n = c.indices.length; if (n === 0 || n !== c.before.length || n !== c.after.length || mask.length !== this.heights.length || c.indices.some((k, i) => k >= this.heights.length || (i > 0 && k <= c.indices[i - 1]) || mask[k] || this.heights[k] !== c.before[i] || !Number.isFinite(c.after[i]) || Math.abs(c.after[i] - this.original[k]) > MAX_DELTA + 1e-6))
        return false; const delta = { indices: c.indices.slice(), before: c.before.slice(), after: c.after.slice() }; this.transact(delta, true, publish); this.undoStack.push(delta); if (this.undoStack.length > HISTORY)
        this.undoStack.shift(); this.redoStack.length = 0; return true; }
    clearHistory() { this.undoStack.length = 0; this.redoStack.length = 0; }
    get canUndo() { return this.undoStack.length > 0; }
    get canRedo() { return this.redoStack.length > 0; }
    undo(mask, publish) { const c = this.undoStack.at(-1); if (!c || c.indices.some(k => mask[k]))
        return false; this.transact(c, false, publish); this.undoStack.pop(); this.redoStack.push(c); return true; }
    redo(mask, publish) { const c = this.redoStack.at(-1); if (!c || c.indices.some(k => mask[k]))
        return false; this.transact(c, true, publish); this.redoStack.pop(); this.undoStack.push(c); return true; }
    retain(previous) { if (this.width !== previous.width || this.depth !== previous.depth || this.original.some((v, i) => v !== previous.original[i]))
        throw Error('Incompatible terrain lattice'); const ids = Uint32Array.from(previous.heights.keys()); this.write({ indices: ids, before: this.original, after: previous.heights }, previous.heights); this.revision = previous.revision + 1; }
    // Chunk-local triangle arrays for the existing Three.js comparison/fallback renderer. Rebuild only dirty chunks.
    batches(ranges) { const nx = Math.ceil((this.width - 1) / CHUNK), nz = Math.ceil((this.depth - 1) / CHUNK), dirty = new Set(); if (!ranges && this.chunks.length > 0)
        return this.chunks; if (this.chunks.length === 0) {
        for (let k = 0; k < nx * nz; k++)
            dirty.add(k);
    }
    else
        ranges.forEach(r => { for (let k = r.start; k < r.start + r.count; k++) {
            const i = k % this.width, j = Math.floor(k / this.width);
            for (const x of [i - 1, i])
                for (const z of [j - 1, j])
                    if (x >= 0 && z >= 0 && x < this.width - 1 && z < this.depth - 1)
                        dirty.add(Math.floor(z / CHUNK) * nx + Math.floor(x / CHUNK));
        } }); dirty.forEach(k => { const i0 = k % nx * CHUNK, j0 = Math.floor(k / nx) * CHUNK, i1 = Math.min(this.width - 1, i0 + CHUNK), j1 = Math.min(this.depth - 1, j0 + CHUNK), out = this.chunks[k]?.vertices ?? new Float32Array((i1 - i0) * (j1 - j0) * 18); let p = 0; for (let j = j0; j < j1; j++)
        for (let i = i0; i < i1; i++) {
            const a = j * this.width + i, b = a + 1, c = a + this.width, d = c + 1;
            for (const v of [a, b, d, a, d, c]) {
                const off = v * 7;
                out[p++] = this.vertices[off];
                out[p++] = this.vertices[off + 1];
                out[p++] = this.vertices[off + 2];
            }
        } this.chunks[k] = { ...this.ground, vertices: out }; }); return this.chunks; }
}
exports.TerrainDocument = TerrainDocument;
// #endregion

}],
"packages/domains/world/TerrainProvider.js":[{},function(require,module,exports){

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProvingGround = void 0;
class ProvingGround {
    constructor() {
        this.limit = 32;
        this.bumps = [8, 18, -12];
    }
    height(x, z) { return this.bumps.reduce((h, at) => { const d = (z - at) / .85; return h + .025 * (1 + Math.cos(Math.PI * Math.max(-1, Math.min(1, d)))) * Math.max(0, Math.min(1, 12 - Math.abs(x))); }, 0); }
}
exports.ProvingGround = ProvingGround;


}],
"packages/domains/world/WorldArchive.js":[{"./RoadDocument":"packages/domains/world/RoadDocument.js","./EnvironmentState":"packages/domains/world/EnvironmentState.js","./PlacementService":"packages/domains/world/PlacementService.js","./InfrastructureDocument":"packages/domains/world/InfrastructureDocument.js"},function(require,module,exports){

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.captureWorld = captureWorld;
exports.restoreWorld = restoreWorld;
const RoadDocument_1 = require("./RoadDocument");
const EnvironmentState_1 = require("./EnvironmentState");
const PlacementService_1 = require("./PlacementService");
const InfrastructureDocument_1 = require("./InfrastructureDocument");
function captureWorld(w, environment, authoring) { if (!w?.spec)
    throw Error('Generate a world before saving'); const f = w.terrainEdit, d = w.roadEdit, i = w.infrastructureEdit; const terrain = []; f?.heights.forEach((v, k) => { if (v !== f.original[k])
    terrain.push([k, v]); }); return { schemaVersion: 2, kind: 'MINIWorld', recipe: w.spec, environment: (0, EnvironmentState_1.validateEnvironment)(environment), authoring, document: w.document?.archive() ?? null, terrain, roads: d?.ids.filter(id => { const p = d.profile(id); return p.bow !== RoadDocument_1.DEFAULT_PROFILE.bow || p.halfWidth !== RoadDocument_1.DEFAULT_PROFILE.halfWidth || (0, RoadDocument_1.deckRise)(p) !== 0; }).map(id => ({ id, profile: d.profile(id) })) ?? [], infrastructure: i?.ids.filter(id => i.profile(id).kind !== 'None').map(id => ({ id, profile: i.profile(id) })) ?? [] }; }
function restoreWorld(raw, create) {
    const a = raw;
    if (!a || a.schemaVersion !== 2 || a.kind !== 'MINIWorld' || !['Automatic', 'Manual', 'Hybrid'].includes(a.authoring) || !Array.isArray(a.terrain) || a.terrain.length > 65535 || !Array.isArray(a.roads) || a.roads.length > 64 || !Array.isArray(a.infrastructure) || a.infrastructure.length > 64)
        throw Error('Invalid world archive');
    const environment = (0, EnvironmentState_1.validateEnvironment)(a.environment), w = create(a.recipe);
    if (!w?.spec || !!w.document !== !!a.document)
        throw Error('Archive topology does not match');
    // Restore entity identities and exact native source triangles; no publication to the live world.
    if (a.document)
        w.document.restoreArchive(a.document);
    if (a.terrain.length) {
        const f = w.editableTerrain?.();
        if (!f)
            throw Error('Unsupported archived terrain');
        let last = -1;
        const ids = [], values = [];
        for (const pair of a.terrain) {
            if (!Array.isArray(pair) || pair.length !== 2 || !Number.isInteger(pair[0]) || pair[0] <= last || pair[0] >= f.heights.length || !Number.isFinite(pair[1]))
                throw Error('Invalid archived terrain delta');
            last = pair[0];
            ids.push(last);
            values.push(pair[1]);
        }
        const indices = Uint32Array.from(ids);
        if (!f.commit({ indices, before: Float32Array.from(ids.map(k => f.original[k])), after: Float32Array.from(values) }, f.fixed, () => { }))
            throw Error('Archived terrain intersects a fixed surface or exceeds bounds');
        f.clearHistory();
    }
    if (a.roads.length) {
        const d = w.editableRoads?.();
        if (!d || new Set(a.roads.map(e => e?.id)).size !== a.roads.length)
            throw Error('Invalid archived road set');
        for (const e of a.roads) {
            if (!e || !e.profile || !d.commit(e.id, e.profile, d.revision, () => true, () => { }))
                throw Error('Invalid archived road profile');
        }
        d.clearHistory();
        w.rebuildRoadGraph?.();
    }
    if (a.infrastructure.length) {
        const d = w.editableInfrastructure?.();
        if (!d || new Set(a.infrastructure.map(e => e?.id)).size !== a.infrastructure.length)
            throw Error('Invalid archived infrastructure set');
        for (const e of a.infrastructure) {
            if (!e || !e.profile)
                throw Error('Invalid infrastructure profile');
            const c = d.plan([e.id], e.profile, () => true);
            if (!c || !d.commit(c, () => true, () => { }))
                throw Error('Invalid archived infrastructure profile');
        }
        d.clearHistory();
    }
    // Validate support and native scenery of placed assets after terrain, roads and fixtures are restored.
    if (w.document && w.editableRoads) {
        const roads = w.editableRoads(), index = new InfrastructureDocument_1.SceneryClearanceIndex(roads.staticBase.concat(w.infrastructureEdit?.batches() ?? []));
        for (const { entity, bounds } of w.document.snapshot()) {
            const source = a.document.assets.find(s => s.key === entity.asset);
            if (!source?.placement)
                continue;
            const support = (0, PlacementService_1.supportFootprint)(w, bounds);
            if (!support || Math.abs(bounds.min[1] - support.hi) > .055 || index.blocked(bounds))
                throw Error('Archived placed asset has invalid support or scenery overlap');
        }
    }
    if (w.document) {
        w.obstacles = w.document.obstacles().concat(w.infrastructureEdit?.obstacles() ?? []);
        w.batches = w.document.base.concat(w.document.batches());
    }
    return { world: w, environment, authoring: a.authoring };
}
// #endregion

}],
"packages/domains/world/WorldDocument.js":[{"./GenerationCoordinator":"packages/domains/world/GenerationCoordinator.js"},function(require,module,exports){

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorldDocument = exports.EntityCapture = void 0;
exports.rayBounds = rayBounds;
const GenerationCoordinator_1 = require("./GenerationCoordinator");
const MAX_ENTITIES = 128, HISTORY = 64, MAX_AUTHORED_TRIANGLES = 200000;
const copyVec = (v) => [v[0], v[1], v[2]];
const freezeTransform = (t) => Object.freeze({ position: Object.freeze(copyVec(t.position)), rotation: Object.freeze(copyVec(t.rotation)), scale: Object.freeze(copyVec(t.scale)) });
const entity = (id, asset, t) => Object.freeze({ id, asset, transform: freezeTransform(t) });
const identity = (p) => ({ position: p, rotation: [0, 0, 0], scale: [1, 1, 1] });
const finite = (t) => [t.position, t.rotation, t.scale].every(v => v.length === 3 && v.every(Number.isFinite)) && t.scale.every(v => v >= .1 && v <= 5) && t.position.every(v => Math.abs(v) <= 512) && t.rotation.every(v => Math.abs(v) <= 360000);
const boundsOf = (batches) => { const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity]; batches.forEach(b => { for (let i = 0; i < b.vertices.length; i += 3) {
    for (let a = 0; a < 3; a++) {
        const v = b.vertices[i + a];
        min[a] = Math.min(min[a], v);
        max[a] = Math.max(max[a], v);
    }
} }); return { min: min, max: max }; };
// The existing generators retain their original batching order. Capture only the exact
// ranges emitted during each building's generation, including trim, windows and foundation.
class EntityCapture {
    start = new Map();
    items = [];
    begin(groups) { this.start.clear(); groups.forEach((g, k) => this.start.set(k, g.data.length)); }
    end(groups, id, x, z) { const spans = []; groups.forEach((g, key) => { const start = this.start.get(key) ?? 0; if (g.data.length > start)
        spans.push({ key, start, end: g.data.length }); }); this.items.push({ id, x, z, spans }); }
    finish(groups, batches, limit, road) { const keys = Array.from(groups.keys()), byKey = new Map(keys.map((k, i) => [k, batches[i]])); const spans = new Map(); const assets = this.items.map(c => { const parts = c.spans.map(s => { const b = byKey.get(s.key); const list = spans.get(s.key) ?? []; list.push(s); spans.set(s.key, list); return { ...b, vertices: b.vertices.slice(s.start, s.end) }; }); const bounds = boundsOf(parts); return { id: c.id, origin: [c.x, bounds.min[1], c.z], bounds, batches: parts }; }); const base = keys.map(k => { const b = byKey.get(k), ranges = spans.get(k) ?? []; const total = ranges.reduce((n, s) => n + s.end - s.start, 0); const v = new Float32Array(b.vertices.length - total); let from = 0, to = 0; ranges.forEach(s => { const part = b.vertices.subarray(from, s.start); v.set(part, to); to += part.length; from = s.end; }); v.set(b.vertices.subarray(from), to); return { ...b, vertices: v }; }).filter(b => b.vertices.length); return new WorldDocument(base, assets, limit, road); }
}
exports.EntityCapture = EntityCapture;
// #endregion
// #region Transform math and transaction publication
function matrix(t) { const [x, y, z] = t.rotation.map(v => v * Math.PI / 180), [a, b, c] = t.scale; const cx = Math.cos(x), sx = Math.sin(x), cy = Math.cos(y), sy = Math.sin(y), cz = Math.cos(z), sz = Math.sin(z); return [cy * cz * a, (sx * sy * cz + cx * sz) * a, (-cx * sy * cz + sx * sz) * a, -cy * sz * b, (-sx * sy * sz + cx * cz) * b, (cx * sy * sz + sx * cz) * b, sy * c, -sx * cy * c, cx * cy * c]; }
function transformed(asset, t) { const p = t.position, o = asset.origin, m = matrix(t); return asset.batches.map(b => { const v = b.vertices, out = new Float32Array(v.length); for (let i = 0; i < v.length; i += 3) {
    const x = v[i] - o[0], y = v[i + 1] - o[1], z = v[i + 2] - o[2];
    out[i] = p[0] + m[0] * x + m[3] * y + m[6] * z;
    out[i + 1] = p[1] + m[1] * x + m[4] * y + m[7] * z;
    out[i + 2] = p[2] + m[2] * x + m[5] * y + m[8] * z;
} return { ...b, vertices: out }; }); }
const overlap = (a, b) => a.min[0] < b.max[0] && a.max[0] > b.min[0] && a.min[2] < b.max[2] && a.max[2] > b.min[2];
function rayBounds(o, d, b) { let near = 0, far = Infinity; for (let i = 0; i < 3; i++) {
    if (Math.abs(d[i]) < 1e-9) {
        if (o[i] < b.min[i] || o[i] > b.max[i])
            return Infinity;
        continue;
    }
    const a = (b.min[i] - o[i]) / d[i], z = (b.max[i] - o[i]) / d[i];
    near = Math.max(near, Math.min(a, z));
    far = Math.min(far, Math.max(a, z));
    if (near > far)
        return Infinity;
} return near; }
// Exact triangle narrow phase, after cheap entity bounds. Runs only on selection.
function rayMesh(o, d, batches, maximum) { let best = maximum; for (const { vertices: v } of batches) {
    for (let i = 0; i < v.length; i += 9) {
        const ax = v[i], ay = v[i + 1], az = v[i + 2], ex = v[i + 3] - ax, ey = v[i + 4] - ay, ez = v[i + 5] - az, fx = v[i + 6] - ax, fy = v[i + 7] - ay, fz = v[i + 8] - az;
        const px = d[1] * fz - d[2] * fy, py = d[2] * fx - d[0] * fz, pz = d[0] * fy - d[1] * fx, det = ex * px + ey * py + ez * pz;
        if (Math.abs(det) < 1e-9)
            continue;
        const tx = o[0] - ax, ty = o[1] - ay, tz = o[2] - az, inv = 1 / det, u = (tx * px + ty * py + tz * pz) * inv;
        if (u < 0 || u > 1)
            continue;
        const qx = ty * ez - tz * ey, qy = tz * ex - tx * ez, qz = tx * ey - ty * ex, vv = (d[0] * qx + d[1] * qy + d[2] * qz) * inv;
        if (vv < 0 || u + vv > 1)
            continue;
        const t = (fx * qx + fy * qy + fz * qz) * inv;
        if (t >= 0 && t < best)
            best = t;
    }
} return best; }
class WorldDocument {
    limit;
    road;
    base;
    placementGuard;
    assets;
    records = new Map();
    compiled = new Map();
    undoStack = [];
    redoStack = [];
    serial = 0;
    generated = new Map();
    protectedRegions = new Set();
    regionCache;
    revision = 0;
    selection = null;
    selectionRevision = 0;
    constructor(base, assets, limit, road) {
        this.limit = limit;
        this.road = road;
        this.base = base;
        this.assets = new Map(assets.map(a => [a.id, a]));
        assets.forEach(a => { this.records.set(a.id, entity(a.id, a.id, identity(a.origin))); this.compiled.set(a.id, { batches: a.batches, bounds: a.bounds }); });
        this.generated = new Map(this.records);
    }
    get size() { return this.records.size; }
    get selected() { return this.selection ? this.records.get(this.selection) ?? null : null; }
    get canUndo() { return this.undoStack.length > 0; }
    get canRedo() { return this.redoStack.length > 0; }
    select(id) { const next = id && this.records.has(id) ? id : null; if (next !== this.selection) {
        this.selection = next;
        this.selectionRevision++;
    } return this.selected; }
    pick(origin, direction) { let best = Infinity, id = null; this.compiled.forEach((v, k) => { const broad = rayBounds(origin, direction, v.bounds); if (broad >= best)
        return; const hit = rayMesh(origin, direction, v.batches, best); if (hit < best) {
        best = hit;
        id = k;
    } }); return this.select(id); }
    snapshot() { return Array.from(this.records.values(), e => ({ entity: e, bounds: this.compiled.get(e.id).bounds })); }
    batches() { return Array.from(this.compiled.values()).flatMap(v => v.batches); }
    obstacles() { return Array.from(this.compiled.values(), ({ bounds: b }) => ({ x: (b.min[0] + b.max[0]) / 2, z: (b.min[2] + b.max[2]) / 2, hx: (b.max[0] - b.min[0]) / 2, hz: (b.max[2] - b.min[2]) / 2 })); }
    // #region Versioned native geometry checkpoint (candidate-only restore)
    archive() { const used = new Set([...this.generated.values(), ...this.records.values()].map(e => e.asset)); return { serial: this.serial, generated: Array.from(this.generated.values()), entities: Array.from(this.records.values()), protectedRegions: Array.from(this.protectedRegions).sort(), assets: Array.from(used, key => { const a = this.assets.get(key); return { key, id: a.id, placement: a.placement, origin: a.origin, batches: a.batches.map(b => ({ color: b.color, surface: b.surface, vertices: Array.from(b.vertices) })) }; }) }; }
    restoreArchive(raw) {
        const data = raw;
        const arr = (v, max) => Array.isArray(v) && v.length <= max;
        const key = (v) => typeof v === 'string' && v.length > 0 && v.length <= 180 && /^[A-Za-z0-9:._-]+$/.test(v);
        const vector = (v) => Array.isArray(v) && v.length === 3 && v.every(n => typeof n === 'number' && Number.isFinite(n) && Math.abs(n) <= 4096);
        if (!data || !Number.isSafeInteger(data.serial) || data.serial < 0 || data.serial > 1e9 || !arr(data.assets, 256) || !arr(data.generated, 128) || !arr(data.entities, 128) || !arr(data.protectedRegions, 64))
            throw Error('Invalid entity checkpoint');
        const assets = new Map();
        let floats = 0;
        for (const a of data.assets) {
            if (!a || !key(a.key) || assets.has(a.key) || !key(a.id) || !vector(a.origin) || !arr(a.batches, 512) || !a.batches.length || a.placement !== undefined && !['Buildings', 'Vegetation', 'Props', 'Lights', 'Roads'].includes(a.placement))
                throw Error('Invalid archived asset');
            const batches = a.batches.map(b => { if (!b || !Array.isArray(b.color) || b.color.length !== 3 || b.color.some(n => !Number.isFinite(n) || n < 0 || n > 1) || b.surface !== undefined && !['Plain', 'Asphalt', 'Concrete', 'Water', 'Grass', 'Facade', 'Glass', 'Bark', 'Foliage'].includes(b.surface) || !Array.isArray(b.vertices) || !b.vertices.length || b.vertices.length % 9 || b.vertices.length > 1800000 || (floats += b.vertices.length) > 3600000 || b.vertices.some(n => !Number.isFinite(n) || Math.abs(n) > 4096))
                throw Error('Invalid archived triangle data'); return { color: b.color.slice(), surface: b.surface, vertices: Float32Array.from(b.vertices) }; });
            assets.set(a.key, { id: a.id, placement: a.placement, origin: copyVec(a.origin), bounds: boundsOf(batches), batches });
        }
        const read = (list) => { const map = new Map(); for (const e of list) {
            if (!e || !key(e.id) || map.has(e.id) || !key(e.asset) || !assets.has(e.asset) || !e.transform || !vector(e.transform.position) || !vector(e.transform.rotation) || !vector(e.transform.scale) || !finite(e.transform))
                throw Error('Invalid archived entity');
            map.set(e.id, entity(e.id, e.asset, e.transform));
        } return map; };
        const generated = read(data.generated), records = read(data.entities);
        if (generated.size !== this.generated.size || Array.from(generated.keys()).some(id => !this.generated.has(id)))
            throw Error('Archived generated identity mismatch');
        const compiled = new Map();
        let authored = 0;
        records.forEach(e => { const a = assets.get(e.asset); const batches = transformed(a, e.transform), bounds = boundsOf(batches); if (bounds.min[0] < -this.limit || bounds.max[0] > this.limit || bounds.min[2] < -this.limit || bounds.max[2] > this.limit)
            throw Error('Entity outside world'); if (a.placement)
            authored += batches.reduce((n, b) => n + b.vertices.length / 9, 0); compiled.set(e.id, { batches, bounds }); });
        if (authored > MAX_AUTHORED_TRIANGLES)
            throw Error('Authored geometry budget exceeded');
        // Preserve source baseline overlaps; reject newly authored overlaps and road incursions.
        records.forEach(e => { const original = generated.get(e.id), unchanged = original && original.asset === e.asset && JSON.stringify(original.transform) === JSON.stringify(e.transform); if (unchanged)
            return; const b = compiled.get(e.id).bounds; if (this.road(b) || Array.from(compiled.entries()).some(([id, c]) => id !== e.id && overlap(b, c.bounds)))
            throw Error('Archived edit conflicts with roads or another entity'); });
        const regions = new Set();
        for (const r of data.protectedRegions) {
            if (typeof r !== 'string' || !/^R:-?[0-9]{1,2}:-?[0-9]{1,2}$/.test(r) || regions.has(r))
                throw Error('Invalid protection region');
            regions.add(r);
        }
        const maxSerial = Array.from(records.keys()).reduce((n, id) => id.startsWith('authored:') ? Math.max(n, Number(id.slice(9)) + 1) : n, 0);
        if (!Number.isSafeInteger(maxSerial) || data.serial < maxSerial)
            throw Error('Invalid entity serial');
        this.assets = assets;
        this.generated = generated;
        this.records = records;
        this.compiled = compiled;
        this.protectedRegions = regions;
        this.serial = data.serial;
        this.undoStack = [];
        this.redoStack = [];
        this.selection = null;
        this.selectionRevision++;
        this.revision++;
        this.regionCache = undefined;
    }
    // Reuse unchanged entity batch identities when building the native packed cache.
    renderEntries() { return Array.from(this.compiled, ([id, v]) => { const e = this.records.get(id); return { id, batches: v.batches, asset: this.assets.get(e.asset), transform: e.transform }; }); }
    instanceMatrix(asset, t, out, offset) { const m = matrix(t), o = asset.origin, p = t.position; out.set([m[0], m[1], m[2], 0, m[3], m[4], m[5], 0, m[6], m[7], m[8], 0, p[0] - m[0] * o[0] - m[3] * o[1] - m[6] * o[2], p[1] - m[1] * o[0] - m[4] * o[1] - m[7] * o[2], p[2] - m[2] * o[0] - m[5] * o[1] - m[8] * o[2], 1], offset); }
    // #endregion
    // Atomic document publication: roll back bounded records/history on a host publication error.
    transact(operation, publish) { const checkpoint = { assets: new Map(this.assets), records: new Map(this.records), compiled: new Map(this.compiled), undo: this.undoStack.slice(), redo: this.redoStack.slice(), serial: this.serial, revision: this.revision, selection: this.selection, selectionRevision: this.selectionRevision }; try {
        if (!operation(this)) {
            this.restoreCheckpoint(checkpoint);
            return false;
        }
        publish(this);
        return true;
    }
    catch (error) {
        this.restoreCheckpoint(checkpoint);
        throw error;
    } }
    restoreCheckpoint(c) { this.assets = c.assets; this.records = c.records; this.compiled = c.compiled; this.undoStack = c.undo; this.redoStack = c.redo; this.serial = c.serial; this.revision = c.revision; this.selection = c.selection; this.selectionRevision = c.selectionRevision; this.regionCache = undefined; }
    setPlacementGuard(guard) { this.placementGuard = guard; }
    previewAsset(asset, t) { if (!finite(t))
        return null; return boundsOf(transformed(asset, t)); }
    get authoredTriangles() { let n = 0; this.records.forEach(e => { const a = this.assets.get(e.asset); if (a?.placement)
        n += a.batches.reduce((s, b) => s + b.vertices.length / 9, 0); }); return n; }
    canPlace(asset, t) { const b = this.previewAsset(asset, t); return !!b && this.size < MAX_ENTITIES && this.authoredTriangles + asset.batches.reduce((n, b) => n + b.vertices.length / 9, 0) <= MAX_AUTHORED_TRIANGLES && this.allowed('', b) && (!this.placementGuard || this.placementGuard(b, '')); }
    placeMany(items) { if (!items.length || this.size + items.length > MAX_ENTITIES)
        return false; const applied = []; for (const item of items) {
        if (!this.canPlace(item.asset, item.transform))
            return false;
        const a = item.asset;
        if (!this.assets.has(a.id) && this.assets.size >= 256)
            return false;
        this.assets.set(a.id, a);
        const id = 'authored:' + this.serial++;
        const d = { before: null, after: entity(id, a.id, item.transform) };
        if (!this.apply(d, true))
            return false;
        applied.push(d);
    } if (!applied.length)
        return false; this.undoStack.push(applied); if (this.undoStack.length > HISTORY)
        this.undoStack.shift(); this.redoStack.length = 0; return true; }
    // #region Hybrid generation: immutable retained source geometry and region locks
    regions() { if (this.regionCache?.revision === this.revision)
        return this.regionCache; const counts = new Map(), ids = new Set(); this.generated.forEach(e => { const r = (0, GenerationCoordinator_1.regionAt)(e.transform.position[0], e.transform.position[2]); counts.set(r, (counts.get(r) ?? 0) + 1); ids.add(r); }); this.records.forEach(e => ids.add((0, GenerationCoordinator_1.regionAt)(e.transform.position[0], e.transform.position[2]))); return this.regionCache = { revision: this.revision, ids: Array.from(ids).sort(), counts }; }
    regionIds() { return this.regions().ids; }
    regionSourceCount(region) { return this.regions().counts.get(region) ?? 0; }
    regionLocked(region) { return this.protectedRegions.has(region); }
    setRegionProtection(region, protection) { if (!this.regionIds().includes(region))
        return false; const old = this.regionLocked(region); if (old === (protection === 'Protected'))
        return true; protection === 'Protected' ? this.protectedRegions.add(region) : this.protectedRegions.delete(region); this.revision++; return true; }
    changed(id) { const a = this.generated.get(id), b = this.records.get(id); return !a || !b || a.asset !== b.asset || JSON.stringify(a.transform) !== JSON.stringify(b.transform); }
    get overrideCount() { return Array.from(new Set([...this.generated.keys(), ...this.records.keys()])).filter(id => this.changed(id)).length; }
    get protectedCount() { return this.protectedRegions.size; }
    /** Merge into a freshly generated candidate, never mutate the committed document. */
    retainFrom(previous, scope, mode) {
        const ids = new Set([...previous.generated.keys(), ...previous.records.keys()]);
        const retained = new Set();
        const region = (e) => e ? (0, GenerationCoordinator_1.regionAt)(e.transform.position[0], e.transform.position[2]) : undefined;
        ids.forEach(id => { const original = previous.generated.get(id), current = previous.records.get(id); const source = region(original ?? current), destination = region(current); const outside = scope !== undefined && source !== scope; const locked = (source !== undefined && previous.regionLocked(source)) || (destination !== undefined && previous.regionLocked(destination)); if (outside || (locked && (scope !== undefined || mode === 'Hybrid')) || (mode === 'Hybrid' && previous.changed(id)))
            retained.add(id); });
        // Preserve the source parcel baseline first, so unchanged protected geometry is not mistaken for an edit.
        retained.forEach(id => { const base = previous.generated.get(id); if (base) {
            this.generated.set(id, base);
            this.assets.set(base.asset, previous.assets.get(base.asset));
        }
        else
            this.generated.delete(id); this.records.delete(id); this.compiled.delete(id); });
        retained.forEach(id => { const e = previous.records.get(id); if (!e)
            return; const source = previous.assets.get(e.asset); let key = e.asset; if (this.assets.has(key) && this.assets.get(key) !== source) {
            key = 'retained:' + id;
        } this.assets.set(key, source); const record = key === e.asset ? e : entity(id, key, e.transform); this.records.set(id, record); this.compiled.set(id, previous.compiled.get(id)); });
        if (this.size > MAX_ENTITIES)
            throw Error('Hybrid entity capacity exceeded');
        // Reject newly introduced overlaps with retained entities. Existing baseline intersections are not changed by this pass.
        retained.forEach(id => { const current = this.compiled.get(id), old = previous.compiled.get(id); if (!current || !old)
            return; this.compiled.forEach((other, key) => { if (key === id || retained.has(key) || !overlap(current.bounds, other.bounds))
            return; const prior = previous.compiled.get(key); if (!prior || !overlap(old.bounds, prior.bounds))
            throw Error('Regeneration conflicts with protected object ' + id); }); });
        this.protectedRegions = new Set(previous.protectedRegions);
        this.serial = previous.serial;
        this.revision = previous.revision + 1;
        this.select(previous.selection);
        // Keep only referenced source assets; generation is a new history boundary.
        const used = new Set([...this.generated.values(), ...this.records.values()].map(e => e.asset));
        this.assets.forEach((_, key) => { if (!used.has(key))
            this.assets.delete(key); });
        return { retained: retained.size, overrides: this.overrideCount, protectedRegions: this.protectedCount };
    }
    // #endregion
    compile(e) { const asset = this.assets.get(e.asset); const batches = transformed(asset, e.transform); return { batches, bounds: boundsOf(batches) }; }
    allowed(id, b) { return b.min[0] >= -this.limit && b.max[0] <= this.limit && b.min[2] >= -this.limit && b.max[2] <= this.limit && !this.road(b) && !Array.from(this.compiled.entries()).some(([k, v]) => k !== id && overlap(v.bounds, b)); }
    apply(d, validate) { const id = (d.after ?? d.before).id; if (d.after) {
        if (!finite(d.after.transform))
            return false;
        const c = this.compile(d.after);
        if (validate && (!this.allowed(id, c.bounds) || this.assets.get(d.after.asset)?.placement && this.placementGuard && !this.placementGuard(c.bounds, id)))
            return false;
        this.records.set(id, d.after);
        this.compiled.set(id, c);
        this.select(id);
    }
    else {
        this.records.delete(id);
        this.compiled.delete(id);
        this.select(null);
    } this.revision++; return true; }
    commit(d, validate = true) { if (!this.apply(d, validate))
        return false; this.undoStack.push([d]); if (this.undoStack.length > HISTORY)
        this.undoStack.shift(); this.redoStack.length = 0; return true; }
    transform(id, t) { const before = this.records.get(id); return before ? this.commit({ before, after: entity(id, before.asset, t) }) : false; }
    reset() { const e = this.selected; return e ? this.transform(e.id, identity(this.assets.get(e.asset).origin)) : false; }
    remove() { const before = this.selected; return before ? this.commit({ before, after: null }) : false; }
    removePlacedVegetation(x, z, radius) { const edits = Array.from(this.records.values()).filter(e => this.assets.get(e.asset)?.placement === 'Vegetation' && Math.hypot(e.transform.position[0] - x, e.transform.position[2] - z) <= radius && !this.regionLocked((0, GenerationCoordinator_1.regionAt)(e.transform.position[0], e.transform.position[2]))).map(before => ({ before, after: null })); if (!edits.length)
        return false; edits.forEach(d => this.apply(d, false)); this.undoStack.push(edits); if (this.undoStack.length > HISTORY)
        this.undoStack.shift(); this.redoStack.length = 0; return true; }
    duplicate(height) { const e = this.selected; if (!e || this.size >= MAX_ENTITIES)
        return false; const b = this.compiled.get(e.id).bounds, dx = b.max[0] - b.min[0] + 1, dz = b.max[2] - b.min[2] + 1; const p = e.transform.position; const id = 'authored:' + this.serial; if (this.assets.get(e.asset)?.placement && this.authoredTriangles + this.assets.get(e.asset).batches.reduce((n, b) => n + b.vertices.length / 9, 0) > MAX_AUTHORED_TRIANGLES)
        return false; const candidates = []; for (let ring = 1; ring <= 5; ring++) {
        for (const [x, z] of [[ring, 0], [-ring, 0], [0, ring], [0, -ring], [ring, ring], [-ring, ring], [ring, -ring], [-ring, -ring]]) {
            const nx = p[0] + x * dx, nz = p[2] + z * dz;
            const y = height ? p[1] + height(nx, nz) - height(p[0], p[2]) : p[1];
            candidates.push([nx, y, nz]);
        }
    } const ok = candidates.some(position => this.commit({ before: null, after: entity(id, e.asset, { ...e.transform, position }) })); if (ok)
        this.serial++; return ok; }
    ground(height) { const e = this.selected; if (!e)
        return false; const b = this.compiled.get(e.id).bounds, p = e.transform.position; const y = Math.max(...[b.min[0], b.max[0]].flatMap(x => [b.min[2], b.max[2]].map(z => height(x, z)))); return this.transform(e.id, { ...e.transform, position: [p[0], p[1] + y - b.min[1], p[2]] }); }
    // Revalidate history against current occupancy and surface support. Baseline overlaps are allowed only if both original entities overlapped.
    historyAllowed(delta) {
        const e = delta.after ?? delta.before;
        if (!e)
            return false;
        const prior = this.compiled.get(e.id)?.bounds;
        const target = delta.after ? this.compile(delta.after).bounds : null;
        const locked = (b) => { for (let x = Math.floor(b.min[0] / 32); x <= Math.floor(b.max[0] / 32); x++)
            for (let z = Math.floor(b.min[2] / 32); z <= Math.floor(b.max[2] / 32); z++)
                if (this.regionLocked((0, GenerationCoordinator_1.regionAt)(x * 32, z * 32)))
                    return true; return false; };
        if (prior && locked(prior) || target && locked(target))
            return false;
        if (!target || !delta.after)
            return true;
        const original = this.generated.get(e.id), isOriginal = !!original && original.asset === e.asset && JSON.stringify(original.transform) === JSON.stringify(delta.after.transform);
        if (!isOriginal && !this.allowed(e.id, target))
            return false;
        if (isOriginal && Array.from(this.compiled.entries()).some(([id, c]) => { if (id === e.id || !overlap(c.bounds, target))
            return false; const other = this.generated.get(id); return !other || !overlap(this.compile(other).bounds, target); }))
            return false;
        return !(this.assets.get(e.asset)?.placement && this.placementGuard && !this.placementGuard(target, e.id));
    }
    undo() { const d = this.undoStack.at(-1); if (!d)
        return false; const reverse = d.slice().reverse().map(e => ({ before: e.after, after: e.before })); return this.transact(() => { if (!reverse.every(e => this.historyAllowed(e) && this.apply(e, false)))
        return false; this.undoStack.pop(); this.redoStack.push(d); return true; }, () => { }); }
    redo() { const d = this.redoStack.at(-1); if (!d)
        return false; return this.transact(() => { if (!d.every(e => this.historyAllowed(e) && this.apply(e, false)))
        return false; this.redoStack.pop(); this.undoStack.push(d); return true; }, () => { }); }
}
exports.WorldDocument = WorldDocument;
// #endregion

}]
};
const cache=new Map();
function load(id){if(cache.has(id))return cache.get(id).exports;const entry=modules[id];if(!entry)throw Error('Unknown module '+id);const m={exports:{}};cache.set(id,m);try{entry[1](s=>{if(!Object.hasOwn(entry[0],s))throw Error('Unmapped require '+s);return load(entry[0][s]);},m,m.exports);return m.exports;}catch(e){cache.delete(id);throw e;}}
const api=load('dist/index.js');
export const {StudioApplication,DeveloperAccessController,PersistenceService,STORAGE_KEY,decodeArchive,renderRevisions}=api;
