$(document).on("ready", function () {
  calculateSlider();
  populateSelect();

  $(".duda").on("click", function () {
    if (!$(this).hasClass("open")) {
      $(".duda").removeClass("open");
      $(this).addClass("open");
    } else {
      $(".duda").removeClass("open");
    }
  });

  $("#formInsc").submit(function () {
    let url =
      "https://www.smartfit.com.pe/carts?location_id=" +
      idLocation +
      "&plan=black&code=" +
      $("#inputProm").val() +
      "&landingOrigen=corp";
    window.location.replace(url);
    return false;
  });

  $("#formInsc select").each(function () {
    this.selectedIndex = 0;
  });
});

let map;
let myLatLng = {
  lat: -9.189967,
  lng: -75.015152,
};
let selectValues = {
  Arequipa: {
    cityCoord: { lat: -16.3988, lng: -71.535 },
    sedes: {
      "AREQUIPA - CERRO COLORADO": {
        nameSedeMap: "AREQUIPA - CERRO COLORADO,AREQUIPA",
        lat: -16.3669107,
        lng: -71.5627506,
        address:
          "Av. Aviación 602. Centro Comercial Arequipa Center - 2do piso. Referencia:Metro",
        idLocation: 753,
      },
      "MALL AVENTURA PORONGOCHE ": {
        nameSedeMap: "MALL AVENTURA PORONGOCHE ,AREQUIPA",
        lat: -16.41617,
        lng: -71.5177345,
        address: "Av. Porongoche N° 500, Distrito de Paucarpata, Arequipa",
        idLocation: 1192,
      },
      "MALL PLAZA AREQUIPA - CAYMA": {
        nameSedeMap: "MALL PLAZA AREQUIPA - CAYMA,AREQUIPA",
        lat: -16.3905201,
        lng: -71.5474199,
        address: "Av. Ejercito 793, Mallplaza - Cayma",
        idLocation: 667,
      },
      "PARQUE LAMBRAMANI": {
        nameSedeMap: "PARQUE LAMBRAMANI,AREQUIPA",
        lat: -16.4105252,
        lng: -71.5205231,
        address: "Av. Lambramani N° 325, Lote 2, Sector Lambramani, Arequipa.",
        idLocation: 1191,
      },
      "REAL PLAZA AREQUIPA": {
        nameSedeMap: "REAL PLAZA AREQUIPA,AREQUIPA",
        lat: -16.3892004,
        lng: -71.5494309,
        address:
          "Av. Ejército N° 1009, Sub Lote 1, Distrito de Cayma, Arequipa",
        idLocation: 1193,
      },
      "CENTRO AREQUIPa": {
        nameSedeMap: "CENTRO AREQUIPa,Arequipa",
        lat:-16.39879201874292, 
        lng: -71.53218005683487,
        address: "CAL.SAN JOSE NRO. 308 AREQUIPA - AREQUIPA - AREQUIPA",
        idLocation: 2050,
      },
    },
  },
  Cajamarca: {
    cityCoord: { lat: -7.1631, lng: -78.5018 },
    sedes: {
      "MegaPlaza Cajamarca": {
        nameSedeMap: "MegaPlaza Cajamarca,Cajamarca",
        lat: -7.1485797,
        lng: -78.5098919,
        address:
          "Av. Rafael Hoyos Rubio, Jr Sor Manuela Gil Nro 151, distrito, provincia y departamento de Cajamarca",
        idLocation: 1623,
      },
      "REAL PLAZA CAJAMARCA": {
        nameSedeMap: "REAL PLAZA CAJAMARCA,CAJAMARCA",
        lat: -7.1546214,
        lng: -78.5051297,
        address: "Av. Evitamiento Norte, Lote 1ª, Cajamarca",
        idLocation: 1198,
      },
    },
  },
  Callao: {
    cityCoord: { lat: -12.0509431, lng: -77.1259753 },
    sedes: {
      "MALL PLAZA BELLAVISTA": {
        nameSedeMap: "MALL PLAZA BELLAVISTA,CALLAO",
        lat: -12.0565579,
        lng: -77.1036899,
        address: "Av. Oscar R. Benavides 3866",
        idLocation: 751,
      },
      MINKA: {
        nameSedeMap: "MINKA,CALLAO",
        lat: -12.0488527,
        lng: -77.1107291,
        address:
          "C.C. Minka, Av. Argentina 3093, Callao.  (Locales P07-G02-L310)",
        idLocation: 1035,
      },
    },
  },
  Cusco: {
    cityCoord: { lat: -13.5167, lng: -71.9667 },
    sedes: {
      "REAL PLAZA CUSCO": {
        nameSedeMap: "REAL PLAZA CUSCO,CUSCO",
        lat: -13.522806,
        lng: -71.950322,
        address: "Av Collasuyo, 2964 – Interior TI-04",
        idLocation: 408,
      },
    },
  },
  Huancayo: {
    cityCoord: { lat: -12.0667, lng: -75.2333 },
    sedes: {
      "REAL PLAZA HUANCAYO": {
        nameSedeMap: "REAL PLAZA HUANCAYO,JUNIN",
        lat: -12.0669347,
        lng: -75.2050964,
        address: "Av. Ferrocarril Nro. S/N  Sector 14 (Ferrocarril 1035)",
        idLocation: 799,
      },
      "OPEN PLAZA HUANCAYO": {
        nameSedeMap: "OPEN PLAZA HUANCAYO,HUANCAYO",
        lat: -12.0590992,
        lng: -75.2108322,
        address: "Av. Ferrocarrill 146, Huancayo, Junín",
        idLocation: 1436,
      },
    },
  },
  Ica: {
    cityCoord: { lat: -14.0682, lng: -75.7261 },
    sedes: {
      "MegaPlaza Ica": {
        nameSedeMap: "MegaPlaza Ica,Ica",
        lat: -12.0168726,
        lng: -76.9990973,
        address:
          "Av. Los Maestros Nro 206, Fundo San Jose en el distrito, provincia y departamento de Ica",
        idLocation: 1624,
      },
      "PLAZA VEA ICA": {
        nameSedeMap: "PLAZA VEA ICA,ICA",
        lat: -14.0723275,
        lng: -75.742039,
        address: "Av. Ayabaca 1180, Ica",
        idLocation: 1013,
      },
    },
  },
  Trujillo: {
    cityCoord: { lat: -8.1436323, lng: -78.475239 },
    sedes: {
      "MALL PLAZA TRUJILLO": {
        nameSedeMap: "MALL PLAZA TRUJILLO,LA LIBERTAD",
        lat: -8.1021123,
        lng: -79.0482856,
        address: "Av. America del Oeste 750, Urb. El Ingenio, Trujillo",
        idLocation: 1212,
      },
      "REAL PLAZA TRUJILLO": {
        nameSedeMap: "REAL PLAZA TRUJILLO,LA LIBERTAD",
        lat: -8.1318722,
        lng: -79.0316772,
        address:
          "Av. César Vallejo Oeste N° 1345, Urb. Real Plaza Trujillo, Trujillo",
        idLocation: 1197,
      },
      "PIZARRO TRUJILLO": {
        nameSedeMap: "PIZARRO TRUJILLO, LA LIBERTAD",
        lat:-8.110216153767865, 
        lng: -79.02572258627873,
        address: "JR. PIZARRO NRO. 650 LOTE. 313 (650-654-664) LA LIBERTAD - TRUJILLO - TRUJILLO",
        idLocation: 2386,
      },
    },
  },
  Chiclayo: {
    cityCoord: { lat: -6.7044955, lng: -79.9045373 },
    sedes: {
      "Los Incas - Chiclayo": {
        nameSedeMap: "Los Incas - Chiclayo,LAMBAYEQUE",
        lat: -6.7889489,
        lng: -79.8439296,
        address:
          "Avenida Los Incas No. 145, Manzana Q1 Lote 5, Cercado, distrito de La Victoria, provincia de Chiclayo, departamento de Lambayeque.",
        idLocation: 1627,
      },
      "MALL AVENTURA CHICLAYO": {
        nameSedeMap: "MALL AVENTURA CHICLAYO,LAMBAYEQUE",
        lat: -6.8177633,
        lng: -79.8295478,
        address: "Av. Panamericana N° 639, Chiclayo, Lambayeque",
        idLocation: 1077,
      },
      "Pedro Ruiz - Chiclayo": {
        nameSedeMap: "Pedro Ruiz - Chiclayo,Chiclayo",
        lat: -6.7679499,
        lng: -79.8422214,
        address: "Av. Luis Gonzales Nro. 1285, Chiclayo",
        idLocation: 1622,
      },
      "REAL PLAZA CHICLAYO": {
        nameSedeMap: "REAL PLAZA CHICLAYO,LAMBAYEQUE",
        lat: -6.7786659,
        lng: -79.8330655,
        address:
          "Calle Mariscal Andrés Avelino Cáceres N° 222, Chiclayo, Lambayeque",
        idLocation: 1194,
      },
    },
  },
  Lima: {
    cityCoord: { lat: -12.0464, lng: -77.0428 },

    sedes: {
      "Plaza Vea Brasil": {
        nameSedeMap: "Plaza Vea Brasil,Lima",
        lat: -12.0756861,
        lng: -77.0528303,
        address:
          "Av. Brasil 1599, Jesús María, 1599 - Lima, Lima - 15072",
        idLocation: 1860,
      },
      "La Rambla Brasil": {
        nameSedeMap: "La Rambla Brasil,Lima",
        lat: -12.0669481,
        lng: -77.0475048,
        address:
          "Av. Brasil N° 778, Distrito de Breña, Lima., 778 - Breña Lima, Lima - 15083",
        idLocation: 1863,
      },
      "Mall Km 40": {
        nameSedeMap: "Mall Km 40,Lima",
        lat: -12.3207269,
        lng: -76.8330723,
        address:
          "Agrupamiento de Familias Jahuay Sector A, Mz. Y Lote N° 1-4, distrito de Lurín, provincia y departamento de Lima, S/N - Lima, Lima - 15846",
        idLocation: 1869,
      },
      "Parque Las Naciones San Miguel": {
        nameSedeMap: "Parque Las Naciones San Miguel,Lima",
        lat: -12.0746049,
        lng: -77.09996,
        address:
          "Av. La Marina 3271, Distrito de San Miguel, Lima., 3271 - Lima, Lima - 15087",
        idLocation: 1867,
      },
      "Parque La Molina": {
        nameSedeMap: "Parque La Molina,Lima",
        lat: -12.077069,
        lng: -76.9428298,
        address: "Av. la Universidad 22, 22 - Lima, Lima - 15026",
        idLocation: 1797,
      },
      "Estacion San Carlos": {
        nameSedeMap: "Estacion San Carlos,Lima",
        lat: -11.9833768,
        lng: -77.0061876,
        address:
          "Av. Próceres de la Independencia, 2880-2898 - San Juan de Lurigancho Lima, Lima - 15434",
        idLocation: 2048,
      },
      Chacarilla: {
        nameSedeMap: "Chacarilla,Lima",
        lat: -12.1107631,
        lng: -76.9838187,
        address:
          "Av. Primavera 848-850, Distrito de Surco, Provincia y Departamento de Lima., 848-850 - Distrito de Surco Lima, Lima - 15039",
        idLocation: 2008,
      },
      "Strip Terrazas Magdalena": {
        nameSedeMap: "Strip Terrazas Magdalen,Lima",
        lat: -12.1112634,
        lng: -77.0508002,
        address: "Av. Del Ejército, 1183 - Magdalena Lima, Lima - 15076",
        idLocation: 2045,
      },
      "D Paso San Miguel": {
        nameSedeMap: "D Paso San Miguel,Lima",
        lat: -12.0745088969,
        lng: -77.0797160019,
        address:
          "Av. Universidade, lote 1, Manzana D-6. Urbanización Pando - Octava Etapa, Distrito de San Miguel, Provincia y Departamento de Lima, lote 1 MZ d6 - San Miguel Lima, Lima - 15088",
        idLocation: 2042,
      },
      "Paseo Fibra Magdalena": {
        nameSedeMap: "Paseo Fibra Magdalena,Lima",
        lat: -12.0934655288,
        lng: -77.0576708288,
        address:
          "Av. Javier Prado Mz 4 Lote 1 Urb Orrantia del Mar Lote 1 y 2, Mz 4 Lote 1 - Magdalena Lima, Lima - 15076",
        idLocation: 2043,
      },
      "Estación Bayovar": {
        nameSedeMap: "Estación Bayovar,Lima",
        lat: -11.9591821,
        lng: -76.9868776,
        address:
          "Avenida Héroes del Cenepa Mz. k15, Lote 15-16 Programa Ciudad Mariscal Cáceres, Sector I, 3er y 4ta Etapa",
        idLocation: 1864,
      },
      "Saenz Peña": {
        nameSedeMap: "Saenz Peña,Lima",
        lat: -12.0598456,
        lng: -77.1338871,
        address: "Av. Saenz Peña Nro. 1036-1050, Bellavista, Callao",
        idLocation: 1626,
      },
      "28 de julio": {
        nameSedeMap: "28 de julio,Lima",
        lat: 12.1295523,
        lng: -77.0225281,
        address:
          "Cruce de las avenidas 28 de julio y Paseo de la República, Urbanización San Antonio (Paso 28 de Julio)",
        idLocation: 1865,
      },
      "Los Cedros de Villa": {
        nameSedeMap: "Los Cedros de Villa,Lima",
        lat: -12.2002894,
        lng: -77.0137313,
        address:
          "Av. Alameda Sur, Urb. Los Cedros de Villa, Mz. H - 03 Lt. 24 - 27",
        idLocation: 1862,
      },
      "Qhatu Plaza Santa Clara": {
        nameSedeMap: "Qhatu Plaza Santa Clara,Lima",
        lat: -12.0182723,
        lng: -76.884015,
        address:
          "Av. La Estrela Nro. 286, Urb. Santa Clara, Distrito de Ate, Provincia y Departamento de Lima",
        idLocation: 1625,
      },
      "Real Plaza Guardia Civil": {
        nameSedeMap: "Real Plaza Guardia Civil ,Lima",
        lat: -12.1724906,
        lng: -76.9929059,
        address:
          "Av. Guardia Civil No. 1035- 1075, Tienda TI-202. Urbanización La Campiña, Distrito de Chorrillos, Provincia y Departamento de Lima",
        idLocation: 1706,
      },
      Corregidor: {
        nameSedeMap: "Corregidor,Lima",
        lat: -12.0975405,
        lng: -76.9517373,
        address: "Av. Alameda del corregidor 1480 - 1490 - Lima, Lima - 15024",
        idLocation: 1728,
      },
      "Agustino Plaza ": {
        nameSedeMap: "Agustino Plaza ,Lima",
        lat: -12.0411033,
        lng: -77.0030906,
        address:
          "Lote 1 de la Manzana H, proyecto la Pólvora, Distrito de el Agustino",
        idLocation: 1707,
      },
      "Santa Cruz ": {
        nameSedeMap: "Santa Cruz ,Lima",
        lat: -12.1068962,
        lng: -77.0341335,
        address: "Av. Santa Cruz 381, Miraflores, Lima",
        idLocation: 1618,
      },
      "Mall Aventura SJL": {
        nameSedeMap: "Mall Aventura SJL,Lima",
        lat: -12.016215,
        lng: -77.143479,
        address:
          "Av. Lurigancho No. 997-999 Sublote No. 2 y 3 de la Manzana A, Urb. Zarate Industrial, Distrito de San Juan de Lurigancho, Provincia y Departamento de Lima.",
        idLocation: 1633,
      },

      "ALAMEDA PLAZA SJL": {
        nameSedeMap: "ALAMEDA PLAZA SJL,LIMA",
        lat: -11.978028144,
        lng: -77.011028631,
        address: "Av. Canto Grande 268, San Juan de Lurigancho - 4to piso",
        idLocation: 1499,
      },
      "BASADRE ": {
        nameSedeMap: "BASADRE ,LIMA",
        lat: -12.0954173,
        lng: -77.0425326,
        address: "Av. Jorge Basadre 801, San Isidro",
        idLocation: 1075,
      },
      BENAVIDES: {
        nameSedeMap: "BENAVIDES,LIMA",
        lat: -12.1243056,
        lng: -77.0300062,
        address: "Av Alfredo Benavides, 347",
        idLocation: 461,
      },
      CAMACHO: {
        nameSedeMap: "CAMACHO,LIMA",
        lat: -12.080128,
        lng: -76.966864,
        address: "Av. Javier Prado Este 5193 La Molina",
        idLocation: 608,
      },
      COLONIAL: {
        nameSedeMap: "COLONIAL,LIMA",
        lat: -12.0472643,
        lng: -77.0526185,
        address: "Av. Oscar R. Benavides 669",
        idLocation: 752,
      },
      COMPUPALACE: {
        nameSedeMap: "COMPUPALACE,LIMA",
        lat: -12.1166363,
        lng: -77.0290108,
        address: "Av. Petit Thouars 5356, Miraflores",
        idLocation: 610,
      },
      "EL POLO": {
        nameSedeMap: "EL POLO,LIMA",
        lat: -12.1013527,
        lng: -76.973977,
        address: "Av. El Polo 695, Santiago de Surco",
        idLocation: 1211,
      },
      FAISANES: {
        nameSedeMap: "FAISANES,LIMA",
        lat: -12.175537716,
        lng: -76.997800457,
        address: "Av. Los Faisanes No. 440 - 460, Urb. La Campiña",
        idLocation: 1103,
      },
      GAMARRA: {
        nameSedeMap: "GAMARRA,LIMA",
        lat: -12.070923,
        lng: -77.0132601,
        address: "Jirón Gamarra 1215 – La Victoria",
        idLocation: 834,
      },
      HIGUERETA: {
        nameSedeMap: "HIGUERETA,LIMA",
        lat: -12.1278871,
        lng: -77.0014691,
        address:
          "Av. Aviación 5150 con Av. Tomás Marsano 2975  (Tienda A 3er Nivel y Área Adicional)",
        idLocation: 1066,
      },
      "IZAGUIRRE ": {
        nameSedeMap: "IZAGUIRRE ,LIMA",
        lat: -11.9898399,
        lng: -77.0624168,
        address: "Av. Carlos Izaguirre 275",
        idLocation: 1104,
      },
      "JOCKEY PLAZA": {
        nameSedeMap: "JOCKEY PLAZA,LIMA",
        lat: -12.086604854,
        lng: -76.97584183,
        address: "Av. Javier Prado Este 4200, Santiago de Surco",
        idLocation: 1435,
      },
      "LA FONTANA ": {
        nameSedeMap: "LA FONTANA ,LIMA",
        lat: -12.072564,
        lng: -76.956274,
        address: "Av. La Molina 1120, Distrito de La Molina",
        idLocation: 1244,
      },
      LARCOMAR: {
        nameSedeMap: "LARCOMAR,LIMA",
        lat: -12.1319502,
        lng: -77.0327089,
        address: "Malecón de la Reserva 610, Miraflores",
        idLocation: 972,
      },
      MAGDALENA: {
        nameSedeMap: "MAGDALENA,LIMA",
        lat: -12.0902844,
        lng: -77.0716593,
        address: "Jr. San Martín 510, Magdalena del Mar",
        idLocation: 989,
      },
      "MALL AVENTURA SANTA ANITA": {
        nameSedeMap: "MALL AVENTURA SANTA ANITA,LIMA",
        lat: -12.0567564,
        lng: -76.9730767,
        address:
          "Av. Carretera Central 111 Int. GM01 (Mall Aventura Santa Anita) Lima, Santa Anita",
        idLocation: 971,
      },
      "MALL DEL SUR": {
        nameSedeMap: "MALL DEL SUR,LIMA",
        lat: -12.154082,
        lng: -76.982403,
        address: "Av. Los Lirios 301 - Locales: LCS-4114 y TIS-5006",
        idLocation: 665,
      },
      "MALL PLAZA COMAS": {
        nameSedeMap: "MALL PLAZA COMAS,LIMA",
        lat: -11.9379473,
        lng: -77.0653831,
        address: "C.C. Mallplaza Comas, Av. Los Ángeles con El Retablo, Comas",
        idLocation: 1036,
      },
      "MEGA PLAZA LIMA NORTE": {
        nameSedeMap: "MEGA PLAZA LIMA NORTE,LIMA",
        lat: -11.9945503,
        lng: -77.0615747,
        address: "Av. Alfredo Mendiola 3698 - Independencia",
        idLocation: 609,
      },
      "METRO EMANCIPACIÓN": {
        nameSedeMap: "METRO EMANCIPACIÓN,LIMA",
        lat: -12.0494958,
        lng: -77.0321913,
        address: "Metro Emancipación, Jr. Cusco, Lima, Perú",
        idLocation: 1605,
      },
      "MONTERRICO ": {
        nameSedeMap: "MONTERRICO ,LIMA",
        lat: -12.10970235,
        lng: -76.972030319,
        address:
          "Av. Primavera 1550 Urb. Centro Comercial Monterrico, Santiago de Surco",
        idLocation: 1439,
      },
      "OPEN PLAZA ANGAMOS": {
        nameSedeMap: "OPEN PLAZA ANGAMOS,LIMA",
        lat: -12.111791551,
        lng: -77.011519901,
        address: "Av. Angamos 1803, Distrito de Surquillo, Lima",
        idLocation: 1440,
      },
      "OVALO VARELA": {
        nameSedeMap: "OVALO VARELA,LIMA",
        lat: -12.054898393,
        lng: -77.046456532,
        address: "Av. Republica de Venezuela 895, Breña",
        idLocation: 1437,
      },
      PARDO: {
        nameSedeMap: "PARDO,LIMA",
        lat: -12.1185313,
        lng: -77.0347426,
        address: "Calle Elias Aguirre, 151",
        idLocation: 434,
      },
      "PATIO PANORAMA ": {
        nameSedeMap: "PATIO PANORAMA ,LIMA",
        lat: -12.082153747,
        lng: -76.968478059,
        address:
          "Av. Circunvalacion del Golf los Incas 134, Urb. Del Club Golf Los Incas, Santiago de Surco",
        idLocation: 1427,
      },
      "PLAZA CENTER SMP ": {
        nameSedeMap: "PLAZA CENTER SMP ,LIMA",
        lat: -12.082153747,
        lng: -76.968478059,
        address:
          "Av. Circunvalacion del Golf los Incas 134, Urb. Del Club Golf Los Incas, Santiago de Surco",
        idLocation: 1529,
      },
      "PLAZA LIMA SUR ": {
        nameSedeMap: "PLAZA LIMA SUR ,LIMA",
        lat: -12.1727612,
        lng: -77.0150486,
        address: "Avenida Prolongación Paseo de la República S/N - Chorrillos",
        idLocation: 827,
      },
      "PLAZA SAN MIGUEL": {
        nameSedeMap: "PLAZA SAN MIGUEL,LIMA",
        lat: -12.077095,
        lng: -77.082604,
        address: "Av. La Marina, 2000",
        idLocation: 603,
      },
      "PLAZA VEA ALFONSO UGARTE": {
        nameSedeMap: "PLAZA VEA ALFONSO UGARTE,LIMA",
        lat: -12.0538467,
        lng: -77.0419958,
        address: "Av. Alfonso Ugarte 1145, Lima 15082, Perú",
        idLocation: 1602,
      },
      "PLAZA VEA BOLICHERA": {
        nameSedeMap: "PLAZA VEA BOLICHERA,LIMA",
        lat: -12.1478635,
        lng: -76.9873853,
        address: "Av. Tomás Marsano 5000, 1er Nivel, Santiago de Surco",
        idLocation: 1076,
      },
      "PLAZA VEA SUCRE": {
        nameSedeMap: "PLAZA VEA SUCRE,LIMA",
        lat: -12.0762646,
        lng: -77.063674,
        address: "Av. Jose Antonio Sucre, 550 – Pueblo Libre",
        idLocation: 666,
      },
      "REAL 7": {
        nameSedeMap: "REAL 7,LIMA",
        lat: -12.097527565,
        lng: -77.037634332,
        address:
          "Av. Víctor Andrés Belaúnde No. 147, Vía Principal No. 177, Centro Empresarial Real, San Isidro",
        idLocation: 1438,
      },
      "REAL PLAZA PURUCHUCO": {
        nameSedeMap: "REAL PLAZA PURUCHUCO,LIMA",
        lat: -12.0423295,
        lng: -76.9321149,
        address: "Av. Nicolás Ayllón 4770, Ate",
        idLocation: 947,
      },
      "REAL PLAZA VILLA MARIA": {
        nameSedeMap: "REAL PLAZA VILLA MARIA,LIMA",
        lat: -12.180458,
        lng: -76.942613,
        address: "Av. Pachacutec, 3721",
        idLocation: 549,
      },
      "REPÚBLICA DE PANAMÁ": {
        nameSedeMap: "REPÚBLICA DE PANAMÁ,LIMA",
        lat: -12.1066653,
        lng: -77.0184223,
        address: "Av. República de Panamá 4145 - Surquillo",
        idLocation: 970,
      },
      "SAN BORJA": {
        nameSedeMap: "SAN BORJA,LIMA",
        lat: -12.0891331,
        lng: -77.0061863,
        address: "Av. Javier Prado Este 1980",
        idLocation: 1034,
      },
      SHERATON: {
        nameSedeMap: "SHERATON,LIMA",
        lat: -12.0573429,
        lng: -77.0370841,
        address: "Av. P.º de la República 170, Lima 15001, Perú",
        idLocation: 1617,
      },
      "TOTTUS HUAYLAS": {
        nameSedeMap: "TOTTUS HUAYLAS,LIMA",
        lat: -12.1785668,
        lng: -77.021311,
        address: "Av. Defensores del Morro 1350, Chorrillos, Lima",
        idLocation: 1078,
      },
      "VALLE HERMOSO": {
        nameSedeMap: "VALLE HERMOSO,LIMA",
        lat: -12.12417728,
        lng: -76.976637534,
        address: "Avenida de los Ingenieros 106, Santiago de Surco",
        idLocation: 1434,
      },
      VILLARÁN: {
        nameSedeMap: "VILLARÁN,LIMA",
        lat: -12.0889732,
        lng: -77.0222772,
        address: "Av. Carlos Villarán 500",
        idLocation: 750,
      },
      "GRAU BARRANCO": {
        nameSedeMap: "GRAU BARRANCO,Lima",
        lat: -12.140754577306412, 
        lng: -77.02188154563514,
        address: "AV. ALMIRANTE GRAU NRO. 1006 LIMA - LIMA - BARRANCO",
        idLocation: 1621,
      },
      "REAL PLAZA PRIMAVERA": {
        nameSedeMap: "REAL PLAZA PRIMAVERA,Lima",
        lat: -12.11034462294100, 
        lng: -77.00066661135352,
        address: "AV. ANGAMOS ESTE MZA. 1 LOTE. B-1 C.H. TORRES DE LIMATAMBO (C.C. REAL PLAZA LOCAL LSC-02) LIMA - LIMA - SAN BORJA",
        idLocation: 2047,
      },
      "PLAZA DEL SOL HUACHO": {
        nameSedeMap: "PLAZA DEL SOL HUACHO,LIMA",
        lat: -11.10888008369937, 
        lng: -77.61389421927525,
        address: "CAL.COLON NRO. 601 INT. 211  LIMA - HUAURA - HUACHO",
        idLocation: 2565,
      },
      "METRO COLONIAL": {
        nameSedeMap: "METRO COLONIAL,LIMA",
        lat: -12.04924735146878, 
        lng: -77.07950391072474,
        address: "AV. COLONIAL NRO. 3002 (METRO COLONIAL) LIMA - LIMA - LIMA",
        idLocation: 2642,
      }
    },
  },
  Piura: {
    cityCoord: { lat: -5.1921, lng: -80.6339 },
    sedes: {
      "OPEN PLAZA PIURA": {
        nameSedeMap: "OPEN PLAZA PIURA,PIURA",
        lat: -5.1830848,
        lng: -80.6226794,
        address:
          "Av. Andrés Avelino Cáceres N° 147, Urb. Miraflores, Castilla, Piura",
        idLocation: 1195,
      },
      "PLAZA DE LA LUNA PIURA": {
        nameSedeMap: "PLAZA DE LA LUNA PIURA,PIURA",
        lat: -5.1926774,
        lng: -80.6396778,
        address: "Av. Grau N° 1460, Piura",
        idLocation: 1196,
      },
      "PLAZA DEL SOL PIURA": {
        nameSedeMap: "PLAZA DEL SOL PIURA,PIURA",
        lat: -5.1971046,
        lng: -80.6285329,
        address: "Jirón Apurímac 560, Piura",
        idLocation: 948,
      },
      "REAL PLAZA PIURA": {
        nameSedeMap: "REAL PLAZA PIURA,PIURA",
        lat: -5.184949,
        lng: -80.6427107,
        address: "Av Sánchez Cerro 234",
        idLocation: 787,
      },
    },
  },
  PUCALLPA: {
    cityCoord: { lat: -8.3928661, lng: -74.5828237 },
    sedes: {
      "OPEN PLAZA PUCALLPA": {
        nameSedeMap: "OPEN PLAZA PUCALLPA,PUCALLPA",
        lat: -8.3944425,
        lng: -74.5893003,
        address: "18C 1500, Pucallpa 25003, Perú",
        idLocation: 1620,
      },
      "REAL PLAZA PUCALLPA": {
        nameSedeMap: "REAL PLAZA PUCALLPA,PUCALLPA",
        lat: -8.3842787,
        lng: -74.556521,
        address: "Av. Centenario 1642, Pucallpa 25004, Perú",
        idLocation: 1619,
      },
    },
  },
  Iquitos: {
    cityCoord: {
      lat: -3.755982,
      lng: -73.4392007,
    },
    sedes: {
      "Mall Aventura Iquitos": {
        nameSedeMap: "Mall Aventura Iquitos,Iquitos",
        lat: -3.7656948,
        lng: -73.2673008,
        address:
          "Av. José Abelardo Quiñonez, Lote Las Ninfas – 2. Tienda GM01, Zona Urbana San Juan Bautista, distrito de San Juan Bautista, provincia de Maynas y departamento de Loreto",
        idLocation: 1636,
      },
    },
  },
};
let idLocation;

function calculateSlider() {
  $(".headSliderWrapper").slick({
    dots: true,
    infinite: true,
  });
  $(".middleSliderWrapper").slick({
    dots: true,
    infinite: true,
  });
  $(".secondSliderWrapper").slick({
    dots: false,
    infinite: true,
  });

  $(window).resize(function () {
    if (window.innerWidth <= 900) {
    }
  });
}
function capitalizeWords(str) {
  str = str.replaceAll(/\b[\w\u00C0-\u017F]+\b/g, (match) => {
    return match.charAt(0) + match.slice(1).toLowerCase();
  });
  return str.replaceAll(/[ÁÉÍÓÚ]/g, (match) => match.toLowerCase());
}
function ordenarAlfabeticamente(objeto) {
  // Obtener las claves de las ciudades y ordenarlas alfabéticamente
  const ciudadesOrdenadas = Object.keys(objeto).sort();

  // Crear un nuevo objeto ordenado
  const objetoOrdenado = {};

  // Iterar sobre las ciudades ordenadas
  ciudadesOrdenadas.forEach((ciudad) => {
    // Obtener las claves de los lugares y ordenarlas alfabéticamente
    const lugaresOrdenados = Object.keys(objeto[ciudad].sedes).sort();
    let capitalCity = capitalizeWords(ciudad);
    // Crear un objeto para la ciudad actual en el objeto ordenado
    objetoOrdenado[capitalCity] = {};
    objetoOrdenado[capitalCity].cityCoord = objeto[ciudad].cityCoord;
    objetoOrdenado[capitalCity].sedes = {};
    // Iterar sobre los lugares ordenados
    lugaresOrdenados.forEach((lugar) => {
      // Asignar el lugar al objeto ordenado
      objetoOrdenado[capitalCity].sedes[capitalizeWords(lugar)] =
        objeto[ciudad].sedes[lugar];
    });
  });
  // console.log(objetoOrdenado);
  return objetoOrdenado;
}
function populateSelect() {
  // Llamar a la función y almacenar el objeto ordenado
  selectValues = ordenarAlfabeticamente(selectValues);

  let $city = $("select.city");
  let $sede = $("select.sede");

  $city.append(function () {
    let output = "";
    $.each(selectValues, function (key) {
      output += "<option>" + key + "</option>";
    });
    $sede.prop("disabled", true);
    return output;
  });

  $city.change(function () {
    $sede.prop("disabled", false);
    $sede.empty().append(function () {
      let output = "";
      $.each(selectValues[$city.val()].sedes, function (key) {
        // output += '<option selected="selected" disabled>Elige <b>una sede</b></option>'
        output += "<option>" + key + "</option>";
      });

      return output;
    });
    $sede.prepend(
      '<option selected="selected" value="" disabled>Elige <b>una sede</b></option>'
    );
    map.setCenter(selectValues[$city.val()].cityCoord);
    map.setZoom(10);
  });

  $sede.change(function () {
    let codSede = $sede.val();
    // console.log(codSede);
    let dataSede = selectValues[$city.val()].sedes[codSede];

    let sedeLatLng = {
      lat: dataSede.lat,
      lng: dataSede.lng,
    };
    idLocation = dataSede.idLocation;
    map.setCenter(sedeLatLng);
    map.setZoom(18);
  });
}

function initMap() {
  navigator.geolocation.getCurrentPosition(geo_success, geo_error);
}

function geo_error() {
  map = new google.maps.Map(document.getElementById("map"), {
    center: myLatLng,
    scrollwheel: false,
    // zoom: 16
    zoom: 9,
  });
  createMark();
}

function geo_success(position) {
  myLatLng.lat = position.coords.latitude;
  myLatLng.lng = position.coords.longitude;

  // Create a map object and specify the DOM element for display.
  map = new google.maps.Map(document.getElementById("map"), {
    center: myLatLng,
    scrollwheel: false,
    zoom: 16,
  });
  // let iconBase = "img/marcador-mapa.png";

  // Create a marker and set its position.
  // let marker = new google.maps.Marker({
  //   map: map,
  //   position: myLatLng,
  //   title: "Usted esta aqui",
  // });

  createMark();
}

function createMark() {
  let markers = [];
  let infoBubble = [];
  let sedes = [];
  let citys = Object.keys(selectValues);
  citys.map((city) => {
    let citySedes = Object.values(selectValues[city].sedes);
    citySedes.map((sede) => {
      sedes.push(sede);
    });
  });
  // console.log(sedes);

  sedes.map((sedeData, index) => {
    /**construyendo Descripcion del map*/
    // index = index + 1;
    let dataDescription = `<div class="mylabel"><span class="titleSede"><b>${
      sedeData.nameSedeMap.split(",")[0]
    }</b></span><b>${sedeData.nameSedeMap.split(",")[1]}</b><br/><p>${
      sedeData.address
    }</p><br/><span class="divText"></span> <div>Lun a Jue: 5h - 22h <br>Viernes: 5h - 21h <br>Sábado: 7h - 17h <br>Domingo: 8h - 17h <br></div><span class="divText"></span> </div>`;

    sedeData.mapDescription = dataDescription;

    let myLatLng = {
      lat: sedeData.lat,
      lng: sedeData.lng,
    };
    let iconBase = "img/marcador-mapa.png";

    // Create a marker and set its position.
    markers[index] = new google.maps.Marker({
      map: map,
      position: myLatLng,
      title: "Smart Fit |" + sedeData.nameSedeMap,
      icon: iconBase,
    });

    google.maps.event.addListener(markers[index], "click", function () {
      if (!infoBubble[index].isOpen()) {
        infoBubble[index].open(map, this);
      } else {
        infoBubble[index].close();
      }
    });

    infoBubble[index] = new InfoBubble({
      map: map,
      content: sedeData.mapDescription,
      shadowStyle: 1,
      padding: 0,
      backgroundColor: "rgba(57,57,57,0.8)",
      borderRadius: 4,
      arrowSize: 10,
      borderWidth: 1,
      borderColor: "#2c2c2c",
      disableAutoPan: true,
      hideCloseButton: false,
      arrowPosition: 30,
      backgroundClassName: "phoney",
      arrowStyle: 2,
    });
  });
}
