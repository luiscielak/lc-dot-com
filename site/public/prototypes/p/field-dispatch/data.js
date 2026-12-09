/* Field Dispatch prototype data.
   SOURCE = from Luis's case study (site copy, older live page, the app recording, the heatmap / job-detail images).
   FILL   = filled in for the prototype (names, places on the map, times, counts). Listed in README "Gaps".
   Customer names, phone numbers and addresses in the source recording are real people, so none of them are reused here.

   Map: real WGS84 coordinates for the Philadelphia western suburbs.
   Job pins sit a short walk from each town center (FILL offsets) so same-town jobs do not stack.
   Depot is the real MSS headquarters at 211 Commerce Drive, Montgomeryville, PA 18936 (Nominatim).
   Driving geometries and durations were fetched once from the public OSRM demo server
   (router.project-osrm.org) and stored here — no live routing at runtime.
   Towns named in the brief (King of Prussia, Wayne, Bryn Mawr, Norristown, Berwyn, Media)
   plus neighbouring jobs (Blue Bell, Conshohocken, Malvern) and HQ. */
window.FD = {
  day: 'Tue, May 7',                       // SOURCE: recording shows a 5/7 job (year dropped)
  clockStart: [9, 41, 0],                  // FILL
  bounds: {
  "west": -75.545,
  "south": 39.9,
  "east": -75.175,
  "north": 40.255
},
  miniBounds: {
  "west": -75.433564,
  "east": -75.183946,
  "south": 40.000355,
  "north": 40.263114
},
  towns: [
  {
    "n": "Malvern",
    "lng": -75.513896,
    "lat": 40.036202
  },
  {
    "n": "Berwyn",
    "lng": -75.442132,
    "lat": 40.04777
  },
  {
    "n": "Wayne",
    "lng": -75.397588,
    "lat": 40.040472,
    "src": true
  },
  {
    "n": "King of Prussia",
    "lng": -75.385133,
    "lat": 40.094763
  },
  {
    "n": "Norristown",
    "lng": -75.344646,
    "lat": 40.114602
  },
  {
    "n": "Blue Bell",
    "lng": -75.272781,
    "lat": 40.147809
  },
  {
    "n": "Conshohocken",
    "lng": -75.30625,
    "lat": 40.073884
  },
  {
    "n": "Bryn Mawr",
    "lng": -75.317341,
    "lat": 40.023825
  },
  {
    "n": "Media",
    "lng": -75.387693,
    "lat": 39.916778
  },
  {
    "n": "Philadelphia",
    "lng": -75.163604,
    "lat": 39.952392
  }
],
  depot: {
  "lng": -75.224332,
  "lat": 40.230888,
  "label": "MSS HQ",
  "place": "Montgomeryville",
    "ll": [-75.224332, 40.230888]
},
  routes: {
  "ao": {
    "coords": [
      [
        -75.224415,
        40.230937
      ],
      [
        -75.223971,
        40.231379
      ],
      [
        -75.223946,
        40.231848
      ],
      [
        -75.226081,
        40.233114
      ],
      [
        -75.234007,
        40.225207
      ],
      [
        -75.225079,
        40.210832
      ],
      [
        -75.22408,
        40.19934
      ],
      [
        -75.224137,
        40.192043
      ],
      [
        -75.224662,
        40.190405
      ],
      [
        -75.22738,
        40.186787
      ],
      [
        -75.227835,
        40.185182
      ],
      [
        -75.241463,
        40.171672
      ],
      [
        -75.244198,
        40.171074
      ],
      [
        -75.247541,
        40.169433
      ],
      [
        -75.250256,
        40.169302
      ],
      [
        -75.252487,
        40.168356
      ],
      [
        -75.257016,
        40.163682
      ],
      [
        -75.257712,
        40.161698
      ],
      [
        -75.258252,
        40.160977
      ],
      [
        -75.265611,
        40.153863
      ],
      [
        -75.266867,
        40.151022
      ],
      [
        -75.273889,
        40.144018
      ],
      [
        -75.273002,
        40.141676
      ],
      [
        -75.270672,
        40.139497
      ],
      [
        -75.271182,
        40.138359
      ],
      [
        -75.275231,
        40.134198
      ],
      [
        -75.278295,
        40.131951
      ],
      [
        -75.288662,
        40.121909
      ],
      [
        -75.287751,
        40.120858
      ],
      [
        -75.286329,
        40.118351
      ],
      [
        -75.285219,
        40.111596
      ],
      [
        -75.284629,
        40.110312
      ],
      [
        -75.284741,
        40.109809
      ],
      [
        -75.28768,
        40.108126
      ],
      [
        -75.289682,
        40.105144
      ],
      [
        -75.290759,
        40.101784
      ],
      [
        -75.292037,
        40.100376
      ],
      [
        -75.293742,
        40.099683
      ],
      [
        -75.297438,
        40.099063
      ],
      [
        -75.30009,
        40.098078
      ],
      [
        -75.30477,
        40.094524
      ],
      [
        -75.308974,
        40.089661
      ],
      [
        -75.310276,
        40.085307
      ],
      [
        -75.311747,
        40.082913
      ],
      [
        -75.313064,
        40.081711
      ],
      [
        -75.320603,
        40.076657
      ],
      [
        -75.321778,
        40.075514
      ],
      [
        -75.322378,
        40.0745
      ],
      [
        -75.322575,
        40.073299
      ],
      [
        -75.321424,
        40.065826
      ],
      [
        -75.321897,
        40.063909
      ],
      [
        -75.323142,
        40.061991
      ],
      [
        -75.32606,
        40.059823
      ],
      [
        -75.341715,
        40.053181
      ],
      [
        -75.344993,
        40.05119
      ],
      [
        -75.347957,
        40.04802
      ],
      [
        -75.352782,
        40.039194
      ],
      [
        -75.353933,
        40.037977
      ],
      [
        -75.357,
        40.036244
      ],
      [
        -75.357749,
        40.035966
      ],
      [
        -75.358619,
        40.036045
      ],
      [
        -75.359199,
        40.036498
      ],
      [
        -75.359521,
        40.037535
      ],
      [
        -75.361454,
        40.037957
      ],
      [
        -75.365683,
        40.039515
      ],
      [
        -75.366572,
        40.036166
      ],
      [
        -75.366189,
        40.032769
      ],
      [
        -75.366476,
        40.030355
      ],
      [
        -75.373638,
        40.032508
      ],
      [
        -75.374946,
        40.03321
      ],
      [
        -75.376379,
        40.033101
      ],
      [
        -75.379856,
        40.034115
      ],
      [
        -75.38179,
        40.034261
      ],
      [
        -75.384659,
        40.035743
      ],
      [
        -75.392485,
        40.032455
      ],
      [
        -75.393046,
        40.03188
      ],
      [
        -75.393564,
        40.031913
      ],
      [
        -75.393244,
        40.032728
      ],
      [
        -75.392142,
        40.032945
      ],
      [
        -75.391831,
        40.033322
      ],
      [
        -75.3934,
        40.033954
      ]
    ],
    "meters": 32790.8,
    "seconds": 2335.6
  },
  "mb": {
    "coords": [
      [
        -75.317365,
        40.023793
      ],
      [
        -75.315121,
        40.023019
      ],
      [
        -75.314242,
        40.02388
      ],
      [
        -75.311821,
        40.024517
      ],
      [
        -75.307009,
        40.028478
      ],
      [
        -75.305597,
        40.029227
      ],
      [
        -75.304703,
        40.030719
      ],
      [
        -75.302569,
        40.032783
      ],
      [
        -75.30171,
        40.035288
      ],
      [
        -75.301788,
        40.035867
      ],
      [
        -75.303464,
        40.038502
      ],
      [
        -75.312138,
        40.050832
      ],
      [
        -75.311343,
        40.051501
      ],
      [
        -75.304523,
        40.054653
      ],
      [
        -75.301102,
        40.058139
      ],
      [
        -75.303319,
        40.060541
      ],
      [
        -75.306362,
        40.063203
      ],
      [
        -75.307376,
        40.067828
      ],
      [
        -75.308847,
        40.068316
      ],
      [
        -75.310561,
        40.068047
      ],
      [
        -75.311236,
        40.068807
      ],
      [
        -75.303823,
        40.076356
      ],
      [
        -75.304428,
        40.076703
      ]
    ],
    "meters": 8060,
    "seconds": 707.7
  },
  "sp": {
    "coords": [
      [
        -75.513953,
        40.036276
      ],
      [
        -75.512745,
        40.03677
      ],
      [
        -75.509624,
        40.037313
      ],
      [
        -75.501507,
        40.040235
      ],
      [
        -75.495286,
        40.041653
      ],
      [
        -75.460984,
        40.042657
      ],
      [
        -75.461054,
        40.043507
      ],
      [
        -75.460824,
        40.043833
      ],
      [
        -75.453071,
        40.04539
      ],
      [
        -75.453258,
        40.04616
      ],
      [
        -75.451907,
        40.046976
      ],
      [
        -75.445457,
        40.049563
      ],
      [
        -75.446864,
        40.05145
      ]
    ],
    "meters": 6567.7,
    "seconds": 633.3
  },
  "dr": {
    "coords": [
      [
        -75.273013,
        40.147567
      ],
      [
        -75.271328,
        40.146625
      ],
      [
        -75.273889,
        40.144018
      ],
      [
        -75.273002,
        40.141676
      ],
      [
        -75.270672,
        40.139497
      ],
      [
        -75.271182,
        40.138359
      ],
      [
        -75.275231,
        40.134198
      ],
      [
        -75.278295,
        40.131951
      ],
      [
        -75.288662,
        40.121909
      ],
      [
        -75.287422,
        40.120329
      ],
      [
        -75.286217,
        40.117953
      ],
      [
        -75.285141,
        40.110688
      ],
      [
        -75.285667,
        40.109986
      ],
      [
        -75.289591,
        40.109492
      ],
      [
        -75.289934,
        40.109789
      ],
      [
        -75.290356,
        40.111181
      ],
      [
        -75.289848,
        40.111685
      ],
      [
        -75.289213,
        40.111505
      ],
      [
        -75.289163,
        40.11103
      ],
      [
        -75.290501,
        40.110533
      ],
      [
        -75.309349,
        40.106603
      ],
      [
        -75.318074,
        40.105481
      ],
      [
        -75.32052,
        40.10488
      ],
      [
        -75.341486,
        40.097262
      ],
      [
        -75.343712,
        40.095667
      ],
      [
        -75.348944,
        40.090043
      ],
      [
        -75.350318,
        40.089191
      ],
      [
        -75.351989,
        40.088651
      ],
      [
        -75.359822,
        40.087449
      ],
      [
        -75.363008,
        40.087442
      ],
      [
        -75.366815,
        40.088187
      ],
      [
        -75.369503,
        40.089035
      ],
      [
        -75.37,
        40.090217
      ],
      [
        -75.370934,
        40.09045
      ],
      [
        -75.370877,
        40.09066
      ],
      [
        -75.373052,
        40.091062
      ],
      [
        -75.373245,
        40.091405
      ],
      [
        -75.382134,
        40.08835
      ],
      [
        -75.382986,
        40.089871
      ],
      [
        -75.384474,
        40.091074
      ],
      [
        -75.387705,
        40.089637
      ],
      [
        -75.388148,
        40.090759
      ]
    ],
    "meters": 15523.4,
    "seconds": 1084.4
  }
},
  techs: [
  {
    "id": "ao",
    "name": "Andre Okafor",
    "init": "AO",
    "role": "Lead tech",
    "team": "Blue Team",
    "status": "available",
    "ll": [
      -75.224332,
      40.230888
    ],
    "done": 1,
    "total": 3,
    "xy": [
      -75.224332,
      40.230888
    ]
  },
  {
    "id": "kt",
    "name": "Kim Tran",
    "init": "KT",
    "role": "Lead tech",
    "team": "Blue Team",
    "status": "onsite",
    "job": "D27101-O",
    "ll": [
      -75.274781,
      40.150809
    ],
    "done": 1,
    "total": 3,
    "xy": [
      -75.274781,
      40.150809
    ]
  },
  {
    "id": "mb",
    "name": "Marcus Bell",
    "init": "MB",
    "role": "Tech",
    "team": "Red Team",
    "status": "enroute",
    "job": "D27034-O",
    "done": 0,
    "total": 2,
    "route": [
      [
        -75.317365,
        40.023793
      ],
      [
        -75.315121,
        40.023019
      ],
      [
        -75.314242,
        40.02388
      ],
      [
        -75.311821,
        40.024517
      ],
      [
        -75.307009,
        40.028478
      ],
      [
        -75.305597,
        40.029227
      ],
      [
        -75.304703,
        40.030719
      ],
      [
        -75.302569,
        40.032783
      ],
      [
        -75.30171,
        40.035288
      ],
      [
        -75.301788,
        40.035867
      ],
      [
        -75.303464,
        40.038502
      ],
      [
        -75.312138,
        40.050832
      ],
      [
        -75.311343,
        40.051501
      ],
      [
        -75.304523,
        40.054653
      ],
      [
        -75.301102,
        40.058139
      ],
      [
        -75.303319,
        40.060541
      ],
      [
        -75.306362,
        40.063203
      ],
      [
        -75.307376,
        40.067828
      ],
      [
        -75.308847,
        40.068316
      ],
      [
        -75.310561,
        40.068047
      ],
      [
        -75.311236,
        40.068807
      ],
      [
        -75.303823,
        40.076356
      ],
      [
        -75.304428,
        40.076703
      ]
    ],
    "dur": 120,
    "ll": [
      -75.317365,
      40.023793
    ],
    "xy": [
      -75.317365,
      40.023793
    ]
  },
  {
    "id": "lr",
    "name": "Leo Romano",
    "init": "LR",
    "role": "Tech",
    "team": "Red Team",
    "status": "onsite",
    "job": "D26988-O",
    "ll": [
      -75.389693,
      39.918778
    ],
    "done": 1,
    "total": 3,
    "xy": [
      -75.389693,
      39.918778
    ]
  },
  {
    "id": "sp",
    "name": "Sam Patel",
    "init": "SP",
    "role": "Tech",
    "team": "Green Team",
    "status": "enroute",
    "job": "D27120-O",
    "done": 0,
    "total": 2,
    "route": [
      [
        -75.513953,
        40.036276
      ],
      [
        -75.512745,
        40.03677
      ],
      [
        -75.509624,
        40.037313
      ],
      [
        -75.501507,
        40.040235
      ],
      [
        -75.495286,
        40.041653
      ],
      [
        -75.460984,
        40.042657
      ],
      [
        -75.461054,
        40.043507
      ],
      [
        -75.460824,
        40.043833
      ],
      [
        -75.453071,
        40.04539
      ],
      [
        -75.453258,
        40.04616
      ],
      [
        -75.451907,
        40.046976
      ],
      [
        -75.445457,
        40.049563
      ],
      [
        -75.446864,
        40.05145
      ]
    ],
    "dur": 95,
    "ll": [
      -75.513953,
      40.036276
    ],
    "xy": [
      -75.513953,
      40.036276
    ]
  },
  {
    "id": "dr",
    "name": "Dana Ruiz",
    "init": "DR",
    "role": "Lead tech",
    "team": "Green Team",
    "status": "enroute",
    "job": "D27088-O",
    "done": 1,
    "total": 3,
    "route": [
      [
        -75.273013,
        40.147567
      ],
      [
        -75.271328,
        40.146625
      ],
      [
        -75.273889,
        40.144018
      ],
      [
        -75.273002,
        40.141676
      ],
      [
        -75.270672,
        40.139497
      ],
      [
        -75.271182,
        40.138359
      ],
      [
        -75.275231,
        40.134198
      ],
      [
        -75.278295,
        40.131951
      ],
      [
        -75.288662,
        40.121909
      ],
      [
        -75.287422,
        40.120329
      ],
      [
        -75.286217,
        40.117953
      ],
      [
        -75.285141,
        40.110688
      ],
      [
        -75.285667,
        40.109986
      ],
      [
        -75.289591,
        40.109492
      ],
      [
        -75.289934,
        40.109789
      ],
      [
        -75.290356,
        40.111181
      ],
      [
        -75.289848,
        40.111685
      ],
      [
        -75.289213,
        40.111505
      ],
      [
        -75.289163,
        40.11103
      ],
      [
        -75.290501,
        40.110533
      ],
      [
        -75.309349,
        40.106603
      ],
      [
        -75.318074,
        40.105481
      ],
      [
        -75.32052,
        40.10488
      ],
      [
        -75.341486,
        40.097262
      ],
      [
        -75.343712,
        40.095667
      ],
      [
        -75.348944,
        40.090043
      ],
      [
        -75.350318,
        40.089191
      ],
      [
        -75.351989,
        40.088651
      ],
      [
        -75.359822,
        40.087449
      ],
      [
        -75.363008,
        40.087442
      ],
      [
        -75.366815,
        40.088187
      ],
      [
        -75.369503,
        40.089035
      ],
      [
        -75.37,
        40.090217
      ],
      [
        -75.370934,
        40.09045
      ],
      [
        -75.370877,
        40.09066
      ],
      [
        -75.373052,
        40.091062
      ],
      [
        -75.373245,
        40.091405
      ],
      [
        -75.382134,
        40.08835
      ],
      [
        -75.382986,
        40.089871
      ],
      [
        -75.384474,
        40.091074
      ],
      [
        -75.387705,
        40.089637
      ],
      [
        -75.388148,
        40.090759
      ]
    ],
    "dur": 150,
    "ll": [
      -75.273013,
      40.147567
    ],
    "xy": [
      -75.273013,
      40.147567
    ]
  }
],

  // Job IDs follow the source format (D27062-O). Services, crate sizes and tags are SOURCE wording
  // (Piano Disassemble, Grandfather Clock Disassemble, Piano - Tie, Coffee table K2 72" x 38" x 1", Glass top K2 51" x 30" x 1",
  // Framed Oil Painting 60" x 72" x 3", TV-FlatScreen Packaging, Peloton Bike; Bugwood, Plywood, Pending, COD).
  // Customers, movers, towns-per-job and windows are FILL. ll is [lng, lat]; xy is an alias of ll.
  jobs: [
  {
    "id": "D27062-O",
    "svc": "Peloton Bike",
    "cust": "Hale residence",
    "town": "Wayne",
    "win": "8:00–11:00 AM",
    "mover": "Main Line Moving",
    "status": "unassigned",
    "tags": [
      "Disassemble",
      "Photos",
      "Signature"
    ],
    "hi": true,
    "demo": true,
    "items": [
      {
        "k": "Services",
        "n": "Peloton Bike",
        "t": [
          "Pending"
        ]
      }
    ],
    "notes": [
      {
        "at": "5/6 4:42 PM",
        "t": "LVM to confirm 8-11 ETA for 5/7"
      }
    ],
    "auth": "High touch client! Exceptional service a must.",
    "ll": [
      -75.393588,
      40.034472
    ],
    "xy": [
      -75.393588,
      40.034472
    ]
  },
  {
    "id": "D20142-O",
    "svc": "Piano Disassemble · Piano - Tie",
    "cust": "Ortiz residence",
    "town": "Bryn Mawr",
    "win": "9:00 AM–12:00 PM",
    "mover": "Liberty Relocation",
    "status": "unassigned",
    "tags": [
      "COD",
      "Pending"
    ],
    "ll": [
      -75.320341,
      40.027825
    ],
    "xy": [
      -75.320341,
      40.027825
    ]
  },
  {
    "id": "D11274-O",
    "svc": "Framed Oil Painting · crate 60\" x 72\" x 3\"",
    "cust": "Brandt gallery",
    "town": "Norristown",
    "win": "11:00 AM–2:00 PM",
    "mover": "Keystone Van Lines",
    "status": "unassigned",
    "tags": [
      "Bugwood"
    ],
    "ll": [
      -75.340646,
      40.111602
    ],
    "xy": [
      -75.340646,
      40.111602
    ]
  },
  {
    "id": "D33914-O",
    "svc": "TV-FlatScreen Packaging",
    "cust": "Nguyen residence",
    "town": "Berwyn",
    "win": "12:00–3:00 PM",
    "mover": "Main Line Moving",
    "status": "unassigned",
    "tags": [
      "Plywood",
      "COD"
    ],
    "ll": [
      -75.439132,
      40.04577
    ],
    "xy": [
      -75.439132,
      40.04577
    ]
  },
  {
    "id": "D27101-O",
    "svc": "Grandfather Clock Disassemble",
    "cust": "Price residence",
    "town": "Blue Bell",
    "status": "onsite",
    "tech": "kt",
    "tags": [
      "Pending"
    ],
    "start": 8.3,
    "end": 10.6,
    "win": "8:00–11:00 AM",
    "ll": [
      -75.274781,
      40.150809
    ],
    "xy": [
      -75.274781,
      40.150809
    ]
  },
  {
    "id": "D26988-O",
    "svc": "Coffee table · crate K2 72\" x 38\" x 1\"",
    "cust": "Moreau residence",
    "town": "Media",
    "status": "onsite",
    "tech": "lr",
    "tags": [
      "Bugwood"
    ],
    "start": 8.6,
    "end": 10.4,
    "win": "8:00–11:00 AM",
    "ll": [
      -75.389693,
      39.918778
    ],
    "xy": [
      -75.389693,
      39.918778
    ]
  },
  {
    "id": "D27034-O",
    "svc": "Glass top · crate K2 51\" x 30\" x 1\"",
    "cust": "Kaplan residence",
    "town": "Conshohocken",
    "status": "enroute",
    "tech": "mb",
    "tags": [
      "Pending"
    ],
    "start": 10.1,
    "end": 12.2,
    "win": "10:00 AM–1:00 PM",
    "ll": [
      -75.30425,
      40.076884
    ],
    "xy": [
      -75.30425,
      40.076884
    ]
  },
  {
    "id": "D27120-O",
    "svc": "Framed Oil Painting · crate",
    "cust": "Rossi residence",
    "town": "Berwyn",
    "status": "enroute",
    "tech": "sp",
    "tags": [
      "Bugwood"
    ],
    "start": 10.0,
    "end": 11.8,
    "win": "10:00 AM–1:00 PM",
    "ll": [
      -75.446133,
      40.05177
    ],
    "xy": [
      -75.446133,
      40.05177
    ]
  },
  {
    "id": "D27088-O",
    "svc": "TV-FlatScreen Packaging",
    "cust": "Webb residence",
    "town": "King of Prussia",
    "status": "enroute",
    "tech": "dr",
    "tags": [
      "Plywood"
    ],
    "start": 10.2,
    "end": 11.6,
    "win": "10:00 AM–1:00 PM",
    "ll": [
      -75.388133,
      40.090763
    ],
    "xy": [
      -75.388133,
      40.090763
    ]
  },
  {
    "id": "D26950-O",
    "svc": "Piano Disassemble",
    "town": "Wayne",
    "status": "done",
    "tech": "dr",
    "start": 7.5,
    "end": 9.2,
    "ll": [
      -75.391588,
      40.043473
    ],
    "xy": [
      -75.391588,
      40.043473
    ]
  },
  {
    "id": "D26961-O",
    "svc": "Coffee table · crate",
    "town": "Blue Bell",
    "status": "done",
    "tech": "kt",
    "start": 7.4,
    "end": 8.1,
    "ll": [
      -75.269781,
      40.144809
    ],
    "xy": [
      -75.269781,
      40.144809
    ]
  },
  {
    "id": "D26972-O",
    "svc": "TV-FlatScreen Packaging",
    "town": "Media",
    "status": "done",
    "tech": "lr",
    "start": 7.3,
    "end": 8.4,
    "ll": [
      -75.384693,
      39.914778
    ],
    "xy": [
      -75.384693,
      39.914778
    ]
  },
  {
    "id": "D27140-O",
    "svc": "Grandfather Clock Disassemble",
    "cust": "Ellis residence",
    "town": "Wayne",
    "win": "1:00–4:00 PM",
    "status": "assigned",
    "tech": "ao",
    "tags": [
      "Pending"
    ],
    "start": 13.0,
    "end": 15.0,
    "ll": [
      -75.400588,
      40.045473
    ],
    "xy": [
      -75.400588,
      40.045473
    ]
  },
  {
    "id": "D26940-O",
    "svc": "Piano Disassemble",
    "town": "King of Prussia",
    "status": "done",
    "tech": "ao",
    "start": 7.6,
    "end": 9.0,
    "ll": [
      -75.382133,
      40.096763
    ],
    "xy": [
      -75.382133,
      40.096763
    ]
  },
  {
    "id": "D27155-O",
    "svc": "Glass top · crate K2 51\" x 30\" x 1\"",
    "cust": "Foster residence",
    "town": "Berwyn",
    "win": "3:00–5:00 PM",
    "status": "assigned",
    "tech": "ao",
    "tags": [
      "Pending"
    ],
    "start": 15.2,
    "end": 16.6,
    "ll": [
      -75.437133,
      40.04877
    ],
    "xy": [
      -75.437133,
      40.04877
    ]
  }
],

  // Checklist follows the shipped app's 9-step pattern (manual, integrity check, photos before disassembly,
  // painter's tape, parts box, customer signature). Wording is adapted for the demo item, a Peloton Bike.
  checklist: [
    {t:'Ask for the instruction manual', d:'If the customer has it, put it in the parts box.'},
    {t:'Visual and integrity check', d:'Note any problems or concerns.'},
    {t:'Operations check', d:'Note any problems or concerns.'},
    {t:'Photos before disassembly', d:'Used for reassembly. Sent to MSS.', kind:'photo'},
    {t:'Disassemble as needed', d:'The screen and pedals may need to come off to travel safely.'},
    {t:'Label parts with painter’s tape', d:'Unfinished surfaces only. Watch the power cable and the screen.'},
    {t:'Shrink-wrap loose components', d:''},
    {t:'Pack parts in a labeled Parts Box', d:''},
    {t:'Customer signature', d:'MSS requires a customer signature.', kind:'sign'}
  ],
  contacts: [ {n:'Dispatch', s:'MSS dispatch desk'}, {n:'Blue Team', s:'Crew lead line'}, {n:'Authorizations', s:'Approvals and changes'} ], // SOURCE labels
  feed: [ // FILL seed events
    {at:'9:38', who:'kt', t:'<b>Kim Tran</b> marked <b>Visual check</b> done', job:'D27101-O', s:'onsite'},
    {at:'9:33', who:'dr', t:'<b>Dana Ruiz</b> is on the way', job:'D27088-O', s:'enroute'},
    {at:'9:31', who:'sp', t:'<b>Sam Patel</b> is on the way', job:'D27120-O', s:'enroute'},
    {at:'9:24', who:'mb', t:'<b>Marcus Bell</b> is on the way', job:'D27034-O', s:'enroute'},
    {at:'9:12', who:'dr', t:'<b>Dana Ruiz</b> completed the job with signature', job:'D26950-O', s:'done'},
    {at:'9:02', who:'ao', t:'<b>Andre Okafor</b> completed the job with signature', job:'D26940-O', s:'done'}
  ],
  _end: true
};
